import { useState, useEffect, useRef } from 'react';
import { socket } from '../lib/socket';
import API from '../lib/api';

export default function PrivateChat({ keycloak }) {
  const [chats, setChats] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [users, setUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const [typingUsers, setTypingUsers] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [showUserList, setShowUserList] = useState(false);
  const [showInvitesPanel, setShowInvitesPanel] = useState(false);
  const [invites, setInvites] = useState({ sent: [], received: [] });
  const [inviteModalOpen, setInviteModalOpen] = useState(false);
  const [inviteTargetUser, setInviteTargetUser] = useState(null);
  const [inviteRole, setInviteRole] = useState('viewer');
  const [invitesLoading, setInvitesLoading] = useState(false);

  const messagesEndRef = useRef(null);
  const typingTimeoutRef = useRef(null);
  const currentUser = keycloak?.tokenParsed;

  // Auto-scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Socket connection and event handlers
  useEffect(() => {
    if (!keycloak?.authenticated || !currentUser) return;

    const connectToPrivateChat = () => {
      socket.connect();
      setIsConnected(true);
      
      socket.emit('join_private_chat', {
        userId: currentUser.sub,
        username: currentUser.preferred_username || 'Unknown',
        avatar: currentUser.picture || null
      });
    };

    const handleJoinSuccess = () => {
      loadChats();
      loadUsers();
      loadInvites();
      testDatabase(); // Test database setup
      setLoading(false);
    };

    const handleNewPrivateMessage = (message) => {
      setMessages(prev => [...prev, message]);
      loadChats(); // Refresh chat list to update last message
    };

    const handleChatListUpdate = (updatedChats) => {
      setChats(updatedChats);
    };

    const handleUserStatusUpdate = (statusData) => {
      // Update user status in chat list and user list
      setChats(prev => prev.map(chat => ({
        ...chat,
        otherParticipant: chat.otherParticipant.userId === statusData.userId 
          ? { ...chat.otherParticipant, isOnline: statusData.isOnline, lastSeen: statusData.lastSeen }
          : chat.otherParticipant
      })));

      setUsers(prev => prev.map(user => 
        user.userId === statusData.userId 
          ? { ...user, isOnline: statusData.isOnline, lastSeen: statusData.lastSeen }
          : user
      ));
    };

    const handleUserTyping = ({ senderId, senderUsername, isTyping }) => {
      setTypingUsers(prev => {
        const newSet = new Set(prev);
        if (isTyping) {
          newSet.add(senderUsername);
        } else {
          newSet.delete(senderUsername);
        }
        return newSet;
      });
    };

    // Set up event listeners
    socket.on('join_success', handleJoinSuccess);
    socket.on('new_private_message', handleNewPrivateMessage);
    socket.on('chat_list_update', handleChatListUpdate);
    socket.on('user_status_update', handleUserStatusUpdate);
    socket.on('user_typing', handleUserTyping);
    socket.on('invitation_received', () => loadInvites());
    socket.on('invitation_accepted', () => loadInvites());
    socket.on('invitation_declined', () => loadInvites());
    socket.on('invitation_update', () => loadInvites());

    connectToPrivateChat();

    return () => {
      socket.off('join_success', handleJoinSuccess);
      socket.off('new_private_message', handleNewPrivateMessage);
      socket.off('chat_list_update', handleChatListUpdate);
      socket.off('user_status_update', handleUserStatusUpdate);
      socket.off('user_typing', handleUserTyping);
      socket.off('invitation_received');
      socket.off('invitation_accepted');
      socket.off('invitation_declined');
      socket.off('invitation_update');
      socket.disconnect();
      setIsConnected(false);
    };
  }, [keycloak?.authenticated, currentUser]);

  // Load chats
  const loadChats = async () => {
    try {
      const response = await API.get(`/private-chat/chats/${currentUser.sub}`);
      setChats(response.data);
    } catch (error) {
      console.error('Error loading chats:', error);
    }
  };

  // Load users for new chat
  const loadUsers = async () => {
    try {
      const response = await API.get(`/private-chat/users/${currentUser.sub}`);
      setUsers(response.data);
    } catch (error) {
      console.error('Error loading users:', error);
    }
  };

  // Load invitations (sent and received)
  const loadInvites = async () => {
    if (!currentUser?.sub) return;
    setInvitesLoading(true);
    try {
      console.log('Loading invitations for user:', currentUser.sub);
      const response = await API.get(`/api/invitations`, { params: { userKeycloakId: currentUser.sub } });
      console.log('Invitations response:', response.data);
      setInvites({
        sent: response.data?.sent || [],
        received: response.data?.received || []
      });
    } catch (error) {
      console.error('Error loading invitations:', error);
      console.error('Error details:', error.response?.data);
    } finally {
      setInvitesLoading(false);
    }
  };

  // Test database setup
  const testDatabase = async () => {
    if (!currentUser?.sub) return;
    try {
      const response = await API.get(`/api/test-db`, { params: { userKeycloakId: currentUser.sub } });
      console.log('Database test result:', response.data);
      
      // Also test invitations
      const inviteResponse = await API.get(`/api/test-invitations`, { params: { userKeycloakId: currentUser.sub } });
      console.log('Invitations test result:', inviteResponse.data);
      
      // Test organization membership
      const membershipResponse = await API.get(`/api/test-membership`, { params: { userKeycloakId: currentUser.sub } });
      console.log('Membership test result:', membershipResponse.data);
    } catch (error) {
      console.error('Database test failed:', error);
    }
  };

  // Load messages for selected chat
  const loadMessages = async (chatId) => {
    try {
      const response = await API.get(`/private-chat/messages/${chatId}`);
      setMessages(response.data.messages);
      
      // Mark messages as read
      socket.emit('mark_messages_read', {
        chatId,
        userId: currentUser.sub
      });
    } catch (error) {
      console.error('Error loading messages:', error);
    }
  };

  // Handle chat selection
  const handleChatSelect = (chat) => {
    setSelectedChat(chat);
    loadMessages(chat._id);
    setShowUserList(false);
  };

  // Handle sending messages
  const handleSendMessage = (e) => {
    e.preventDefault();
    
    if (!newMessage.trim() || !selectedChat || !isConnected) return;

    const receiverId = selectedChat.otherParticipant.userId;

    socket.emit('send_private_message', {
      senderId: currentUser.sub,
      senderUsername: currentUser.preferred_username || 'Unknown',
      receiverId,
      message: newMessage,
      avatar: currentUser.picture || null
    });

    setNewMessage('');
    handleTypingStop();
  };

  // Start new chat
  const startNewChat = (user) => {
    const newChat = {
      _id: `temp_${Date.now()}`,
      participants: [
        {
          userId: currentUser.sub,
          username: currentUser.preferred_username || 'Unknown',
          avatar: currentUser.picture || null
        },
        {
          userId: user.userId,
          username: user.username,
          avatar: user.avatar
        }
      ],
      otherParticipant: {
        userId: user.userId,
        username: user.username,
        avatar: user.avatar,
        isOnline: user.isOnline,
        lastSeen: user.lastSeen
      },
      lastMessage: null
    };

    setSelectedChat(newChat);
    setMessages([]);
    setShowUserList(false);
  };

  // Open invite modal for a user
  const openInviteModal = (user) => {
    setInviteTargetUser(user);
    setInviteRole('viewer');
    setInviteModalOpen(true);
  };

  // Send invite
  const sendInvite = async () => {
    if (!inviteTargetUser) return;
    console.log('Sending invite with data:', {
      from_user_id: currentUser.sub,
      to_user_id: inviteTargetUser.userId,
      role: inviteRole
    });
    try {
      const response = await API.post('/api/invite', {
        from_user_id: currentUser.sub,
        to_user_id: inviteTargetUser.userId,
        role: inviteRole
      });
      console.log('Invite sent successfully:', response.data);
      setInviteModalOpen(false);
      setInviteTargetUser(null);
      await loadInvites();
    } catch (error) {
      console.error('Error sending invite:', error?.response?.data || error.message);
      alert(`Failed to send invitation: ${error?.response?.data?.error || error.message}`);
    }
  };

  // Accept invite
  const acceptInvite = async (invitationId) => {
    try {
      await API.post(`/api/invitations/${invitationId}/accept`, { userKeycloakId: currentUser.sub });
      await loadInvites();
    } catch (error) {
      console.error('Error accepting invite:', error?.response?.data || error.message);
    }
  };

  // Decline invite
  const declineInvite = async (invitationId) => {
    try {
      await API.post(`/api/invitations/${invitationId}/decline`, { userKeycloakId: currentUser.sub });
      await loadInvites();
    } catch (error) {
      console.error('Error declining invite:', error?.response?.data || error.message);
    }
  };

  // Typing handlers
  const handleTypingStart = () => {
    if (!selectedChat) return;
    
    socket.emit('typing_start', {
      senderId: currentUser.sub,
      receiverId: selectedChat.otherParticipant.userId,
      senderUsername: currentUser.preferred_username || 'Unknown'
    });

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    typingTimeoutRef.current = setTimeout(() => {
      handleTypingStop();
    }, 2000);
  };

  const handleTypingStop = () => {
    if (!selectedChat) return;

    socket.emit('typing_stop', {
      senderId: currentUser.sub,
      receiverId: selectedChat.otherParticipant.userId,
      senderUsername: currentUser.preferred_username || 'Unknown'
    });

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }
  };

  // Format time
  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const formatLastSeen = (lastSeen) => {
    if (!lastSeen) return 'Never';
    
    const now = new Date();
    const lastSeenDate = new Date(lastSeen);
    const diffInMinutes = Math.floor((now - lastSeenDate) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return lastSeenDate.toLocaleDateString();
  };

  if (!keycloak?.authenticated) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Private Messages</h2>
          <p className="text-white/70">Please log in to access your messages</p>
        </div>
      </div>
    );
  }

  return (
    <>
    <div className="flex-1 flex bg-gradient-to-br from-black via-gray-900 to-black">
      {/* Chat List Sidebar */}
      <div className="w-1/3 bg-black/20 backdrop-blur-xl border-r border-white/10 flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-white/10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-white">Messages</h2>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowInvitesPanel(!showInvitesPanel)}
                title="Invitations"
                className={`w-10 h-10 ${showInvitesPanel ? 'bg-purple-700' : 'bg-purple-600 hover:bg-purple-700'} rounded-full flex items-center justify-center text-white transition-all shadow-xl`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16h6a2 2 0 002-2V7a2 2 0 00-2-2H9a2 2 0 00-2 2v7a2 2 0 002 2z" />
                </svg>
              </button>
              <button
                onClick={() => setShowUserList(!showUserList)}
                className="w-10 h-10 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center text-white transition-all shadow-xl"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </button>
            </div>
          </div>
          
          {/* Connection status */}
          <div className="flex items-center gap-2 text-sm">
            <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
            <span className="text-white/60">
              {isConnected ? 'Connected' : 'Disconnected'}
            </span>
          </div>
        </div>

        {/* User List / Invitations / Chat List */}
        <div className="flex-1 overflow-y-auto">
          {showInvitesPanel ? (
            <div className="p-4 space-y-6">
              <div>
                <h3 className="text-white font-semibold mb-3">Received Invitations</h3>
                {invitesLoading ? (
                  <div className="text-white/60 text-sm">Loading...</div>
                ) : invites.received.length === 0 ? (
                  <div className="text-white/40 text-sm">No received invitations</div>
                ) : (
                  <div className="space-y-2">
                    {invites.received.map((inv) => (
                      <div key={inv.invitation_id || inv.id} className="p-3 rounded-lg bg-white/5 text-white/80">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium">{inv.organization_name}</div>
                            <div className="text-xs text-white/50">Role: {inv.role || inv.invited_role} • {inv.status}</div>
                          </div>
                          { (inv.status === 'pending') && (
                            <div className="flex items-center gap-2">
                              <button onClick={() => acceptInvite(inv.invitation_id || inv.id)} className="px-3 py-1 bg-green-600 hover:bg-green-700 text-white text-sm rounded">Accept</button>
                              <button onClick={() => declineInvite(inv.invitation_id || inv.id)} className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white text-sm rounded">Decline</button>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div>
                <h3 className="text-white font-semibold mb-3">Sent Invitations</h3>
                {invitesLoading ? (
                  <div className="text-white/60 text-sm">Loading...</div>
                ) : invites.sent.length === 0 ? (
                  <div className="text-white/40 text-sm">No sent invitations</div>
                ) : (
                  <div className="space-y-2">
                    {invites.sent.map((inv) => (
                      <div key={inv.invitation_id || inv.id} className="p-3 rounded-lg bg-white/5 text-white/80">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium">{inv.organization_name}</div>
                            <div className="text-xs text-white/50">To: {inv.to_username || inv.to_user_id} • Role: {inv.role || inv.invited_role} • {inv.status}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ) : showUserList ? (
            <div className="p-4">
              <h3 className="text-white font-semibold mb-4">Start New Chat</h3>
              <div className="space-y-2">
                {users.map((user) => (
                  <div
                    key={user.userId}
                    className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-all"
                  >
                    <div className="relative">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center text-white font-bold">
                        {user.avatar ? (
                          <img src={user.avatar} alt={user.username} className="w-full h-full rounded-full object-cover" />
                        ) : (
                          user.username[0].toUpperCase()
                        )}
                      </div>
                      {user.isOnline && (
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-black rounded-full animate-pulse"></div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0" onClick={() => startNewChat(user)}>
                      <div className="text-white font-medium truncate">{user.username}</div>
                      <div className="text-white/40 text-sm">
                        {user.isOnline ? 'Online' : `Last seen ${formatLastSeen(user.lastSeen)}`}
                      </div>
                    </div>
                    <button
                      onClick={() => openInviteModal(user)}
                      className="px-2 py-1 bg-purple-600 hover:bg-purple-700 text-white text-xs rounded"
                      title="Invite to your organization"
                    >
                      Invite
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="divide-y divide-white/5">
              {chats.map((chat) => (
                <div
                  key={chat._id}
                  onClick={() => handleChatSelect(chat)}
                  className={`p-4 hover:bg-white/5 cursor-pointer transition-all ${
                    selectedChat?._id === chat._id ? 'bg-white/10' : ''
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center text-white font-bold">
                        {chat.otherParticipant.avatar ? (
                          <img 
                            src={chat.otherParticipant.avatar} 
                            alt={chat.otherParticipant.username} 
                            className="w-full h-full rounded-full object-cover" 
                          />
                        ) : (
                          chat.otherParticipant.username[0].toUpperCase()
                        )}
                      </div>
                      {chat.otherParticipant.isOnline && (
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-black rounded-full animate-pulse"></div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <div className="text-white font-medium truncate">
                          {chat.otherParticipant.username}
                        </div>
                        {chat.lastMessage && (
                          <div className="text-white/40 text-xs">
                            {formatTime(chat.lastMessage.timestamp)}
                          </div>
                        )}
                      </div>
                      <div className="text-white/60 text-sm truncate">
                        {chat.lastMessage ? chat.lastMessage.text : 'No messages yet'}
                      </div>
                      <div className="text-white/40 text-xs">
                        {chat.otherParticipant.isOnline ? 'Online' : `Last seen ${formatLastSeen(chat.otherParticipant.lastSeen)}`}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {selectedChat ? (
          <>
            {/* Chat Header */}
            <div className="bg-black/50 backdrop-blur-xl border-b border-white/10 p-4">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center text-white font-bold">
                    {selectedChat.otherParticipant.avatar ? (
                      <img 
                        src={selectedChat.otherParticipant.avatar} 
                        alt={selectedChat.otherParticipant.username} 
                        className="w-full h-full rounded-full object-cover" 
                      />
                    ) : (
                      selectedChat.otherParticipant.username[0].toUpperCase()
                    )}
                  </div>
                  {selectedChat.otherParticipant.isOnline && (
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-black rounded-full animate-pulse"></div>
                  )}
                </div>
                <div>
                  <div className="text-white font-semibold">
                    {selectedChat.otherParticipant.username}
                  </div>
                  <div className="text-white/60 text-sm">
                    {selectedChat.otherParticipant.isOnline ? 'Online' : `Last seen ${formatLastSeen(selectedChat.otherParticipant.lastSeen)}`}
                  </div>
                </div>
                <div className="flex-1" />
                <button
                  onClick={() => openInviteModal(selectedChat.otherParticipant)}
                  className="px-3 py-1.5 bg-purple-600 hover:bg-purple-700 text-white text-sm rounded"
                >
                  Invite
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.length === 0 ? (
                <div className="flex items-center justify-center h-32">
                  <div className="text-white/60">No messages yet. Start the conversation!</div>
                </div>
              ) : (
                messages.map((message) => (
                  <div 
                    key={message._id} 
                    className={`flex ${message.senderId === currentUser.sub ? 'justify-end' : 'justify-start'}`}
                  >
                    <div 
                      className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                        message.senderId === currentUser.sub
                          ? 'bg-blue-600 text-white'
                          : 'bg-white/10 text-white'
                      }`}
                    >
                      <div className="break-words">{message.message}</div>
                      <div className={`text-xs mt-1 ${
                        message.senderId === currentUser.sub ? 'text-blue-100' : 'text-white/40'
                      }`}>
                        {formatTime(message.createdAt)}
                      </div>
                    </div>
                  </div>
                ))
              )}

              {/* Typing indicator */}
              {typingUsers.size > 0 && (
                <div className="flex justify-start">
                  <div className="bg-white/10 text-white/60 px-4 py-2 rounded-2xl text-sm italic">
                    {Array.from(typingUsers).join(', ')} {typingUsers.size === 1 ? 'is' : 'are'} typing...
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Message Input */}
            <div className="p-4 bg-black/30 backdrop-blur-xl border-t border-white/10">
              <form onSubmit={handleSendMessage} className="flex gap-3">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => {
                    setNewMessage(e.target.value);
                    handleTypingStart();
                  }}
                  placeholder="Type a message..."
                  className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all"
                  maxLength={1000}
                  disabled={!isConnected}
                />
                <button
                  type="submit"
                  disabled={!newMessage.trim() || !isConnected}
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white rounded-xl font-semibold transition-all shadow-xl"
                >
                  Send
                </button>
              </form>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl mb-4">💬</div>
              <h3 className="text-xl font-semibold text-white mb-2">Select a chat to start messaging</h3>
              <p className="text-white/60">Choose from your existing conversations or start a new one</p>
            </div>
          </div>
        )}
      </div>
    </div>

    {inviteModalOpen && (
      <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
        <div className="bg-gray-900 border border-white/10 rounded-xl p-6 w-full max-w-sm">
          <div className="text-white font-semibold mb-4">Invite {inviteTargetUser?.username} to your organization</div>
          <div className="space-y-3">
            <label className="flex items-center gap-2 text-white/80">
              <input type="radio" name="inviteRole" value="viewer" checked={inviteRole === 'viewer'} onChange={() => setInviteRole('viewer')} />
              Viewer
            </label>
            <label className="flex items-center gap-2 text-white/80">
              <input type="radio" name="inviteRole" value="reviewer" checked={inviteRole === 'reviewer'} onChange={() => setInviteRole('reviewer')} />
              Reviewer
            </label>
          </div>
          <div className="flex items-center justify-end gap-2 mt-6">
            <button onClick={() => { setInviteModalOpen(false); setInviteTargetUser(null); }} className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded">Cancel</button>
            <button onClick={sendInvite} className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded">Send Invite</button>
          </div>
        </div>
      </div>
    )}
    </>
  );
}

// Invite Role Modal
// Render modal at end to avoid layout overlap
// Note: Keeping this inside the same component render for simplicity
// The block is appended after main return via a fragment trick
