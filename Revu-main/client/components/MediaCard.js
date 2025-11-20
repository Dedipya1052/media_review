import { useMemo, useState } from "react";
import API from "../lib/api";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function MediaCard({ item, onClick, onDelete, onEdit, onShare, currentUser }) {
  const src = useMemo(() => `${API_BASE}${item.file_path}`, [item]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [editTitle, setEditTitle] = useState(item.title);
  const [editLoading, setEditLoading] = useState(false);
  const [editError, setEditError] = useState("");
  const [shareMessage, setShareMessage] = useState("");
  const [shareLoading, setShareLoading] = useState(false);
  const [shareError, setShareError] = useState("");
  const [organizationUsers, setOrganizationUsers] = useState([]);
  const [selectedUsers, setSelectedUsers] = useState([]);

  const formatTimeAgo = (date) => {
    const now = new Date();
    const diff = now - new Date(date);
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    if (minutes < 1) return 'now';
    if (minutes < 60) return `${minutes}m`;
    if (hours < 24) return `${hours}h`;
    return `${days}d`;
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    if (!editTitle.trim()) {
      setEditError("Title cannot be empty");
      return;
    }
    setEditLoading(true);
    setEditError("");
    try {
      await API.patch(`/media/${item.id}`, { title: editTitle.trim() });
      setEditOpen(false);
      setEditLoading(false);
      setMenuOpen(false);
      if (onEdit) onEdit(item.id, editTitle.trim());
    } catch (err) {
      setEditError("Failed to update description");
      setEditLoading(false);
    }
  };

  const handleShare = async () => {
    if (selectedUsers.length === 0) {
      setShareError("Please select at least one user to share with");
      return;
    }

    setShareLoading(true);
    setShareError("");

    try {
      // Share with each selected user
      for (const userId of selectedUsers) {
        await API.post("/media-shared/share", {
          media_id: item.id,
          shared_by: item.uploaded_by,
          shared_with: userId,
          message: shareMessage.trim() || null
        });
      }

      setShareOpen(false);
      setMenuOpen(false);
      setSelectedUsers([]);
      setShareMessage("");
      
      if (onShare) onShare();
    } catch (err) {
      setShareError(err.response?.data?.error || "Failed to share media");
    } finally {
      setShareLoading(false);
    }
  };

  const fetchOrganizationUsers = async () => {
    try {
      // Use backend helper that returns users who share orgs with current user (accepted members)
      if (!currentUser || !currentUser.id) {
        setOrganizationUsers([]);
        setShareError("User information not available");
        return;
      }

      const resp = await API.get(`/media-shared/shareable-users?currentUserId=${currentUser.id}`);
      setOrganizationUsers(resp.data || []);

      if (!resp.data || resp.data.length === 0) {
        setShareError("No eligible users found (ensure invitations are accepted)");
      } else {
        setShareError("");
      }
    } catch (err) {
      console.error("Error fetching organization users:", err);
      setShareError("Failed to load organization users");
    }
  };

  const toggleUserSelection = (userId) => {
    setSelectedUsers(prev => 
      prev.includes(userId) 
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  return (
    <div className="group cursor-pointer relative" onClick={onClick}>
      {/* Card layout & preview */}
      <div className="relative p-[1px] rounded-2xl bg-gradient-to-br from-white/20 via-white/5 to-transparent hover:from-white/30 hover:via-white/10 transition-all duration-700 hover:scale-[1.01] shadow-2xl hover:shadow-3xl">
        <div className="relative bg-gradient-to-br from-black via-gray-900 to-black rounded-2xl overflow-hidden backdrop-blur-xl">
          <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-black to-gray-900 rounded-t-2xl">
            {item.type === "image" ? (
              <img
                src={src}
                alt={item.title}
                className="w-full h-full object-cover transition-all duration-1000 ease-out group-hover:scale-110 group-hover:contrast-125"
              />
            ) : (
              <video
                src={src}
                className="w-full h-full object-cover transition-all duration-1000 ease-out group-hover:scale-110"
                muted
                preload="metadata"
                style={{ background: "#222" }}
              />
            )}
            {/* Quick actions button */}
            <div className="absolute top-4 right-4">
              <button
                type="button"
                aria-label="Options"
                className="w-9 h-9 bg-white/5 backdrop-blur-2xl rounded-xl flex items-center justify-center border border-white/20 hover:bg-white/10 hover:border-white/30 transition shadow-xl"
                onClick={(e) => {
                  e.stopPropagation();
                  setMenuOpen(m => !m);
                }}
              >
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <circle cx="5" cy="12" r="2"/>
                  <circle cx="12" cy="12" r="2"/>
                  <circle cx="19" cy="12" r="2"/>
                </svg>
              </button>
              {/* Dropdown */}
              {menuOpen && (
                <div className="absolute right-0 mt-2 w-44 bg-black/90 backdrop-blur-2xl text-white rounded-xl shadow-2xl border border-white/10 z-50 overflow-hidden">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setMenuOpen(false);
                      setEditOpen(true);
                      setEditTitle(item.title);
                      setEditError("");
                    }}
                    className="block w-full text-left px-4 py-3 hover:bg-white/10 transition font-medium"
                  >✏️ Edit description</button>
                  <div className="border-t border-white/10"></div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setMenuOpen(false);
                      setShareOpen(true);
                      fetchOrganizationUsers();
                    }}
                    className="block w-full text-left px-4 py-3 hover:bg-white/10 transition font-medium"
                  >📤 Share media</button>
                  <div className="border-t border-white/10"></div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setMenuOpen(false);
                      setConfirmOpen(true);
                    }}
                    className="block w-full text-left px-4 py-3 hover:bg-red-500/20 transition font-medium text-red-400"
                  >🗑️ Delete file</button>
                </div>
              )}
            </div>
          </div>
          {/* Card info */}
          <div className="p-6 bg-gradient-to-b from-gray-900/50 to-black/80">
            <h3 className="text-white font-semibold text-lg mb-2 line-clamp-2 leading-tight group-hover:text-white/90 transition duration-300">
              {item.title}
            </h3>
            <div className="flex items-center gap-2 text-sm text-white/70 mb-2">
              <span className="font-bold">{item.username || "Unknown"}</span>
              <span>· {formatTimeAgo(item.created_at)} ago</span>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Modal Popup (fullscreen, centered) */}
      {editOpen && (
        <div
          className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/70 backdrop-blur-md px-4"
          tabIndex={-1}
          onClick={() => setEditOpen(false)}
        >
          <div
            className="max-w-xl w-full bg-gradient-to-br from-black to-gray-900 border border-white/20 rounded-3xl shadow-2xl p-10 mx-auto flex flex-col items-center"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center border border-white/20">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </div>
              <div>
              <h3 className="text-2xl font-bold tracking-wide mb-2 text-white">Edit Description</h3>
                <p className="text-white/70">Update the title of your media file</p>
              </div>
            </div>
            <form onSubmit={handleEditSubmit} className="w-full">
              <label className="block text-white/80 text-sm font-bold mb-3 tracking-wider" htmlFor="media-title">
                Title
              </label>
              <input
                id="media-title"
                type="text"
                className="w-full px-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 transition text-lg mb-4"
                value={editTitle}
                onChange={e => setEditTitle(e.target.value)}
                placeholder="Enter new title..."
                autoFocus
              />
              {editError && (
                <div className="mb-4 text-red-400 font-semibold bg-red-500/20 border border-red-500/30 rounded px-4 py-2">{editError}</div>
              )}
              <div className="flex gap-4 pt-2 justify-end">
                <button
                  type="button"
                  className="px-5 py-3 bg-white/10 hover:bg-white/20 rounded-xl text-white font-bold border border-white/20 hover:border-white/30 transition tracking-wider"
                  onClick={() => setEditOpen(false)}
                >Cancel</button>
                <button
                  type="submit"
                  disabled={editLoading || !editTitle.trim() || editTitle.trim() === item.title}
                  className="px-8 py-3 bg-blue-700 hover:bg-blue-800 rounded-xl text-white font-bold transition shadow-xl disabled:opacity-50"
                >
                  {editLoading ? (
                    <>
                      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2 inline-block"></span>
                      Saving...
                    </>
                  ) : ("Save")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {confirmOpen && (
        <div
          className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/70 backdrop-blur-md px-4"
          onClick={() => setConfirmOpen(false)}
        >
          <div
            className="max-w-md w-full bg-gradient-to-br from-black to-gray-900 border border-white/20 rounded-3xl shadow-2xl p-8 mx-auto flex flex-col items-center"
            onClick={e => e.stopPropagation()}
          >
            <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mb-4 border border-red-500/30">
              <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold tracking-wide mb-2 text-white">Edit Description</h3>
            <div className="text-sm text-white/70 mb-6 text-center leading-relaxed">
              Are you sure you want to delete <span className="font-bold text-white">"{item.title}"</span>?<br />This action cannot be undone.
            </div>
            <div className="flex gap-4 w-full pt-2 justify-end">
              <button
                className="px-5 py-3 bg-white/10 hover:bg-white/20 rounded-xl text-white font-bold border border-white/20 hover:border-white/30 transition tracking-wider"
                onClick={() => setConfirmOpen(false)}
              >Cancel</button>
              <button
                className="px-8 py-3 bg-red-600 hover:bg-red-700 rounded-xl text-white font-bold transition shadow-xl tracking-wider"
                onClick={() => {
                  setConfirmOpen(false);
                  setMenuOpen(false);
                  if (onDelete) onDelete(item.id);
                }}
              >Delete</button>
            </div>
          </div>
        </div>
      )}

      {/* Share Modal */}
      {shareOpen && (
        <div
          className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/70 backdrop-blur-md px-4"
          tabIndex={-1}
          onClick={() => setShareOpen(false)}
        >
          <div
            className="max-w-2xl w-full bg-gradient-to-br from-black to-gray-900 border border-white/20 rounded-3xl shadow-2xl p-10 mx-auto flex flex-col items-center"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center border border-white/20">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                </svg>
              </div>
              <div>
                <h3 className="text-2xl font-bold tracking-wide mb-2 text-white">Share Media</h3>
                <p className="text-white/70">Share "{item.title}" with organization members</p>
              </div>
            </div>

            <div className="w-full mb-6">
              <label className="block text-white/80 text-sm font-bold mb-3 tracking-wider">
                Message (optional)
              </label>
              <textarea
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 transition resize-none"
                rows="3"
                value={shareMessage}
                onChange={e => setShareMessage(e.target.value)}
                placeholder="Add a message for the recipients..."
              />
            </div>

            <div className="w-full mb-6">
              <label className="block text-white/80 text-sm font-bold mb-3 tracking-wider">
                Select Users to Share With
              </label>
              <div className="max-h-48 overflow-y-auto bg-white/5 rounded-xl border border-white/20 p-4">
                {organizationUsers.length === 0 ? (
                  <p className="text-white/50 text-center py-4">Loading users...</p>
                ) : (
                  organizationUsers.map(user => (
                    <label key={user.id} className="flex items-center gap-3 py-2 cursor-pointer hover:bg-white/5 rounded-lg px-2">
                      <input
                        type="checkbox"
                        checked={selectedUsers.includes(user.id)}
                        onChange={() => toggleUserSelection(user.id)}
                        className="w-4 h-4 text-blue-600 bg-white/10 border-white/20 rounded focus:ring-blue-500 focus:ring-2"
                      />
                      <div className="flex-1">
                        <div className="text-white font-medium">{user.username}</div>
                        <div className="text-white/60 text-sm capitalize">{user.role}</div>
                      </div>
                    </label>
                  ))
                )}
              </div>
            </div>

            {shareError && (
              <div className="mb-4 text-red-400 font-semibold bg-red-500/20 border border-red-500/30 rounded px-4 py-2 w-full text-center">
                {shareError}
              </div>
            )}

            <div className="flex gap-4 pt-2 justify-end w-full">
              <button
                type="button"
                className="px-5 py-3 bg-white/10 hover:bg-white/20 rounded-xl text-white font-bold border border-white/20 hover:border-white/30 transition tracking-wider"
                onClick={() => setShareOpen(false)}
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={shareLoading || selectedUsers.length === 0}
                className="px-8 py-3 bg-blue-700 hover:bg-blue-800 rounded-xl text-white font-bold transition shadow-xl disabled:opacity-50"
                onClick={handleShare}
              >
                {shareLoading ? (
                  <>
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2 inline-block"></span>
                    Sharing...
                  </>
                ) : (
                  `Share with ${selectedUsers.length} user${selectedUsers.length !== 1 ? 's' : ''}`
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
