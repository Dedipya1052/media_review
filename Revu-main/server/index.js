const express = require('express');
const http = require('http');
const cors = require('cors');
const session = require('express-session');
require('dotenv').config();

// MongoDB connection
const connectMongoDB = require('./config/mongodb');
connectMongoDB();

const pool = require('./config/db'); // PostgreSQL for user/media metadata
const { initKeycloak, memoryStore } = require('./middleware/keycloak');

// Import controllers
const { handlePrivateChatConnection, setSocketInstance } = require('./controllers/privateChatController');

const app = express();
const server = http.createServer(app);
const io = require('socket.io')(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

// index.js
app.set('io', io);


app.use(cors());
app.use(express.json());


// Initialize Keycloak
const keycloak = initKeycloak();
app.use(session({
  secret: 'someSecret',
  resave: false,
  saveUninitialized: true,
  store: memoryStore
}));
app.use(keycloak.middleware());

// Set socket instance for chat controller
setSocketInstance(io);

// Import routes
const usersRoutes = require('./routes/users');
const mediaRoutes = require('./routes/media');
const commentsRoutes = require('./routes/comments');
const annotationsRoutes = require('./routes/annotations');
const privateChatRoutes = require('./routes/privateChat'); // Add private chat routes
const mediaSharedRoutes = require('./routes/mediaShared');

const organizationsRoutes = require('./routes/organizations');
const invitationsRoutes = require('./routes/invitations');
const invitationsApiRoutes = require('./routes/invitationsApi');


app.use('/media-shared', mediaSharedRoutes);
app.use('/users', usersRoutes);
app.use('/media', mediaRoutes);
app.use('/comments', commentsRoutes);
app.use('/annotations', annotationsRoutes);
app.use('/private-chat', privateChatRoutes); // Add private chat routes
app.use('/uploads', express.static('uploads'));
app.use('/organizations', organizationsRoutes);
app.use('/invitations', invitationsRoutes);
app.use('/api', invitationsApiRoutes);

// Socket.IO logic
io.on('connection', (socket) => {
  console.log('🔗 User connected:', socket.id);

  // Handle private chat connections
  handlePrivateChatConnection(socket);

  // Existing media-related socket handlers
  socket.on('join-media', (mediaId) => {
    socket.join(mediaId);
    console.log(`📺 User ${socket.id} joined media room: ${mediaId}`);
  });

  socket.on('new-comment', ({ mediaId, comment }) => {
    console.log('💬 Broadcasting comment to room:', mediaId);
    socket.to(mediaId).emit('new-comment', comment);
  });

  socket.on('new-annotation', ({ mediaId, annotation }) => {
    console.log('📍 Broadcasting annotation to room:', mediaId);
    socket.to(mediaId).emit('new-annotation', annotation);
  });

  socket.on('disconnect', () => {
    console.log('❌ User disconnected:', socket.id);
  });
});

// Basic routes
app.get('/', (req, res) => {
  res.json({
    message: "REVU API Server",
    status: "Running",
    features: ["Real-time Comments", "Annotations", "Socket.IO", "Private Chat"]
  });
});

app.get('/db-test', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()');
    res.json({
      postgresql: result.rows[0],
      mongodb: 'Connected ✅',
      socketio: 'Ready ✅'
    });
  } catch (err) {
    console.error(err);
    res.status(500).send('DB query failed');
  }
});

// Test endpoint for media sharing tables
app.get('/test-media-sharing', async (req, res) => {
  try {
    // Check if tables exist
    const tablesCheck = await pool.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public' 
      AND table_name IN ('media_shared', 'organization_users', 'users', 'organizations')
    `);
    
    // Check if there are any users
    const usersCheck = await pool.query('SELECT COUNT(*) as user_count FROM users');
    
    // Check if there are any organizations
    const orgsCheck = await pool.query('SELECT COUNT(*) as org_count FROM organizations');
    
    res.json({
      tables_exist: tablesCheck.rows.map(row => row.table_name),
      users_count: usersCheck.rows[0].user_count,
      organizations_count: orgsCheck.rows[0].org_count,
      status: 'Database tables check completed'
    });
  } catch (err) {
    console.error('Error checking media sharing tables:', err);
    res.status(500).json({ 
      error: 'Database check failed', 
      detail: err.message,
      tables_exist: [],
      users_count: 0,
      organizations_count: 0
    });
  }
});

// Setup missing tables endpoint
app.get('/setup-tables', async (req, res) => {
  try {
    // Create missing tables
    await pool.query(`
      -- Create media_shared table if it doesn't exist
      CREATE TABLE IF NOT EXISTS media_shared (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        media_id UUID REFERENCES media(id) ON DELETE CASCADE,
        shared_by UUID REFERENCES users(id) ON DELETE CASCADE,
        shared_with UUID REFERENCES users(id) ON DELETE CASCADE,
        message TEXT,
        permission_level VARCHAR(50) DEFAULT 'viewer',
        organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
        shared_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(media_id, shared_with)
      );
    `);

    await pool.query(`
      -- Create comments table if it doesn't exist
      CREATE TABLE IF NOT EXISTS comments (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        media_id UUID REFERENCES media(id) ON DELETE CASCADE,
        user_id UUID REFERENCES users(id) ON DELETE CASCADE,
        username VARCHAR(255) NOT NULL,
        text TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    await pool.query(`
      -- Create annotations table if it doesn't exist
      CREATE TABLE IF NOT EXISTS annotations (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        media_id UUID REFERENCES media(id) ON DELETE CASCADE,
        user_id UUID REFERENCES users(id) ON DELETE CASCADE,
        username VARCHAR(255) NOT NULL,
        type VARCHAR(50) NOT NULL,
        coordinates JSONB,
        timestamp DECIMAL,
        text TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Create indexes
    await pool.query('CREATE INDEX IF NOT EXISTS idx_media_shared_shared_with ON media_shared(shared_with);');
    await pool.query('CREATE INDEX IF NOT EXISTS idx_media_shared_media_id ON media_shared(media_id);');
    await pool.query('CREATE INDEX IF NOT EXISTS idx_comments_media_id ON comments(media_id);');
    await pool.query('CREATE INDEX IF NOT EXISTS idx_annotations_media_id ON annotations(media_id);');

    res.json({
      message: 'Missing tables created successfully',
      status: 'Database setup completed'
    });
  } catch (err) {
    console.error('Error setting up tables:', err);
    res.status(500).json({ 
      error: 'Failed to setup tables', 
      detail: err.message
    });
  }
});


const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🔌 Socket.IO ready for real-time features`);
  console.log(`💬 Private chat system ready for 1-on-1 messaging`);
});
