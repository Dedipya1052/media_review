# Media Sharing Feature Implementation

## Overview
This document describes the implementation of a comprehensive media sharing feature for the Revu project, allowing users to share media files with other organization members based on role-based permissions.

## Features Implemented

### 1. Media Sharing
- **Share Button**: Added to the three-dots menu in MediaCard component
- **Organization Check**: Users can only share with members of the same organization
- **Role-Based Permissions**: Sharing respects user roles (owner, admin, reviewer, viewer)
- **Custom Messages**: Optional message when sharing media
- **Duplicate Prevention**: Media cannot be shared twice with the same user

### 2. Shared Media Page
- **New Navigation**: Added "Shared" link in the navbar
- **Shared Media Display**: Shows all media shared with the current user
- **Sharing Details**: Displays who shared the media, when, and any message
- **Permission Badges**: Visual indicators for permission levels
- **Filtering & Sorting**: By media type, date, title, and sharer

### 3. Role-Based Access Control
- **Viewer Role**: Can only view and play media, no annotations or comments
- **Reviewer Role**: Full access to annotate and comment
- **Admin/Owner Roles**: Full access to all features
- **Permission Warnings**: Clear messaging about restrictions

### 4. Enhanced Media Detail View
- **Shared Media Support**: Shows sharing information and restrictions
- **Permission Enforcement**: UI adapts based on user permissions
- **Restriction Overlays**: Visual indicators for restricted actions

## Database Schema

### New Table: `media_shared`
```sql
CREATE TABLE IF NOT EXISTS public.media_shared (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    media_id uuid NOT NULL REFERENCES public.media(id) ON DELETE CASCADE,
    shared_by uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    shared_with uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    message text,
    permission_level varchar(50) NOT NULL DEFAULT 'viewer',
    organization_id uuid REFERENCES public.organizations(id) ON DELETE CASCADE,
    shared_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(media_id, shared_with)
);
```

### Indexes
- `idx_media_shared_shared_with` - For quick lookup of media shared with a user
- `idx_media_shared_shared_by` - For quick lookup of media shared by a user
- `idx_media_shared_media_id` - For quick lookup by media ID
- `idx_media_shared_organization` - For organization-based queries

## API Endpoints

### POST `/media-shared/share`
Shares media with another user in the same organization.

**Request Body:**
```json
{
  "media_id": "uuid",
  "shared_by": "uuid",
  "shared_with": "uuid",
  "message": "Optional sharing message"
}
```

**Response:**
```json
{
  "message": "Media shared successfully",
  "share": { /* share object */ }
}
```

### GET `/media-shared/:userId`
Retrieves all media shared with a specific user.

**Response:**
```json
[
  {
    "id": "media_uuid",
    "title": "Media Title",
    "file_path": "/uploads/file.jpg",
    "type": "image",
    "shared_at": "2024-01-01T00:00:00Z",
    "message": "Check this out!",
    "permission_level": "viewer",
    "shared_by_username": "sharer_name",
    "organization_name": "Org Name"
  }
]
```

### GET `/media-shared/organization/:orgId/users`
Retrieves all users in an organization for sharing purposes.

**Query Parameters:**
- `currentUserId`: ID of the current user (excluded from results)

### DELETE `/media-shared/:shareId`
Removes shared media access.

**Query Parameters:**
- `userId`: ID of the user requesting deletion

## Frontend Components

### 1. MediaCard Component Updates
- Added share button to three-dots menu
- Share modal with user selection and message input
- Organization user fetching and display
- Error handling for sharing failures

### 2. New SharedMediaCard Component
- Specialized card for displaying shared media
- Permission badges and sharing information
- Remove share functionality
- Visual indicators for shared status

### 3. New Shared Page (`/shared`)
- Displays all media shared with the current user
- Filtering and sorting capabilities
- Empty state handling
- Integration with MediaDetail component

### 4. MediaDetail Component Updates
- Support for shared media display
- Role-based permission enforcement
- Permission warnings and restrictions
- Sharing information display

## User Experience Flow

### Sharing Media
1. User clicks three dots on a media card
2. Selects "Share media" option
3. Modal opens showing organization members
4. User selects recipients and adds optional message
5. Media is shared and appears in recipients' shared media

### Viewing Shared Media
1. User navigates to "Shared" page
2. Sees all media shared with them
3. Clicks on media to view details
4. Permission level determines available actions:
   - **Viewer**: View only, no annotations/comments
   - **Reviewer+**: Full access to annotate and comment

### Removing Shared Access
1. User clicks remove button on shared media card
2. Confirmation modal appears
3. Upon confirmation, access is removed
4. Media disappears from shared media list

## Security Features

### Organization Isolation
- Users can only share with members of the same organization
- Organization membership is verified before sharing

### Permission Validation
- Media ownership is verified before sharing
- Permission levels are enforced at both API and UI levels

### Access Control
- Users can only remove shares they created or received
- Proper authentication required for all operations

## Error Handling

### Common Error Scenarios
- User not in organization
- Media already shared with recipient
- Insufficient permissions
- Network failures during sharing

### User Feedback
- Clear error messages in modals
- Loading states during operations
- Success confirmations
- Permission restriction warnings

## Future Enhancements

### Potential Improvements
1. **Bulk Sharing**: Share multiple media files at once
2. **Share Expiration**: Set time limits on shared access
3. **Advanced Permissions**: Granular permission controls
4. **Share Analytics**: Track sharing patterns and usage
5. **Notification System**: Alert users when media is shared with them
6. **Share Groups**: Create groups for easier sharing

### Technical Improvements
1. **Caching**: Cache organization user lists
2. **Real-time Updates**: WebSocket notifications for new shares
3. **Search**: Search through shared media
4. **Export**: Export sharing history and permissions

## Testing Considerations

### Test Cases
1. **Sharing Flow**: Complete sharing process from start to finish
2. **Permission Enforcement**: Verify viewer restrictions work correctly
3. **Organization Isolation**: Ensure cross-organization sharing is blocked
4. **Error Handling**: Test various error scenarios
5. **UI States**: Verify loading, success, and error states
6. **Responsiveness**: Test on different screen sizes

### Edge Cases
- Users without organizations
- Empty organization memberships
- Network failures during sharing
- Invalid permission levels
- Duplicate share attempts

## Deployment Notes

### Database Migration
- Run the updated schema.sql to create the media_shared table
- Ensure proper indexes are created for performance

### Environment Variables
- Verify database connection settings
- Check API endpoint configurations

### Monitoring
- Monitor sharing API performance
- Track sharing usage patterns
- Watch for permission-related errors

## Conclusion

The media sharing feature provides a robust, secure way for organization members to collaborate on media content while maintaining proper access controls. The implementation follows best practices for security, user experience, and code maintainability.

The feature is designed to be extensible, allowing for future enhancements while providing a solid foundation for current needs.
