import { useMemo, useState } from "react";
import API from "../lib/api";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function SharedMediaCard({ item, onClick, onRemoveShare, currentUserId }) {
  const src = useMemo(() => `${API_BASE}${item.file_path}`, [item]);
  const [removeConfirmOpen, setRemoveConfirmOpen] = useState(false);
  const [removing, setRemoving] = useState(false);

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

  const handleRemoveShare = async () => {
    setRemoving(true);
    try {
      await API.delete(`/media-shared/${item.share_id}?userId=${currentUserId}`);
      if (onRemoveShare) onRemoveShare(item.share_id);
    } catch (err) {
      console.error("Error removing share:", err);
    } finally {
      setRemoving(false);
      setRemoveConfirmOpen(false);
    }
  };

  const getPermissionBadge = (permission) => {
    const badges = {
      'owner': { text: 'Owner', color: 'bg-purple-600 text-white' },
      'admin': { text: 'Admin', color: 'bg-red-600 text-white' },
      'reviewer': { text: 'Reviewer', color: 'bg-blue-600 text-white' },
      'viewer': { text: 'Viewer', color: 'bg-gray-600 text-white' }
    };
    
    const badge = badges[permission] || badges['viewer'];
    return (
      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${badge.color}`}>
        {badge.text}
      </span>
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
            
            {/* Shared badge */}
            <div className="absolute top-4 left-4">
              <div className="bg-green-600 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
                📤 Shared
              </div>
            </div>

            {/* Permission badge */}
            <div className="absolute top-4 right-4">
              {getPermissionBadge(item.permission_level)}
            </div>

            {/* Remove share button */}
            <div className="absolute bottom-4 right-4">
              <button
                type="button"
                aria-label="Remove share"
                className="w-9 h-9 bg-red-500/20 backdrop-blur-2xl rounded-xl flex items-center justify-center border border-red-500/30 hover:bg-red-500/30 hover:border-red-500/50 transition shadow-xl"
                onClick={(e) => {
                  e.stopPropagation();
                  setRemoveConfirmOpen(true);
                }}
              >
                <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Card info */}
          <div className="p-6 bg-gradient-to-b from-gray-900/50 to-black/80">
            <h3 className="text-white font-semibold text-lg mb-2 line-clamp-2 leading-tight group-hover:text-white/90 transition duration-300">
              {item.title}
            </h3>
            
            {/* Sharing details */}
            <div className="space-y-2 mb-3">
              <div className="flex items-center gap-2 text-sm text-white/70">
                <span className="font-bold">Shared by:</span>
                <span>{item.shared_by_username || "Unknown"}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-white/70">
                <span className="font-bold">Organization:</span>
                <span>{item.organization_name || "Unknown"}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-white/70">
                <span className="font-bold">Shared:</span>
                <span>{formatTimeAgo(item.shared_at)} ago</span>
              </div>
            </div>

            {/* Message if provided */}
            {item.message && (
              <div className="bg-white/5 border border-white/10 rounded-lg p-3 mb-3">
                <p className="text-white/80 text-sm italic">"{item.message}"</p>
              </div>
            )}

            {/* Permission info */}
            <div className="flex items-center justify-between">
              <div className="text-xs text-white/60">
                {item.permission_level === 'viewer' ? (
                  <span>🔒 View only - No annotations or comments</span>
                ) : (
                  <span>✏️ Full access - Can annotate and comment</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Remove Share Confirmation Modal */}
      {removeConfirmOpen && (
        <div
          className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/70 backdrop-blur-md px-4"
          onClick={() => setRemoveConfirmOpen(false)}
        >
          <div
            className="max-w-md w-full bg-gradient-to-br from-black to-gray-900 border border-white/20 rounded-3xl shadow-2xl p-8 mx-auto flex flex-col items-center"
            onClick={e => e.stopPropagation()}
          >
            <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mb-4 border border-red-500/30">
              <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold tracking-wide mb-2 text-white">Remove Shared Access</h3>
            <div className="text-sm text-white/70 mb-6 text-center leading-relaxed">
              Are you sure you want to remove access to <span className="font-bold text-white">"{item.title}"</span>?<br />
              You won't be able to view this media anymore.
            </div>
            <div className="flex gap-4 w-full pt-2 justify-end">
              <button
                className="px-5 py-3 bg-white/10 hover:bg-white/20 rounded-xl text-white font-bold border border-white/20 hover:border-white/30 transition tracking-wider"
                onClick={() => setRemoveConfirmOpen(false)}
              >
                Cancel
              </button>
              <button
                className="px-8 py-3 bg-red-600 hover:bg-red-700 rounded-xl text-white font-bold transition shadow-xl tracking-wider"
                onClick={handleRemoveShare}
                disabled={removing}
              >
                {removing ? (
                  <>
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2 inline-block"></span>
                    Removing...
                  </>
                ) : (
                  "Remove Access"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
