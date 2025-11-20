-- Add missing tables for media sharing functionality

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

-- Create comments table if it doesn't exist
CREATE TABLE IF NOT EXISTS comments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    media_id UUID REFERENCES media(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    username VARCHAR(255) NOT NULL,
    text TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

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

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_media_shared_shared_with ON media_shared(shared_with);
CREATE INDEX IF NOT EXISTS idx_media_shared_media_id ON media_shared(media_id);
CREATE INDEX IF NOT EXISTS idx_comments_media_id ON comments(media_id);
CREATE INDEX IF NOT EXISTS idx_annotations_media_id ON annotations(media_id);

-- Insert sample data for testing (optional)
-- This will help test the functionality
INSERT INTO media_shared (media_id, shared_by, shared_with, message, permission_level, organization_id)
SELECT 
    m.id,
    u1.id,
    u2.id,
    'Sample shared media for testing',
    'viewer',
    o.id
FROM media m
CROSS JOIN users u1
CROSS JOIN users u2
CROSS JOIN organizations o
WHERE u1.id != u2.id
LIMIT 1
ON CONFLICT DO NOTHING;
