const express = require("express");
const pool = require("../config/db");

const router = express.Router();

// POST /media-shared/share - Enhanced sharing with organization check
router.post("/share", async (req, res) => {
  const { media_id, shared_by, shared_with, message } = req.body;

  if (!media_id || !shared_by || !shared_with) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  try {
    // Check if users are in the same organization and get their roles
    const orgCheck = await pool.query(
      `
      SELECT
        ou1.organization_id,
        ou1.role as sharer_role,
        ou2.role as receiver_role,
        o.name as organization_name
      FROM organization_users ou1
      JOIN organization_users ou2 ON ou1.organization_id = ou2.organization_id
      JOIN organizations o ON ou1.organization_id = o.id
      WHERE ou1.user_id = $1 AND ou2.user_id = $2
    `,
      [shared_by, shared_with]
    );

    if (orgCheck.rows.length === 0) {
      return res
        .status(403)
        .json({
          error: "Users must be in the same organization to share media",
        });
    }

    const orgData = orgCheck.rows[0];

    // Make sure the media belongs to the sharer
    const mediaCheck = await pool.query(
      "SELECT id, title FROM media WHERE id = $1 AND uploaded_by = $2",
      [media_id, shared_by]
    );

    if (mediaCheck.rows.length === 0) {
      return res
        .status(403)
        .json({ error: "You can only share your own media" });
    }

    // Check if the media was already shared with this user
    const existingShare = await pool.query(
      "SELECT id FROM media_shared WHERE media_id = $1 AND shared_with = $2",
      [media_id, shared_with]
    );

    if (existingShare.rows.length > 0) {
      return res
        .status(400)
        .json({ error: "Media already shared with this user" });
    }

    // Create the share record using permission_level from the receiver's role and sharer's organization_id
    const result = await pool.query(
      `
      INSERT INTO media_shared (media_id, shared_by, shared_with, message, permission_level, organization_id)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *
    `,
      [
        media_id,
        shared_by,
        shared_with,
        message?.trim() || null,
        orgData.receiver_role,
        orgData.organization_id,
      ]
    );

    res.status(201).json({
      message: "Media shared successfully",
      share: result.rows[0],
    });
  } catch (err) {
    console.error("Error sharing media:", err);
    res.status(500).json({ error: "Error sharing media", detail: err.message });
  }
});

// GET /media-shared/shareable-users?currentUserId=:uuid
// Returns users who are in the same organizations as the current user (i.e., accepted and present in organization_users)
router.get('/shareable-users', async (req, res) => {
  const { currentUserId } = req.query;

  try {
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!currentUserId || !uuidRegex.test(currentUserId)) {
      return res.status(400).json({ error: 'Invalid or missing currentUserId' });
    }

    // Find all organizations the current user belongs to
    const orgsRes = await pool.query(
      `SELECT organization_id FROM organization_users WHERE user_id = $1`,
      [currentUserId]
    );

    if (orgsRes.rows.length === 0) {
      return res.json([]);
    }

    const orgIds = orgsRes.rows.map(r => r.organization_id);

    // Return distinct users from those organizations (excluding the current user)
    const usersRes = await pool.query(
      `
      SELECT DISTINCT ON (u.id)
        u.id,
        u.username,
        u.email,
        ou.role,
        ou.organization_id,
        o.name AS organization_name
      FROM organization_users ou
      JOIN users u ON u.id = ou.user_id
      JOIN organizations o ON o.id = ou.organization_id
      WHERE ou.organization_id = ANY($2) AND u.id != $1
      ORDER BY u.id, ou.role
      `,
      [currentUserId, orgIds]
    );

    res.json(usersRes.rows);
  } catch (err) {
    console.error('Error fetching shareable users:', err);
    res.status(500).json({ error: 'Error fetching shareable users', detail: err.message });
  }
});

// GET /media-shared/:userId - Get shared media with role-based organization info
router.get("/:userId", async (req, res) => {
  const { userId } = req.params;

  try {
    // Validate userId is a UUID (basic check)
    const uuidRegex =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(userId)) {
      return res.status(400).json({ error: "Invalid user ID format" });
    }

    // Select shared media including sharer/receiver usernames and organization name for context
    const result = await pool.query(
      `
      SELECT
        m.*,
        ms.id AS share_id,
        ms.shared_at,
        ms.message,
        ms.permission_level,
        ms.organization_id,
        u_sharer.username AS shared_by_username,
        u_receiver.username AS shared_with_username,
        COALESCE(o.name, 'Unknown Organization') AS organization_name
      FROM media_shared ms
      JOIN media m ON ms.media_id = m.id
      JOIN users u_sharer ON ms.shared_by = u_sharer.id
      JOIN users u_receiver ON ms.shared_with = u_receiver.id
      LEFT JOIN organizations o ON ms.organization_id = o.id
      WHERE ms.shared_with = $1
      ORDER BY ms.shared_at DESC
    `,
      [userId]
    );

    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching shared media:", err);
    res
      .status(500)
      .json({ error: "Error fetching shared media", detail: err.message });
  }
});

// GET /media-shared/organization/:orgId/users - Get users in organization for sharing
router.get("/organization/:orgId/users", async (req, res) => {
  const { orgId } = req.params;
  const { currentUserId } = req.query;

  try {
    // Get all users in the organization except the current user
    const result = await pool.query(
      `
      SELECT
        u.id,
        u.username,
        u.email,
        ou.role,
        ou.created_at as member_since
      FROM organization_users ou
      JOIN users u ON ou.user_id = u.id
      WHERE ou.organization_id = $1 AND u.id != $2
      ORDER BY u.username
    `,
      [orgId, currentUserId]
    );

    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching organization users:", err);
    res.status(500).json({ 
      error: "Error fetching organization users", 
      detail: err.message 
    });
  }
});

// DELETE /media-shared/:shareId - Remove shared media access
router.delete("/:shareId", async (req, res) => {
  const { shareId } = req.params;
  const { userId } = req.query; // User requesting deletion

  try {
    // Check if user has permission to remove this share
    const shareCheck = await pool.query(
      `
      SELECT ms.*, m.uploaded_by
      FROM media_shared ms
      JOIN media m ON ms.media_id = m.id
      WHERE ms.id = $1
    `,
      [shareId]
    );

    if (shareCheck.rows.length === 0) {
      return res.status(404).json({ error: "Share not found" });
    }

    const share = shareCheck.rows[0];

    // Only the sharer or the person it was shared with can remove it
    if (share.shared_by !== userId && share.shared_with !== userId) {
      return res.status(403).json({ error: "Not authorized to remove this share" });
    }

    await pool.query("DELETE FROM media_shared WHERE id = $1", [shareId]);

    res.json({ message: "Share removed successfully" });
  } catch (err) {
    console.error("Error removing share:", err);
    res.status(500).json({ 
      error: "Error removing share", 
      detail: err.message 
    });
  }
});

// GET /media-shared/shareable-users?currentUserId=:uuid
// Returns users who are in the same organizations as the current user (i.e., accepted and present in organization_users)
router.get('/shareable-users', async (req, res) => {
  const { currentUserId } = req.query;

  try {
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!currentUserId || !uuidRegex.test(currentUserId)) {
      return res.status(400).json({ error: 'Invalid or missing currentUserId' });
    }

    // Find all organizations the current user belongs to
    const orgsRes = await pool.query(
      `SELECT organization_id FROM organization_users WHERE user_id = $1`,
      [currentUserId]
    );

    if (orgsRes.rows.length === 0) {
      return res.json([]);
    }

    const orgIds = orgsRes.rows.map(r => r.organization_id);

    // Return distinct users from those organizations (excluding the current user)
    const usersRes = await pool.query(
      `
      SELECT DISTINCT ON (u.id)
        u.id,
        u.username,
        u.email,
        ou.role,
        ou.organization_id,
        o.name AS organization_name
      FROM organization_users ou
      JOIN users u ON u.id = ou.user_id
      JOIN organizations o ON o.id = ou.organization_id
      WHERE ou.organization_id = ANY($2) AND u.id != $1
      ORDER BY u.id, ou.role
      `,
      [currentUserId, orgIds]
    );

    res.json(usersRes.rows);
  } catch (err) {
    console.error('Error fetching shareable users:', err);
    res.status(500).json({ error: 'Error fetching shareable users', detail: err.message });
  }
});

module.exports = router;