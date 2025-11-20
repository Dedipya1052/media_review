const express = require('express');
const router = express.Router();
const crypto = require('crypto');
const axios = require('axios');
const pool = require('../config/db');

// Ensure invitations table exists at startup (best-effort)
async function ensureInvitationsTable() {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS public.invitations (
        id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
        organization_id uuid NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
        invited_user_id uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
        invited_email varchar(255) NOT NULL,
        invited_role varchar(50) NOT NULL,
        invited_by uuid NOT NULL,
        token varchar(128) NOT NULL,
        status varchar(20) DEFAULT 'pending',
        created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP
      )
    `);
  } catch (err) {
    console.warn('ensureInvitationsTable failed:', err.message);
  }
}
ensureInvitationsTable();

// Helper: fetch user from Keycloak
async function getKeycloakUser(accessToken, keycloakUserId) {
  if (!accessToken) return null;
  try {
    const response = await axios.get(
      `${process.env.KEYCLOAK_SERVER_URL || 'http://localhost:9000'}/admin/realms/${process.env.KEYCLOAK_REALM || 'revu'}/users/${keycloakUserId}`,
      { headers: { Authorization: `Bearer ${accessToken}` } }
    );
    return response.data || null;
  } catch (err) {
    return null;
  }
}

// Helper: ensure a user row exists in DB for the given keycloak_id; returns internal id
async function ensureUserInDbByKeycloakId(client, keycloakUserId) {
  const existing = await client.query('SELECT id FROM users WHERE keycloak_id = $1', [keycloakUserId]);
  if (existing.rows.length > 0) return existing.rows[0].id;

  // Try fetching details from Keycloak
  let username = null;
  let email = null;
  try {
    const accessToken = await getKeycloakAdminToken();
    const kcUser = await getKeycloakUser(accessToken, keycloakUserId);
    if (kcUser) {
      username = kcUser.username || kcUser.firstName || kcUser.lastName || null;
      if (Array.isArray(kcUser.email)) {
        email = kcUser.email[0] || null;
      } else {
        email = kcUser.email || null;
      }
    }
  } catch (_) {}

  // Fallback placeholders if needed
  const shortId = String(keycloakUserId).slice(0, 8);
  if (!username) username = `user-${shortId}`;
  if (!email) email = `${shortId}@local`;

  const insert = await client.query(
    `INSERT INTO users (keycloak_id, username, email, role)
     VALUES ($1, $2, $3, $4)
     ON CONFLICT (keycloak_id) DO UPDATE SET username = EXCLUDED.username, email = EXCLUDED.email
     RETURNING id`,
    [keycloakUserId, username, email, 'user']
  );
  return insert.rows[0].id;
}

const sanitizeOrgName = (name) => String(name || '').replace(/\s+/g, '-').toLowerCase();

// Helper: ensure inviter has an organization; returns org row
async function ensureOwnerOrganization(client, ownerInternalUserId) {
  const orgRes = await client.query('SELECT id, name FROM organizations WHERE owner_user_id = $1', [ownerInternalUserId]);
  if (orgRes.rows.length > 0) return orgRes.rows[0];

  const userRes = await client.query('SELECT username FROM users WHERE id = $1', [ownerInternalUserId]);
  const username = userRes.rows[0]?.username || `owner-${String(ownerInternalUserId).slice(0, 8)}`;
  const orgName = sanitizeOrgName(`org-of-${username}`);
  const insert = await client.query(
    `INSERT INTO organizations (name, owner_user_id) VALUES ($1, $2) RETURNING id, name`,
    [orgName, ownerInternalUserId]
  );
  return insert.rows[0];
}

// Test endpoint to check database setup
router.get('/test-db', async (req, res) => {
  try {
    // Check if tables exist
    const tablesCheck = await pool.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public' 
      AND table_name IN ('users', 'organizations', 'organization_users', 'invitations')
    `);
    
    // Check if current user has an organization
    const { userKeycloakId } = req.query;
    if (userKeycloakId) {
      const userCheck = await pool.query(`
        SELECT u.id, u.username, o.id as org_id, o.name as org_name
        FROM users u
        LEFT JOIN organizations o ON o.owner_user_id = u.id
        WHERE u.keycloak_id = $1
      `, [userKeycloakId]);
      
      res.json({
        tables: tablesCheck.rows.map(r => r.table_name),
        user: userCheck.rows[0] || null
      });
    } else {
      res.json({
        tables: tablesCheck.rows.map(r => r.table_name)
      });
    }
  } catch (err) {
    console.error('Database test error:', err);
    res.status(500).json({ error: 'Database test failed', detail: err.message });
  }
});

// Test invitations list
router.get('/test-invitations', async (req, res) => {
  try {
    const { userKeycloakId } = req.query;
    if (!userKeycloakId) {
      return res.json({ error: 'userKeycloakId required' });
    }
    
    // Get all invitations for debugging
    const allInvitations = await pool.query(`
      SELECT 
        i.id,
        i.organization_id,
        i.invited_role,
        i.status,
        i.created_at,
        i.invited_by,
        i.invited_user_id,
        o.name as org_name,
        u1.username as inviter_username,
        u2.username as invitee_username
      FROM invitations i
      LEFT JOIN organizations o ON o.id = i.organization_id
      LEFT JOIN users u1 ON u1.id = i.invited_by
      LEFT JOIN users u2 ON u2.id = i.invited_user_id
      ORDER BY i.created_at DESC
    `);
    
    // Get user's invitations specifically
    const userInvitations = await pool.query(`
      SELECT 
        i.id,
        i.organization_id,
        i.invited_role,
        i.status,
        i.created_at,
        i.invited_by,
        i.invited_user_id
      FROM invitations i
      JOIN users u ON (u.id = i.invited_by OR u.id = i.invited_user_id)
      WHERE u.keycloak_id = $1
      ORDER BY i.created_at DESC
    `, [userKeycloakId]);
    
    res.json({
      all_invitations: allInvitations.rows,
      user_invitations: userInvitations.rows,
      user_keycloak_id: userKeycloakId
    });
  } catch (err) {
    console.error('Test invitations error:', err);
    res.json({ error: 'Test failed', detail: err.message });
  }
});

// Test organization membership
router.get('/test-membership', async (req, res) => {
  try {
    const { userKeycloakId } = req.query;
    if (!userKeycloakId) {
      return res.json({ error: 'userKeycloakId required' });
    }
    
    // Get user's organization memberships
    const membershipRes = await pool.query(`
      SELECT 
        u.id as user_id,
        u.username,
        u.keycloak_id,
        o.id as org_id,
        o.name as org_name,
        ou.role as membership_role
      FROM users u
      JOIN organization_users ou ON ou.user_id = u.id
      JOIN organizations o ON o.id = ou.organization_id
      WHERE u.keycloak_id = $1
      ORDER BY o.name
    `, [userKeycloakId]);
    
    // Get user's owned organizations
    const ownedRes = await pool.query(`
      SELECT 
        o.id as org_id,
        o.name as org_name,
        o.owner_user_id
      FROM organizations o
      JOIN users u ON u.id = o.owner_user_id
      WHERE u.keycloak_id = $1
    `, [userKeycloakId]);
    
    res.json({
      user_keycloak_id: userKeycloakId,
      memberships: membershipRes.rows,
      owned_organizations: ownedRes.rows
    });
  } catch (err) {
    console.error('Test membership error:', err);
    res.json({ error: 'Test failed', detail: err.message });
  }
});

// Helper: map keycloak_id -> internal users.id
async function getInternalUserIdByKeycloakId(client, keycloakId) {
  const res = await client.query('SELECT id FROM users WHERE keycloak_id = $1', [keycloakId]);
  return res.rows[0]?.id || null;
}

// Helper: get user basic info by internal id
async function getUserByInternalId(client, internalUserId) {
  const res = await client.query('SELECT id, keycloak_id, username, email FROM users WHERE id = $1', [internalUserId]);
  return res.rows[0] || null;
}

// Helper: get inviter's organization (where they are owner)
async function getOwnersOrganization(client, ownerInternalUserId) {
  const res = await client.query('SELECT id, name FROM organizations WHERE owner_user_id = $1', [ownerInternalUserId]);
  return res.rows[0] || null;
}

// Helper: Keycloak admin token
async function getKeycloakAdminToken() {
  try {
    const response = await axios.post(
      `${process.env.KEYCLOAK_SERVER_URL || 'http://localhost:9000'}/realms/master/protocol/openid-connect/token`,
      new URLSearchParams({
        grant_type: 'password',
        username: process.env.KEYCLOAK_ADMIN_USER || 'admin',
        password: process.env.KEYCLOAK_ADMIN_PASSWORD || 'admin',
        client_id: 'admin-cli',
      }),
      { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }
    );
    return response.data.access_token;
  } catch (err) {
    console.warn('Keycloak admin token fetch failed:', err?.response?.data || err.message);
    return null;
  }
}

async function getKeycloakClientByClientId(accessToken, clientId) {
  if (!accessToken) return null;
  try {
    const response = await axios.get(
      `${process.env.KEYCLOAK_SERVER_URL || 'http://localhost:9000'}/admin/realms/${process.env.KEYCLOAK_REALM || 'revu'}/clients`,
      { params: { clientId }, headers: { Authorization: `Bearer ${accessToken}` } }
    );
    const clients = Array.isArray(response.data) ? response.data : [];
    return clients[0] || null;
  } catch (err) {
    console.warn('Keycloak get client by clientId failed:', err?.response?.data || err.message);
    return null;
  }
}

async function getClientRole(accessToken, clientUuid, roleName) {
  if (!accessToken || !clientUuid) return null;
  try {
    const response = await axios.get(
      `${process.env.KEYCLOAK_SERVER_URL || 'http://localhost:9000'}/admin/realms/${process.env.KEYCLOAK_REALM || 'revu'}/clients/${clientUuid}/roles/${encodeURIComponent(roleName)}`,
      { headers: { Authorization: `Bearer ${accessToken}` } }
    );
    return response.data;
  } catch (err) {
    console.warn('Keycloak get client role failed:', err?.response?.data || err.message);
    return null;
  }
}

async function assignClientRoleToUser(accessToken, keycloakUserId, clientUuid, roleRep) {
  if (!accessToken || !keycloakUserId || !clientUuid || !roleRep) return false;
  try {
    const payload = [{ id: roleRep.id, name: roleRep.name, containerId: clientUuid, clientRole: true }];
    const response = await axios.post(
      `${process.env.KEYCLOAK_SERVER_URL || 'http://localhost:9000'}/admin/realms/${process.env.KEYCLOAK_REALM || 'revu'}/users/${keycloakUserId}/role-mappings/clients/${clientUuid}`,
      payload,
      { headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' } }
    );
    return response.status === 204;
  } catch (err) {
    console.warn('Keycloak assign client role failed:', err?.response?.data || err.message);
    return false;
  }
}

// POST /invite
// Body: { from_user_id: <keycloak_id>, to_user_id: <keycloak_id>, role: 'viewer'|'reviewer' }
router.post('/invite', async (req, res) => {
  const { from_user_id, to_user_id, role } = req.body || {};
  const allowedRoles = ['viewer', 'reviewer'];
  const selectedRole = (role || 'viewer').toLowerCase();
  if (!from_user_id || !to_user_id || !allowedRoles.includes(selectedRole)) {
    return res.status(400).json({ error: 'from_user_id, to_user_id and valid role are required' });
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    let inviterInternalId = await getInternalUserIdByKeycloakId(client, from_user_id);
    let inviteeInternalId = await getInternalUserIdByKeycloakId(client, to_user_id);
    if (!inviterInternalId) {
      inviterInternalId = await ensureUserInDbByKeycloakId(client, from_user_id);
    }
    if (!inviteeInternalId) {
      inviteeInternalId = await ensureUserInDbByKeycloakId(client, to_user_id);
    }
    console.log('User lookup/ensure results:', { from_user_id, to_user_id, inviterInternalId, inviteeInternalId });

    let org = await getOwnersOrganization(client, inviterInternalId);
    if (!org) {
      org = await ensureOwnerOrganization(client, inviterInternalId);
    }
    console.log('Organization lookup/ensure result:', { inviterInternalId, org });

    // Ensure not already a member
    const memberCheck = await client.query(
      'SELECT id FROM organization_users WHERE organization_id = $1 AND user_id = $2',
      [org.id, inviteeInternalId]
    );
    if (memberCheck.rows.length > 0) {
      await client.query('ROLLBACK'); client.release();
      return res.status(400).json({ error: 'User is already a member' });
    }

    // Prevent duplicate pending invites
    const dupCheck = await client.query(
      "SELECT id FROM invitations WHERE organization_id = $1 AND invited_user_id = $2 AND status = 'pending'",
      [org.id, inviteeInternalId]
    );
    if (dupCheck.rows.length > 0) {
      await client.query('ROLLBACK'); client.release();
      return res.status(400).json({ error: 'Pending invitation already exists' });
    }

    const invitee = await getUserByInternalId(client, inviteeInternalId);
    const token = crypto.randomBytes(32).toString('hex');
    const insert = await client.query(
      'INSERT INTO invitations (organization_id, invited_user_id, invited_email, invited_role, invited_by, token, status) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *',
      [org.id, inviteeInternalId, invitee?.email || '', selectedRole, inviterInternalId, token, 'pending']
    );

    await client.query('COMMIT'); client.release();

    // Notify invitee via Socket.IO
    const io = req.app.get('io');
    if (io) {
      console.log('Emitting invitation_received to user:', to_user_id);
      console.log('Available socket rooms:', io.sockets.adapter.rooms);
      
      // Emit to specific user room
      io.to(`user_${to_user_id}`).emit('invitation_received', {
        invitation_id: insert.rows[0].id,
        organization_id: org.id,
        organization_name: org.name,
        role: selectedRole,
        from_user_id,
        to_user_id,
        status: 'pending',
        timestamp: insert.rows[0].created_at
      });
      
      // Also broadcast to all users so they can refresh their invitation lists
      io.emit('invitation_update', { 
        type: 'new_invitation',
        to_user_id,
        organization_name: org.name
      });
      
      console.log('Invitation events emitted successfully');
    } else {
      console.warn('Socket.IO not available for invitation notification');
    }

    res.status(201).json({
      message: 'Invitation sent',
      invitation: insert.rows[0]
    });
  } catch (err) {
    await client.query('ROLLBACK'); client.release();
    console.error('Error creating invitation:', err);
    res.status(500).json({ error: 'Failed to create invitation' });
  }
});

// GET /invitations?userKeycloakId=...
router.get('/invitations', async (req, res) => {
  const { userKeycloakId } = req.query;
  if (!userKeycloakId) return res.status(400).json({ error: 'userKeycloakId is required' });
  
  try {
    // First check if the user exists
    const userCheck = await pool.query('SELECT id FROM users WHERE keycloak_id = $1', [userKeycloakId]);
    if (userCheck.rows.length === 0) {
      console.log('User not found in database, returning empty invitations');
      return res.json({ sent: [], received: [] });
    }
    
    const userId = userCheck.rows[0].id;
    
    // Check if invitations table exists
    const tableCheck = await pool.query(`
      SELECT 1 FROM information_schema.tables 
      WHERE table_schema = 'public' AND table_name = 'invitations'
    `);
    
    if (tableCheck.rows.length === 0) {
      console.log('Invitations table does not exist, returning empty lists');
      return res.json({ sent: [], received: [] });
    }
    
    // Simple query to get invitations
    const { rows } = await pool.query(`
      SELECT 
        i.id as invitation_id,
        i.organization_id,
        i.invited_role as role,
        i.status,
        i.created_at as timestamp,
        i.invited_by,
        i.invited_user_id
      FROM invitations i
      WHERE i.invited_by = $1 OR i.invited_user_id = $1
      ORDER BY i.created_at DESC
    `, [userId]);
    
    // Separate sent and received invitations
    const sent = [];
    const received = [];
    
    for (const row of rows) {
      try {
        // Get organization name
        const orgRes = await pool.query('SELECT name FROM organizations WHERE id = $1', [row.organization_id]);
        const orgName = orgRes.rows[0]?.name || 'Unknown Organization';
        
        // Get user details
        const fromUserRes = await pool.query('SELECT keycloak_id, username FROM users WHERE id = $1', [row.invited_by]);
        const toUserRes = await pool.query('SELECT keycloak_id, username FROM users WHERE id = $1', [row.invited_user_id]);
        
        const invitation = {
          invitation_id: row.invitation_id,
          organization_id: row.organization_id,
          organization_name: orgName,
          role: row.role,
          status: row.status,
          timestamp: row.timestamp,
          from_user_id: fromUserRes.rows[0]?.keycloak_id,
          to_user_id: toUserRes.rows[0]?.keycloak_id,
          from_username: fromUserRes.rows[0]?.username,
          to_username: toUserRes.rows[0]?.username
        };
        
        if (row.invited_by === userId) {
          sent.push(invitation);
        } else {
          received.push(invitation);
        }
      } catch (detailErr) {
        console.warn('Error processing invitation row:', detailErr.message);
        // Continue with other rows
      }
    }
    
    res.json({ sent, received });
  } catch (err) {
    console.error('Error fetching invitations:', err);
    // Return empty lists on any error to prevent 500s
    res.json({ sent: [], received: [] });
  }
});

// POST /invitations/:id/accept
router.post('/invitations/:id/accept', async (req, res) => {
  const { id } = req.params;
  const { userKeycloakId } = req.body || {};
  if (!userKeycloakId) return res.status(400).json({ error: 'userKeycloakId is required' });

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    const inviteRes = await client.query(
      `SELECT i.*, o.name as organization_name, u_from.username as owner_username, u_to.keycloak_id as invitee_keycloak_id
       FROM invitations i
       JOIN organizations o ON o.id = i.organization_id
       JOIN users u_from ON u_from.id = o.owner_user_id
       JOIN users u_to ON u_to.id = i.invited_user_id
       WHERE i.id = $1 AND i.status = 'pending'`,
      [id]
    );
    if (inviteRes.rows.length === 0) {
      await client.query('ROLLBACK'); client.release();
      return res.status(404).json({ error: 'Invitation not found or already processed' });
    }
    const invite = inviteRes.rows[0];

    // Validate acting user is the invitee
    if (invite.invitee_keycloak_id !== userKeycloakId) {
      await client.query('ROLLBACK'); client.release();
      return res.status(403).json({ error: 'Not authorized to accept this invitation' });
    }

    // Insert membership if not exists
    const memberCheck = await client.query(
      'SELECT id FROM organization_users WHERE organization_id = $1 AND user_id = $2',
      [invite.organization_id, invite.invited_user_id]
    );
    if (memberCheck.rows.length === 0) {
      await client.query(
        'INSERT INTO organization_users (organization_id, user_id, role) VALUES ($1, $2, $3)',
        [invite.organization_id, invite.invited_user_id, invite.invited_role]
      );
      console.log('User added to organization_users:', { 
        userId: invite.invited_user_id, 
        orgId: invite.organization_id, 
        role: invite.invited_role 
      });
    } else {
      console.log('User already a member of organization:', { 
        userId: invite.invited_user_id, 
        orgId: invite.organization_id 
      });
    }

    // Update invitation status
    await client.query(
      "UPDATE invitations SET status = 'accepted' WHERE id = $1",
      [id]
    );

    await client.query('COMMIT'); client.release();

    // Log the final membership status
    const finalMembershipCheck = await pool.query(
      'SELECT ou.*, u.username, o.name as org_name FROM organization_users ou JOIN users u ON u.id = ou.user_id JOIN organizations o ON o.id = ou.organization_id WHERE ou.organization_id = $1 AND ou.user_id = $2',
      [invite.organization_id, invite.invited_user_id]
    );
    console.log('Final organization membership after acceptance:', finalMembershipCheck.rows[0]);

    // Attempt Keycloak role mapping (best-effort)
    try {
      const accessToken = await getKeycloakAdminToken();
      const inviterClientPrefix = process.env.KEYCLOAK_INVITER_CLIENT_PREFIX || 'client-';
      const inviterClientId = `${inviterClientPrefix}${invite.owner_username}`;
      const clientObj = await getKeycloakClientByClientId(accessToken, inviterClientId);
      if (clientObj && clientObj.id) {
        const roleRep = await getClientRole(accessToken, clientObj.id, invite.invited_role);
        const success = await assignClientRoleToUser(accessToken, invite.invitee_keycloak_id, clientObj.id, roleRep);
        if (!success) {
          console.warn('Client role mapping did not complete successfully');
        }
      } else {
        console.warn('Inviter Keycloak client not found:', inviterClientId);
      }
    } catch (kcErr) {
      console.warn('Keycloak mapping error (non-fatal):', kcErr?.message || kcErr);
    }

    // Notify inviter via Socket.IO
    try {
      const inviterRow = await pool.query(
        'SELECT keycloak_id FROM users WHERE id = $1',
        [invite.invited_by]
      );
      const inviterKeycloakId = inviterRow.rows[0]?.keycloak_id;
      const io = req.app.get('io');
      if (io && inviterKeycloakId) {
        io.to(`user_${inviterKeycloakId}`).emit('invitation_accepted', { invitation_id: id });
      }
    } catch (_) {}

    res.json({ message: 'Invitation accepted', organizationName: invite.organization_name });
  } catch (err) {
    await client.query('ROLLBACK'); client.release();
    console.error('Error accepting invitation:', err);
    res.status(500).json({ error: 'Failed to accept invitation' });
  }
});

// POST /invitations/:id/decline
router.post('/invitations/:id/decline', async (req, res) => {
  const { id } = req.params;
  const { userKeycloakId } = req.body || {};
  if (!userKeycloakId) return res.status(400).json({ error: 'userKeycloakId is required' });
  try {
    const result = await pool.query(
      `UPDATE invitations i
       SET status = 'declined'
       WHERE i.id = $1 AND i.status = 'pending' AND i.invited_user_id = (
         SELECT id FROM users WHERE keycloak_id = $2
       ) RETURNING i.*, (
         SELECT keycloak_id FROM users WHERE id = i.invited_by
       ) as inviter_keycloak_id`,
      [id, userKeycloakId]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: 'Invitation not found or not permitted' });

    // Notify inviter via Socket.IO
    const inviterKeycloakId = result.rows[0].inviter_keycloak_id;
    const io = req.app.get('io');
    if (io && inviterKeycloakId) {
      io.to(`user_${inviterKeycloakId}`).emit('invitation_declined', { invitation_id: id });
    }

    res.json({ message: 'Invitation declined' });
  } catch (err) {
    console.error('Error declining invitation:', err);
    res.status(500).json({ error: 'Failed to decline invitation' });
  }
});

module.exports = router;


