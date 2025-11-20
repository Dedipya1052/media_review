const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const axios = require('axios');
const { validate: isUuid } = require('uuid');

const retry = async (fn, retries = 3, delay = 500) => {
  try {
    return await fn();
  } catch (err) {
    if (retries > 0) {
      console.log(`Attempt failed, retrying in ${delay}ms... (${retries} retries left)`);
      await new Promise(res => setTimeout(res, delay));
      return retry(fn, retries - 1, delay);
    } else {
      throw err;
    }
  }
};

const createClientRole = async (accessToken, clientUuid, roleName) => {
  try {
    const response = await axios.post(
      `${process.env.KEYCLOAK_SERVER_URL || 'http://localhost:9000'}/admin/realms/${process.env.KEYCLOAK_REALM || 'revu'}/clients/${clientUuid}/roles`,
      { name: roleName, description: `${roleName} role` },
      { headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' } }
    );
    if (response.status === 201 || response.status === 204) {
      console.log(`Client role '${roleName}' created for client ${clientUuid}`);
    } else {
      console.warn(`Unexpected status when creating role '${roleName}': ${response.status}`);
    }
  } catch (err) {
    if (err?.response?.status === 409) {
      console.log(`Role '${roleName}' already exists for client ${clientUuid}`);
    } else {
      console.error(`Failed to create client role '${roleName}':`, err?.response?.data || err.message);
    }
  }
};

const getClientRoleByName = async (accessToken, clientUuid, roleName) => {
  try {
    const response = await axios.get(
      `${process.env.KEYCLOAK_SERVER_URL || 'http://localhost:9000'}/admin/realms/${process.env.KEYCLOAK_REALM || 'revu'}/clients/${clientUuid}/roles/${encodeURIComponent(roleName)}`,
      { headers: { Authorization: `Bearer ${accessToken}` } }
    );
    return response.data;
  } catch (err) {
    console.error(`Failed to fetch role '${roleName}' for client ${clientUuid}:`, err?.response?.data || err.message);
    throw err;
  }
};

const assignClientRoleToUser = async (accessToken, keycloakUserId, clientUuid, roleRepresentation) => {
  try {
    const payload = [{ id: roleRepresentation.id, name: roleRepresentation.name, containerId: clientUuid, clientRole: true }];
    const response = await axios.post(
      `${process.env.KEYCLOAK_SERVER_URL || 'http://localhost:9000'}/admin/realms/${process.env.KEYCLOAK_REALM || 'revu'}/users/${keycloakUserId}/role-mappings/clients/${clientUuid}`,
      payload,
      { headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' } }
    );
    if (response.status === 204) {
      console.log(`Assigned role '${roleRepresentation.name}' to user ${keycloakUserId} for client ${clientUuid}`);
    } else {
      console.warn(`Unexpected status when assigning role '${roleRepresentation.name}': ${response.status}`);
    }
  } catch (err) {
    console.error(`Failed to assign role '${roleRepresentation?.name}' to user ${keycloakUserId}:`, err?.response?.data || err.message);
    throw err;
  }
};

const sanitizeOrgName = (name) => name.replace(/\s+/g, '-').toLowerCase();
const generateDomain = (orgName) => `${orgName}.org`;

const createKeycloakClient = async (accessToken, username) => {
  try {
    const clientId = `client-${username}`;
    const clientSecret = `${username}-secret-${Date.now()}`;
    const clientPayload = {
      clientId, enabled: true, protocol: 'openid-connect', secret: clientSecret,
      serviceAccountsEnabled: true, standardFlowEnabled: true, implicitFlowEnabled: false,
      directAccessGrantsEnabled: true, publicClient: false, redirectUris: ['*'], webOrigins: ['*']
    };
    const response = await axios.post(
      `${process.env.KEYCLOAK_SERVER_URL || 'http://localhost:9000'}/admin/realms/${process.env.KEYCLOAK_REALM || 'revu'}/clients`,
      clientPayload,
      { headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' } }
    );
    if (response.status === 201) {
      let clientUuid = null;
      if (response.headers.location) {
        const parts = response.headers.location.split('/');
        clientUuid = parts[parts.length - 1];
      }
      console.log('Keycloak client created:', { clientId, clientUuid, username });
      return { clientId, clientUuid, clientSecret };
    } else {
      throw new Error(`Unexpected status code: ${response.status}`);
    }
  } catch (err) {
    console.error('Failed to create Keycloak client:', { message: err.message, response: err.response?.data, status: err.response?.status, username });
    throw err;
  }
};

const getKeycloakAdminToken = async () => {
  try {
    const base = process.env.KEYCLOAK_SERVER_URL || 'http://localhost:9000';
    const response = await axios.post(
      `${base}/realms/master/protocol/openid-connect/token`,
      new URLSearchParams({
        grant_type: 'password',
        username: process.env.KEYCLOAK_ADMIN_USER || 'admin',
        password: process.env.KEYCLOAK_ADMIN_PASSWORD || 'admin',
        client_id: 'admin-cli',
      }),
      { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }
    );
    console.log('Keycloak admin token obtained');
    return response.data.access_token;
  } catch (err) {
    console.error('Failed to obtain Keycloak admin token:', {
      message: err.message, response: err.response?.data, status: err.response?.status,
      clientId: process.env.KEYCLOAK_ADMIN_USER || 'admin',
      keycloakUrl: process.env.KEYCLOAK_SERVER_URL || 'http://localhost:9000',
    });
    throw new Error(`Failed to obtain Keycloak admin token: ${err.message}`);
  }
};

const checkUserExists = async (accessToken, keycloakId) => {
  try {
    await axios.get(
      `${process.env.KEYCLOAK_SERVER_URL || 'http://localhost:9000'}/admin/realms/${process.env.KEYCLOAK_REALM || 'revu'}/users/${keycloakId}`,
      { headers: { Authorization: `Bearer ${accessToken}` } }
    );
    return true;
  } catch (err) {
    if (err.response && err.response.status === 404) return false;
    console.warn('Error checking user existence in Keycloak:', { message: err.message, status: err.response?.status });
    return false;
  }
};

const ensureOrganizationsKeycloakColumn = async () => {
  try {
    const check = await pool.query(`
      SELECT 1 FROM information_schema.columns 
      WHERE table_name = 'organizations' AND column_name = 'keycloak_org_id'
    `);
    if (check.rows.length === 0) {
      await pool.query(`ALTER TABLE organizations ADD COLUMN keycloak_org_id varchar(255)`);
      console.log("Added missing column organizations.keycloak_org_id");
    }
  } catch (err) {
    console.warn('ensureOrganizationsKeycloakColumn failed:', err.message);
  }
};

router.get('/', async (req, res) => {
  const { keycloak_id } = req.query;
  try {
    if (keycloak_id && !isUuid(keycloak_id)) {
      return res.status(400).json({ error: 'Invalid keycloak_id: Must be a valid UUID' });
    }
    let query = 'SELECT * FROM users';
    const params = [];
    if (keycloak_id) { query += ' WHERE keycloak_id = $1'; params.push(keycloak_id); }
    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching users:', err.message, err.stack);
    res.status(500).json({ error: 'Error fetching users', detail: err.message });
  }
});

router.post('/', async (req, res) => {
  const { keycloak_id, username, email, role } = req.body;
  if (!keycloak_id || !username || !email) {
    return res.status(400).json({ error: 'Missing required fields: keycloak_id, username, email' });
  }
  if (!isUuid(keycloak_id)) {
    return res.status(400).json({ error: 'Invalid keycloak_id: Must be a valid UUID' });
  }

  let clientInfo = null;
  let userId;
  let kcOrgId = null;

  try {
    console.log('Starting user registration:', { keycloak_id, username });
    await ensureOrganizationsKeycloakColumn();
    await pool.query('BEGIN');

    const userRes = await pool.query(
      `INSERT INTO users (keycloak_id, username, email, role)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (keycloak_id)
       DO UPDATE SET username = EXCLUDED.username, email = EXCLUDED.email, role = EXCLUDED.role, updated_at = CURRENT_TIMESTAMP
       RETURNING id, username`,
      [keycloak_id, username, email, role || 'user']
    );
    userId = userRes.rows[0].id;
    console.log('User created/updated:', { userId });

    const orgName = sanitizeOrgName(`org-of-${username}`);
    const domain = generateDomain(orgName);

    try {
      const accessToken = await getKeycloakAdminToken();
      try {
        clientInfo = await createKeycloakClient(accessToken, username);
        console.log('Client created for user:', clientInfo);

        if (clientInfo && clientInfo.clientUuid) {
          for (const roleName of ['owner', 'reviewer', 'viewer']) {
            await createClientRole(accessToken, clientInfo.clientUuid, roleName);
          }
          try {
            const exists = await checkUserExists(accessToken, keycloak_id);
            if (exists) {
              const ownerRole = await retry(() => getClientRoleByName(accessToken, clientInfo.clientUuid, 'owner'), 5, 500);
              await assignClientRoleToUser(accessToken, keycloak_id, clientInfo.clientUuid, ownerRole);
            } else {
              console.warn('User missing in Keycloak, skipping owner role mapping:', { keycloak_id });
            }
          } catch (roleMapErr) {
            console.warn('Failed to map owner role to user:', roleMapErr?.message || roleMapErr);
          }
        }
      } catch (clientErr) {
        console.warn('Client creation failed, proceeding without client:', { message: clientErr.message, username });
      }

      const orgResponse = await axios.post(
        `${process.env.KEYCLOAK_SERVER_URL || 'http://localhost:9000'}/admin/realms/${process.env.KEYCLOAK_REALM || 'revu'}/organizations`,
        { name: orgName, domains: [domain] },
        { headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' } }
      );

      console.log('Organization creation response:', {
        status: orgResponse.status, data: orgResponse.data, headers: orgResponse.headers,
      });

      if (orgResponse.status === 201) {
        if (orgResponse.data && orgResponse.data.id) {
          kcOrgId = orgResponse.data.id;
        } else if (orgResponse.headers.location) {
          const parts = orgResponse.headers.location.split('/');
          kcOrgId = parts[parts.length - 1];
        }
        if (!kcOrgId) throw new Error('Failed to extract organization ID from response');
        console.log('Keycloak organization created:', { orgId: kcOrgId });

        const userExists = await checkUserExists(accessToken, keycloak_id);
        if (userExists) {
          await axios.post(
            `${process.env.KEYCLOAK_SERVER_URL || 'http://localhost:9000'}/admin/realms/${process.env.KEYCLOAK_REALM || 'revu'}/organizations/${kcOrgId}/members`,
            { userId: keycloak_id, roles: ['owner'] },
            { headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' } }
          );
          console.log('User added as member in Keycloak:', { keycloak_id, orgId: kcOrgId });
        } else {
          console.warn('User does not exist in Keycloak, skipping membership assignment:', { keycloak_id });
        }
      } else {
        throw new Error(`Unexpected status code: ${orgResponse.status}`);
      }
    } catch (kcErr) {
      console.warn('Keycloak org creation/membership failed, proceeding with DB only:', {
        message: kcErr.message, response: kcErr.response?.data, status: kcErr.response?.status, stack: kcErr.stack,
      });
    }

    const orgDbRes = await pool.query(
      `INSERT INTO organizations (name, owner_user_id, keycloak_org_id)
       VALUES ($1, $2, $3) RETURNING id`,
      [orgName, userId, kcOrgId]
    );
    const orgIdInDb = orgDbRes.rows[0].id;
    console.log('PostgreSQL organization created:', { orgId: orgIdInDb });

    await pool.query(
      `INSERT INTO organization_users (organization_id, user_id, role)
       VALUES ($1, $2, $3)`,
      [orgIdInDb, userId, 'owner']
    );
    console.log('User added to organization_users as owner:', { userId, orgId: orgIdInDb, role: 'owner' });

    await pool.query('COMMIT');
    console.log('Transaction committed for user:', { keycloak_id });

    res.status(201).json({
      userId,
      organizationId: orgIdInDb,
      keycloakOrgId: kcOrgId || null,
      clientId: clientInfo?.clientId || null,
      message: 'User, organization, and client registered successfully',
    });
  } catch (err) {
    await pool.query('ROLLBACK');
    console.error('Error registering user/org:', err.message, err.stack);
    res.status(500).json({ error: 'User registration/org creation failed', detail: err.message });
  }
});

module.exports = router;