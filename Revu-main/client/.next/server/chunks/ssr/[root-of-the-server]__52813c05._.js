module.exports = {

"[externals]/socket.io-client [external] (socket.io-client, esm_import)": ((__turbopack_context__) => {
"use strict";

var { a: __turbopack_async_module__ } = __turbopack_context__;
__turbopack_async_module__(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
const mod = await __turbopack_context__.y("socket.io-client");

__turbopack_context__.n(mod);
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, true);}),
"[project]/lib/socket.js [ssr] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { a: __turbopack_async_module__ } = __turbopack_context__;
__turbopack_async_module__(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s({
    "socket": ()=>socket
});
var __TURBOPACK__imported__module__$5b$externals$5d2f$socket$2e$io$2d$client__$5b$external$5d$__$28$socket$2e$io$2d$client$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/socket.io-client [external] (socket.io-client, esm_import)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f$socket$2e$io$2d$client__$5b$external$5d$__$28$socket$2e$io$2d$client$2c$__esm_import$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f$socket$2e$io$2d$client__$5b$external$5d$__$28$socket$2e$io$2d$client$2c$__esm_import$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:5000';
const socket = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$socket$2e$io$2d$client__$5b$external$5d$__$28$socket$2e$io$2d$client$2c$__esm_import$29$__["io"])(SOCKET_URL, {
    autoConnect: false,
    transports: [
        'websocket',
        'polling'
    ]
});
// Connection event listeners for debugging
socket.on('connect', ()=>{
    console.log('🔗 Connected to server:', socket.id);
});
socket.on('disconnect', ()=>{
    console.log('❌ Disconnected from server');
});
socket.on('connect_error', (error)=>{
    console.error('❌ Connection error:', error);
});
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[externals]/axios [external] (axios, esm_import)": ((__turbopack_context__) => {
"use strict";

var { a: __turbopack_async_module__ } = __turbopack_context__;
__turbopack_async_module__(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
const mod = await __turbopack_context__.y("axios");

__turbopack_context__.n(mod);
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, true);}),
"[project]/lib/api.js [ssr] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { a: __turbopack_async_module__ } = __turbopack_context__;
__turbopack_async_module__(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$externals$5d2f$axios__$5b$external$5d$__$28$axios$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/axios [external] (axios, esm_import)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f$axios__$5b$external$5d$__$28$axios$2c$__esm_import$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f$axios__$5b$external$5d$__$28$axios$2c$__esm_import$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
const API = __TURBOPACK__imported__module__$5b$externals$5d2f$axios__$5b$external$5d$__$28$axios$2c$__esm_import$29$__["default"].create({
    baseURL: ("TURBOPACK compile-time value", "http://localhost:5000") || "http://localhost:5000"
});
const __TURBOPACK__default__export__ = API;
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/components/PrivateChat.js [ssr] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { a: __turbopack_async_module__ } = __turbopack_context__;
__turbopack_async_module__(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s({
    "default": ()=>PrivateChat
});
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$socket$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/socket.js [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/api.js [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$socket$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$socket$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
function PrivateChat({ keycloak }) {
    const [chats, setChats] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [selectedChat, setSelectedChat] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [messages, setMessages] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [newMessage, setNewMessage] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])('');
    const [users, setUsers] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [searchQuery, setSearchQuery] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])('');
    const [isConnected, setIsConnected] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [typingUsers, setTypingUsers] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(new Set());
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(true);
    const [showUserList, setShowUserList] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [showInvitesPanel, setShowInvitesPanel] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [invites, setInvites] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])({
        sent: [],
        received: []
    });
    const [inviteModalOpen, setInviteModalOpen] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [inviteTargetUser, setInviteTargetUser] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [inviteRole, setInviteRole] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])('viewer');
    const [invitesLoading, setInvitesLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const messagesEndRef = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])(null);
    const typingTimeoutRef = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])(null);
    const currentUser = keycloak?.tokenParsed;
    // Auto-scroll to bottom
    const scrollToBottom = ()=>{
        messagesEndRef.current?.scrollIntoView({
            behavior: 'smooth'
        });
    };
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        scrollToBottom();
    }, [
        messages
    ]);
    // Socket connection and event handlers
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        if (!keycloak?.authenticated || !currentUser) return;
        const connectToPrivateChat = ()=>{
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$socket$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["socket"].connect();
            setIsConnected(true);
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$socket$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["socket"].emit('join_private_chat', {
                userId: currentUser.sub,
                username: currentUser.preferred_username || 'Unknown',
                avatar: currentUser.picture || null
            });
        };
        const handleJoinSuccess = ()=>{
            loadChats();
            loadUsers();
            loadInvites();
            testDatabase(); // Test database setup
            setLoading(false);
        };
        const handleNewPrivateMessage = (message)=>{
            setMessages((prev)=>[
                    ...prev,
                    message
                ]);
            loadChats(); // Refresh chat list to update last message
        };
        const handleChatListUpdate = (updatedChats)=>{
            setChats(updatedChats);
        };
        const handleUserStatusUpdate = (statusData)=>{
            // Update user status in chat list and user list
            setChats((prev)=>prev.map((chat)=>({
                        ...chat,
                        otherParticipant: chat.otherParticipant.userId === statusData.userId ? {
                            ...chat.otherParticipant,
                            isOnline: statusData.isOnline,
                            lastSeen: statusData.lastSeen
                        } : chat.otherParticipant
                    })));
            setUsers((prev)=>prev.map((user)=>user.userId === statusData.userId ? {
                        ...user,
                        isOnline: statusData.isOnline,
                        lastSeen: statusData.lastSeen
                    } : user));
        };
        const handleUserTyping = ({ senderId, senderUsername, isTyping })=>{
            setTypingUsers((prev)=>{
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
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$socket$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["socket"].on('join_success', handleJoinSuccess);
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$socket$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["socket"].on('new_private_message', handleNewPrivateMessage);
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$socket$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["socket"].on('chat_list_update', handleChatListUpdate);
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$socket$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["socket"].on('user_status_update', handleUserStatusUpdate);
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$socket$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["socket"].on('user_typing', handleUserTyping);
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$socket$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["socket"].on('invitation_received', ()=>loadInvites());
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$socket$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["socket"].on('invitation_accepted', ()=>loadInvites());
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$socket$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["socket"].on('invitation_declined', ()=>loadInvites());
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$socket$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["socket"].on('invitation_update', ()=>loadInvites());
        connectToPrivateChat();
        return ()=>{
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$socket$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["socket"].off('join_success', handleJoinSuccess);
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$socket$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["socket"].off('new_private_message', handleNewPrivateMessage);
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$socket$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["socket"].off('chat_list_update', handleChatListUpdate);
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$socket$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["socket"].off('user_status_update', handleUserStatusUpdate);
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$socket$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["socket"].off('user_typing', handleUserTyping);
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$socket$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["socket"].off('invitation_received');
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$socket$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["socket"].off('invitation_accepted');
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$socket$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["socket"].off('invitation_declined');
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$socket$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["socket"].off('invitation_update');
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$socket$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["socket"].disconnect();
            setIsConnected(false);
        };
    }, [
        keycloak?.authenticated,
        currentUser
    ]);
    // Load chats
    const loadChats = async ()=>{
        try {
            const response = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"].get(`/private-chat/chats/${currentUser.sub}`);
            setChats(response.data);
        } catch (error) {
            console.error('Error loading chats:', error);
        }
    };
    // Load users for new chat
    const loadUsers = async ()=>{
        try {
            const response = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"].get(`/private-chat/users/${currentUser.sub}`);
            setUsers(response.data);
        } catch (error) {
            console.error('Error loading users:', error);
        }
    };
    // Load invitations (sent and received)
    const loadInvites = async ()=>{
        if (!currentUser?.sub) return;
        setInvitesLoading(true);
        try {
            console.log('Loading invitations for user:', currentUser.sub);
            const response = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"].get(`/api/invitations`, {
                params: {
                    userKeycloakId: currentUser.sub
                }
            });
            console.log('Invitations response:', response.data);
            setInvites({
                sent: response.data?.sent || [],
                received: response.data?.received || []
            });
        } catch (error) {
            console.error('Error loading invitations:', error);
            console.error('Error details:', error.response?.data);
        } finally{
            setInvitesLoading(false);
        }
    };
    // Test database setup
    const testDatabase = async ()=>{
        if (!currentUser?.sub) return;
        try {
            const response = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"].get(`/api/test-db`, {
                params: {
                    userKeycloakId: currentUser.sub
                }
            });
            console.log('Database test result:', response.data);
            // Also test invitations
            const inviteResponse = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"].get(`/api/test-invitations`, {
                params: {
                    userKeycloakId: currentUser.sub
                }
            });
            console.log('Invitations test result:', inviteResponse.data);
            // Test organization membership
            const membershipResponse = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"].get(`/api/test-membership`, {
                params: {
                    userKeycloakId: currentUser.sub
                }
            });
            console.log('Membership test result:', membershipResponse.data);
        } catch (error) {
            console.error('Database test failed:', error);
        }
    };
    // Load messages for selected chat
    const loadMessages = async (chatId)=>{
        try {
            const response = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"].get(`/private-chat/messages/${chatId}`);
            setMessages(response.data.messages);
            // Mark messages as read
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$socket$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["socket"].emit('mark_messages_read', {
                chatId,
                userId: currentUser.sub
            });
        } catch (error) {
            console.error('Error loading messages:', error);
        }
    };
    // Handle chat selection
    const handleChatSelect = (chat)=>{
        setSelectedChat(chat);
        loadMessages(chat._id);
        setShowUserList(false);
    };
    // Handle sending messages
    const handleSendMessage = (e)=>{
        e.preventDefault();
        if (!newMessage.trim() || !selectedChat || !isConnected) return;
        const receiverId = selectedChat.otherParticipant.userId;
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$socket$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["socket"].emit('send_private_message', {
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
    const startNewChat = (user)=>{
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
    const openInviteModal = (user)=>{
        setInviteTargetUser(user);
        setInviteRole('viewer');
        setInviteModalOpen(true);
    };
    // Send invite
    const sendInvite = async ()=>{
        if (!inviteTargetUser) return;
        console.log('Sending invite with data:', {
            from_user_id: currentUser.sub,
            to_user_id: inviteTargetUser.userId,
            role: inviteRole
        });
        try {
            const response = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"].post('/api/invite', {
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
    const acceptInvite = async (invitationId)=>{
        try {
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"].post(`/api/invitations/${invitationId}/accept`, {
                userKeycloakId: currentUser.sub
            });
            await loadInvites();
        } catch (error) {
            console.error('Error accepting invite:', error?.response?.data || error.message);
        }
    };
    // Decline invite
    const declineInvite = async (invitationId)=>{
        try {
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"].post(`/api/invitations/${invitationId}/decline`, {
                userKeycloakId: currentUser.sub
            });
            await loadInvites();
        } catch (error) {
            console.error('Error declining invite:', error?.response?.data || error.message);
        }
    };
    // Typing handlers
    const handleTypingStart = ()=>{
        if (!selectedChat) return;
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$socket$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["socket"].emit('typing_start', {
            senderId: currentUser.sub,
            receiverId: selectedChat.otherParticipant.userId,
            senderUsername: currentUser.preferred_username || 'Unknown'
        });
        if (typingTimeoutRef.current) {
            clearTimeout(typingTimeoutRef.current);
        }
        typingTimeoutRef.current = setTimeout(()=>{
            handleTypingStop();
        }, 2000);
    };
    const handleTypingStop = ()=>{
        if (!selectedChat) return;
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$socket$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["socket"].emit('typing_stop', {
            senderId: currentUser.sub,
            receiverId: selectedChat.otherParticipant.userId,
            senderUsername: currentUser.preferred_username || 'Unknown'
        });
        if (typingTimeoutRef.current) {
            clearTimeout(typingTimeoutRef.current);
        }
    };
    // Format time
    const formatTime = (timestamp)=>{
        return new Date(timestamp).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit'
        });
    };
    const formatLastSeen = (lastSeen)=>{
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
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
            className: "flex-1 flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "text-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h2", {
                        className: "text-2xl font-bold text-white mb-4",
                        children: "Private Messages"
                    }, void 0, false, {
                        fileName: "[project]/components/PrivateChat.js",
                        lineNumber: 366,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                        className: "text-white/70",
                        children: "Please log in to access your messages"
                    }, void 0, false, {
                        fileName: "[project]/components/PrivateChat.js",
                        lineNumber: 367,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/PrivateChat.js",
                lineNumber: 365,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/PrivateChat.js",
            lineNumber: 364,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "flex-1 flex bg-gradient-to-br from-black via-gray-900 to-black",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "w-1/3 bg-black/20 backdrop-blur-xl border-r border-white/10 flex flex-col",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "p-4 border-b border-white/10",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        className: "flex items-center justify-between mb-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h2", {
                                                className: "text-xl font-bold text-white",
                                                children: "Messages"
                                            }, void 0, false, {
                                                fileName: "[project]/components/PrivateChat.js",
                                                lineNumber: 381,
                                                columnNumber: 13
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                                        onClick: ()=>setShowInvitesPanel(!showInvitesPanel),
                                                        title: "Invitations",
                                                        className: `w-10 h-10 ${showInvitesPanel ? 'bg-purple-700' : 'bg-purple-600 hover:bg-purple-700'} rounded-full flex items-center justify-center text-white transition-all shadow-xl`,
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("svg", {
                                                            className: "w-5 h-5",
                                                            fill: "none",
                                                            stroke: "currentColor",
                                                            viewBox: "0 0 24 24",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("path", {
                                                                strokeLinecap: "round",
                                                                strokeLinejoin: "round",
                                                                strokeWidth: 2,
                                                                d: "M8 10h.01M12 10h.01M16 10h.01M9 16h6a2 2 0 002-2V7a2 2 0 00-2-2H9a2 2 0 00-2 2v7a2 2 0 002 2z"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/PrivateChat.js",
                                                                lineNumber: 389,
                                                                columnNumber: 19
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/PrivateChat.js",
                                                            lineNumber: 388,
                                                            columnNumber: 17
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/PrivateChat.js",
                                                        lineNumber: 383,
                                                        columnNumber: 15
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                                        onClick: ()=>setShowUserList(!showUserList),
                                                        className: "w-10 h-10 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center text-white transition-all shadow-xl",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("svg", {
                                                            className: "w-5 h-5",
                                                            fill: "none",
                                                            stroke: "currentColor",
                                                            viewBox: "0 0 24 24",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("path", {
                                                                strokeLinecap: "round",
                                                                strokeLinejoin: "round",
                                                                strokeWidth: 2,
                                                                d: "M12 4v16m8-8H4"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/PrivateChat.js",
                                                                lineNumber: 397,
                                                                columnNumber: 19
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/PrivateChat.js",
                                                            lineNumber: 396,
                                                            columnNumber: 17
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/PrivateChat.js",
                                                        lineNumber: 392,
                                                        columnNumber: 15
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/PrivateChat.js",
                                                lineNumber: 382,
                                                columnNumber: 13
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/PrivateChat.js",
                                        lineNumber: 380,
                                        columnNumber: 11
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-2 text-sm",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                className: `w-2 h-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`
                                            }, void 0, false, {
                                                fileName: "[project]/components/PrivateChat.js",
                                                lineNumber: 405,
                                                columnNumber: 13
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                className: "text-white/60",
                                                children: isConnected ? 'Connected' : 'Disconnected'
                                            }, void 0, false, {
                                                fileName: "[project]/components/PrivateChat.js",
                                                lineNumber: 406,
                                                columnNumber: 13
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/PrivateChat.js",
                                        lineNumber: 404,
                                        columnNumber: 11
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/PrivateChat.js",
                                lineNumber: 379,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "flex-1 overflow-y-auto",
                                children: showInvitesPanel ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "p-4 space-y-6",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h3", {
                                                    className: "text-white font-semibold mb-3",
                                                    children: "Received Invitations"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/PrivateChat.js",
                                                    lineNumber: 417,
                                                    columnNumber: 17
                                                }, this),
                                                invitesLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                    className: "text-white/60 text-sm",
                                                    children: "Loading..."
                                                }, void 0, false, {
                                                    fileName: "[project]/components/PrivateChat.js",
                                                    lineNumber: 419,
                                                    columnNumber: 19
                                                }, this) : invites.received.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                    className: "text-white/40 text-sm",
                                                    children: "No received invitations"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/PrivateChat.js",
                                                    lineNumber: 421,
                                                    columnNumber: 19
                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                    className: "space-y-2",
                                                    children: invites.received.map((inv)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                            className: "p-3 rounded-lg bg-white/5 text-white/80",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                className: "flex items-center justify-between",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                                className: "font-medium",
                                                                                children: inv.organization_name
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/components/PrivateChat.js",
                                                                                lineNumber: 428,
                                                                                columnNumber: 29
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                                className: "text-xs text-white/50",
                                                                                children: [
                                                                                    "Role: ",
                                                                                    inv.role || inv.invited_role,
                                                                                    " • ",
                                                                                    inv.status
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/components/PrivateChat.js",
                                                                                lineNumber: 429,
                                                                                columnNumber: 29
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/components/PrivateChat.js",
                                                                        lineNumber: 427,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    inv.status === 'pending' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                        className: "flex items-center gap-2",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                                                                onClick: ()=>acceptInvite(inv.invitation_id || inv.id),
                                                                                className: "px-3 py-1 bg-green-600 hover:bg-green-700 text-white text-sm rounded",
                                                                                children: "Accept"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/components/PrivateChat.js",
                                                                                lineNumber: 433,
                                                                                columnNumber: 31
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                                                                onClick: ()=>declineInvite(inv.invitation_id || inv.id),
                                                                                className: "px-3 py-1 bg-red-600 hover:bg-red-700 text-white text-sm rounded",
                                                                                children: "Decline"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/components/PrivateChat.js",
                                                                                lineNumber: 434,
                                                                                columnNumber: 31
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/components/PrivateChat.js",
                                                                        lineNumber: 432,
                                                                        columnNumber: 29
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/PrivateChat.js",
                                                                lineNumber: 426,
                                                                columnNumber: 25
                                                            }, this)
                                                        }, inv.invitation_id || inv.id, false, {
                                                            fileName: "[project]/components/PrivateChat.js",
                                                            lineNumber: 425,
                                                            columnNumber: 23
                                                        }, this))
                                                }, void 0, false, {
                                                    fileName: "[project]/components/PrivateChat.js",
                                                    lineNumber: 423,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/PrivateChat.js",
                                            lineNumber: 416,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h3", {
                                                    className: "text-white font-semibold mb-3",
                                                    children: "Sent Invitations"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/PrivateChat.js",
                                                    lineNumber: 444,
                                                    columnNumber: 17
                                                }, this),
                                                invitesLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                    className: "text-white/60 text-sm",
                                                    children: "Loading..."
                                                }, void 0, false, {
                                                    fileName: "[project]/components/PrivateChat.js",
                                                    lineNumber: 446,
                                                    columnNumber: 19
                                                }, this) : invites.sent.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                    className: "text-white/40 text-sm",
                                                    children: "No sent invitations"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/PrivateChat.js",
                                                    lineNumber: 448,
                                                    columnNumber: 19
                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                    className: "space-y-2",
                                                    children: invites.sent.map((inv)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                            className: "p-3 rounded-lg bg-white/5 text-white/80",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                className: "flex items-center justify-between",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                            className: "font-medium",
                                                                            children: inv.organization_name
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/PrivateChat.js",
                                                                            lineNumber: 455,
                                                                            columnNumber: 29
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                            className: "text-xs text-white/50",
                                                                            children: [
                                                                                "To: ",
                                                                                inv.to_username || inv.to_user_id,
                                                                                " • Role: ",
                                                                                inv.role || inv.invited_role,
                                                                                " • ",
                                                                                inv.status
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/components/PrivateChat.js",
                                                                            lineNumber: 456,
                                                                            columnNumber: 29
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/components/PrivateChat.js",
                                                                    lineNumber: 454,
                                                                    columnNumber: 27
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/PrivateChat.js",
                                                                lineNumber: 453,
                                                                columnNumber: 25
                                                            }, this)
                                                        }, inv.invitation_id || inv.id, false, {
                                                            fileName: "[project]/components/PrivateChat.js",
                                                            lineNumber: 452,
                                                            columnNumber: 23
                                                        }, this))
                                                }, void 0, false, {
                                                    fileName: "[project]/components/PrivateChat.js",
                                                    lineNumber: 450,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/PrivateChat.js",
                                            lineNumber: 443,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/PrivateChat.js",
                                    lineNumber: 415,
                                    columnNumber: 13
                                }, this) : showUserList ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "p-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h3", {
                                            className: "text-white font-semibold mb-4",
                                            children: "Start New Chat"
                                        }, void 0, false, {
                                            fileName: "[project]/components/PrivateChat.js",
                                            lineNumber: 467,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                            className: "space-y-2",
                                            children: users.map((user)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-all",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                            className: "relative",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                    className: "w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center text-white font-bold",
                                                                    children: user.avatar ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("img", {
                                                                        src: user.avatar,
                                                                        alt: user.username,
                                                                        className: "w-full h-full rounded-full object-cover"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/PrivateChat.js",
                                                                        lineNumber: 477,
                                                                        columnNumber: 27
                                                                    }, this) : user.username[0].toUpperCase()
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/PrivateChat.js",
                                                                    lineNumber: 475,
                                                                    columnNumber: 23
                                                                }, this),
                                                                user.isOnline && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                    className: "absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-black rounded-full animate-pulse"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/PrivateChat.js",
                                                                    lineNumber: 483,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/PrivateChat.js",
                                                            lineNumber: 474,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                            className: "flex-1 min-w-0",
                                                            onClick: ()=>startNewChat(user),
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                    className: "text-white font-medium truncate",
                                                                    children: user.username
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/PrivateChat.js",
                                                                    lineNumber: 487,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                    className: "text-white/40 text-sm",
                                                                    children: user.isOnline ? 'Online' : `Last seen ${formatLastSeen(user.lastSeen)}`
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/PrivateChat.js",
                                                                    lineNumber: 488,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/PrivateChat.js",
                                                            lineNumber: 486,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                                            onClick: ()=>openInviteModal(user),
                                                            className: "px-2 py-1 bg-purple-600 hover:bg-purple-700 text-white text-xs rounded",
                                                            title: "Invite to your organization",
                                                            children: "Invite"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/PrivateChat.js",
                                                            lineNumber: 492,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, user.userId, true, {
                                                    fileName: "[project]/components/PrivateChat.js",
                                                    lineNumber: 470,
                                                    columnNumber: 19
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/components/PrivateChat.js",
                                            lineNumber: 468,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/PrivateChat.js",
                                    lineNumber: 466,
                                    columnNumber: 13
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "divide-y divide-white/5",
                                    children: chats.map((chat)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                            onClick: ()=>handleChatSelect(chat),
                                            className: `p-4 hover:bg-white/5 cursor-pointer transition-all ${selectedChat?._id === chat._id ? 'bg-white/10' : ''}`,
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                        className: "relative",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                className: "w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center text-white font-bold",
                                                                children: chat.otherParticipant.avatar ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("img", {
                                                                    src: chat.otherParticipant.avatar,
                                                                    alt: chat.otherParticipant.username,
                                                                    className: "w-full h-full rounded-full object-cover"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/PrivateChat.js",
                                                                    lineNumber: 517,
                                                                    columnNumber: 27
                                                                }, this) : chat.otherParticipant.username[0].toUpperCase()
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/PrivateChat.js",
                                                                lineNumber: 515,
                                                                columnNumber: 23
                                                            }, this),
                                                            chat.otherParticipant.isOnline && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                className: "absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-black rounded-full animate-pulse"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/PrivateChat.js",
                                                                lineNumber: 527,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/PrivateChat.js",
                                                        lineNumber: 514,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                        className: "flex-1 min-w-0",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                className: "flex items-center justify-between",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                        className: "text-white font-medium truncate",
                                                                        children: chat.otherParticipant.username
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/PrivateChat.js",
                                                                        lineNumber: 532,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    chat.lastMessage && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                        className: "text-white/40 text-xs",
                                                                        children: formatTime(chat.lastMessage.timestamp)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/PrivateChat.js",
                                                                        lineNumber: 536,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/PrivateChat.js",
                                                                lineNumber: 531,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                className: "text-white/60 text-sm truncate",
                                                                children: chat.lastMessage ? chat.lastMessage.text : 'No messages yet'
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/PrivateChat.js",
                                                                lineNumber: 541,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                className: "text-white/40 text-xs",
                                                                children: chat.otherParticipant.isOnline ? 'Online' : `Last seen ${formatLastSeen(chat.otherParticipant.lastSeen)}`
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/PrivateChat.js",
                                                                lineNumber: 544,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/PrivateChat.js",
                                                        lineNumber: 530,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/PrivateChat.js",
                                                lineNumber: 513,
                                                columnNumber: 19
                                            }, this)
                                        }, chat._id, false, {
                                            fileName: "[project]/components/PrivateChat.js",
                                            lineNumber: 506,
                                            columnNumber: 17
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/components/PrivateChat.js",
                                    lineNumber: 504,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/PrivateChat.js",
                                lineNumber: 413,
                                columnNumber: 9
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/PrivateChat.js",
                        lineNumber: 377,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "flex-1 flex flex-col",
                        children: selectedChat ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "bg-black/50 backdrop-blur-xl border-b border-white/10 p-4",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                className: "relative",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                        className: "w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center text-white font-bold",
                                                        children: selectedChat.otherParticipant.avatar ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("img", {
                                                            src: selectedChat.otherParticipant.avatar,
                                                            alt: selectedChat.otherParticipant.username,
                                                            className: "w-full h-full rounded-full object-cover"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/PrivateChat.js",
                                                            lineNumber: 566,
                                                            columnNumber: 23
                                                        }, this) : selectedChat.otherParticipant.username[0].toUpperCase()
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/PrivateChat.js",
                                                        lineNumber: 564,
                                                        columnNumber: 19
                                                    }, this),
                                                    selectedChat.otherParticipant.isOnline && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                        className: "absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-black rounded-full animate-pulse"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/PrivateChat.js",
                                                        lineNumber: 576,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/PrivateChat.js",
                                                lineNumber: 563,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                        className: "text-white font-semibold",
                                                        children: selectedChat.otherParticipant.username
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/PrivateChat.js",
                                                        lineNumber: 580,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                        className: "text-white/60 text-sm",
                                                        children: selectedChat.otherParticipant.isOnline ? 'Online' : `Last seen ${formatLastSeen(selectedChat.otherParticipant.lastSeen)}`
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/PrivateChat.js",
                                                        lineNumber: 583,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/PrivateChat.js",
                                                lineNumber: 579,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                className: "flex-1"
                                            }, void 0, false, {
                                                fileName: "[project]/components/PrivateChat.js",
                                                lineNumber: 587,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                                onClick: ()=>openInviteModal(selectedChat.otherParticipant),
                                                className: "px-3 py-1.5 bg-purple-600 hover:bg-purple-700 text-white text-sm rounded",
                                                children: "Invite"
                                            }, void 0, false, {
                                                fileName: "[project]/components/PrivateChat.js",
                                                lineNumber: 588,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/PrivateChat.js",
                                        lineNumber: 562,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/PrivateChat.js",
                                    lineNumber: 561,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "flex-1 overflow-y-auto p-4 space-y-4",
                                    children: [
                                        messages.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                            className: "flex items-center justify-center h-32",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                className: "text-white/60",
                                                children: "No messages yet. Start the conversation!"
                                            }, void 0, false, {
                                                fileName: "[project]/components/PrivateChat.js",
                                                lineNumber: 601,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/PrivateChat.js",
                                            lineNumber: 600,
                                            columnNumber: 17
                                        }, this) : messages.map((message)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                className: `flex ${message.senderId === currentUser.sub ? 'justify-end' : 'justify-start'}`,
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                    className: `max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${message.senderId === currentUser.sub ? 'bg-blue-600 text-white' : 'bg-white/10 text-white'}`,
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                            className: "break-words",
                                                            children: message.message
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/PrivateChat.js",
                                                            lineNumber: 616,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                            className: `text-xs mt-1 ${message.senderId === currentUser.sub ? 'text-blue-100' : 'text-white/40'}`,
                                                            children: formatTime(message.createdAt)
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/PrivateChat.js",
                                                            lineNumber: 617,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/PrivateChat.js",
                                                    lineNumber: 609,
                                                    columnNumber: 21
                                                }, this)
                                            }, message._id, false, {
                                                fileName: "[project]/components/PrivateChat.js",
                                                lineNumber: 605,
                                                columnNumber: 19
                                            }, this)),
                                        typingUsers.size > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                            className: "flex justify-start",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                className: "bg-white/10 text-white/60 px-4 py-2 rounded-2xl text-sm italic",
                                                children: [
                                                    Array.from(typingUsers).join(', '),
                                                    " ",
                                                    typingUsers.size === 1 ? 'is' : 'are',
                                                    " typing..."
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/PrivateChat.js",
                                                lineNumber: 630,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/PrivateChat.js",
                                            lineNumber: 629,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                            ref: messagesEndRef
                                        }, void 0, false, {
                                            fileName: "[project]/components/PrivateChat.js",
                                            lineNumber: 636,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/PrivateChat.js",
                                    lineNumber: 598,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "p-4 bg-black/30 backdrop-blur-xl border-t border-white/10",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("form", {
                                        onSubmit: handleSendMessage,
                                        className: "flex gap-3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
                                                type: "text",
                                                value: newMessage,
                                                onChange: (e)=>{
                                                    setNewMessage(e.target.value);
                                                    handleTypingStart();
                                                },
                                                placeholder: "Type a message...",
                                                className: "flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all",
                                                maxLength: 1000,
                                                disabled: !isConnected
                                            }, void 0, false, {
                                                fileName: "[project]/components/PrivateChat.js",
                                                lineNumber: 642,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                                type: "submit",
                                                disabled: !newMessage.trim() || !isConnected,
                                                className: "px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white rounded-xl font-semibold transition-all shadow-xl",
                                                children: "Send"
                                            }, void 0, false, {
                                                fileName: "[project]/components/PrivateChat.js",
                                                lineNumber: 654,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/PrivateChat.js",
                                        lineNumber: 641,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/PrivateChat.js",
                                    lineNumber: 640,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "flex-1 flex items-center justify-center",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "text-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        className: "text-6xl mb-4",
                                        children: "💬"
                                    }, void 0, false, {
                                        fileName: "[project]/components/PrivateChat.js",
                                        lineNumber: 667,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h3", {
                                        className: "text-xl font-semibold text-white mb-2",
                                        children: "Select a chat to start messaging"
                                    }, void 0, false, {
                                        fileName: "[project]/components/PrivateChat.js",
                                        lineNumber: 668,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                        className: "text-white/60",
                                        children: "Choose from your existing conversations or start a new one"
                                    }, void 0, false, {
                                        fileName: "[project]/components/PrivateChat.js",
                                        lineNumber: 669,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/PrivateChat.js",
                                lineNumber: 666,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/PrivateChat.js",
                            lineNumber: 665,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/PrivateChat.js",
                        lineNumber: 557,
                        columnNumber: 7
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/PrivateChat.js",
                lineNumber: 375,
                columnNumber: 5
            }, this),
            inviteModalOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 bg-black/60 flex items-center justify-center z-50",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: "bg-gray-900 border border-white/10 rounded-xl p-6 w-full max-w-sm",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "text-white font-semibold mb-4",
                            children: [
                                "Invite ",
                                inviteTargetUser?.username,
                                " to your organization"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/PrivateChat.js",
                            lineNumber: 679,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "space-y-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("label", {
                                    className: "flex items-center gap-2 text-white/80",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
                                            type: "radio",
                                            name: "inviteRole",
                                            value: "viewer",
                                            checked: inviteRole === 'viewer',
                                            onChange: ()=>setInviteRole('viewer')
                                        }, void 0, false, {
                                            fileName: "[project]/components/PrivateChat.js",
                                            lineNumber: 682,
                                            columnNumber: 15
                                        }, this),
                                        "Viewer"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/PrivateChat.js",
                                    lineNumber: 681,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("label", {
                                    className: "flex items-center gap-2 text-white/80",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
                                            type: "radio",
                                            name: "inviteRole",
                                            value: "reviewer",
                                            checked: inviteRole === 'reviewer',
                                            onChange: ()=>setInviteRole('reviewer')
                                        }, void 0, false, {
                                            fileName: "[project]/components/PrivateChat.js",
                                            lineNumber: 686,
                                            columnNumber: 15
                                        }, this),
                                        "Reviewer"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/PrivateChat.js",
                                    lineNumber: 685,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/PrivateChat.js",
                            lineNumber: 680,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-end gap-2 mt-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                    onClick: ()=>{
                                        setInviteModalOpen(false);
                                        setInviteTargetUser(null);
                                    },
                                    className: "px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded",
                                    children: "Cancel"
                                }, void 0, false, {
                                    fileName: "[project]/components/PrivateChat.js",
                                    lineNumber: 691,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                    onClick: sendInvite,
                                    className: "px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded",
                                    children: "Send Invite"
                                }, void 0, false, {
                                    fileName: "[project]/components/PrivateChat.js",
                                    lineNumber: 692,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/PrivateChat.js",
                            lineNumber: 690,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/PrivateChat.js",
                    lineNumber: 678,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/PrivateChat.js",
                lineNumber: 677,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
} // Invite Role Modal
 // Render modal at end to avoid layout overlap
 // Note: Keeping this inside the same component render for simplicity
 // The block is appended after main return via a fragment trick
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/pages/message.js [ssr] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { a: __turbopack_async_module__ } = __turbopack_context__;
__turbopack_async_module__(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s({
    "default": ()=>MessagesPage
});
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PrivateChat$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/PrivateChat.js [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PrivateChat$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PrivateChat$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
function MessagesPage({ keycloak }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex flex-col",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PrivateChat$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
            keycloak: keycloak
        }, void 0, false, {
            fileName: "[project]/pages/message.js",
            lineNumber: 6,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/pages/message.js",
        lineNumber: 5,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)": ((__turbopack_context__) => {

var { m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}}),

};

//# sourceMappingURL=%5Broot-of-the-server%5D__52813c05._.js.map