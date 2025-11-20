import { useEffect, useState } from "react";
import API from "../lib/api";
import SharedMediaCard from "../components/SharedMediaCard";
import MediaDetail from "../components/MediaDetail";

export default function SharedPage({ keycloak }) {
  const [sharedMedia, setSharedMedia] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentUserId, setCurrentUserId] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [filterType, setFilterType] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [error, setError] = useState("");

  // Get or create user in database
  const getCurrentUser = async () => {
    if (!keycloak?.authenticated) return null;
    try {
      const keycloakId = keycloak.tokenParsed?.sub;
      const userResponse = await API.get(`/users?keycloak_id=${keycloakId}`);
      if (Array.isArray(userResponse.data) && userResponse.data.length === 0) {
        const newUser = await API.post('/users', {
          keycloak_id: keycloakId,
          username: keycloak.tokenParsed?.preferred_username || 'Unknown',
          email: keycloak.tokenParsed?.email || '',
          role: 'user'
        });
        return {
          id: newUser.data.userId,
          username: keycloak.tokenParsed?.preferred_username || 'Unknown',
          email: keycloak.tokenParsed?.email || ''
        };
      }
      return {
        id: userResponse.data[0].id,
        username: userResponse.data[0].username,
        email: userResponse.data[0].email
      };
    } catch (err) {
      console.error("Error getting current user:", err);
      return null;
    }
  };

  useEffect(() => {
    const fetchUserAndSharedMedia = async () => {
      if (!keycloak?.authenticated) {
        setLoading(false);
        return;
      }
      try {
        const userData = await getCurrentUser();
        setCurrentUserId(userData?.id);
        setCurrentUser(userData);
        if (!userData?.id) {
          console.error("Could not get user ID");
          setLoading(false);
          return;
        }
        const sharedMediaResponse = await API.get(`/media-shared/${userData.id}`);
        setSharedMedia(sharedMediaResponse.data);
      } catch (err) {
        console.error("Error fetching shared media", err);
        setError("Failed to load shared media");
      } finally {
        setLoading(false);
      }
    };
    fetchUserAndSharedMedia();
  }, [keycloak?.authenticated]);

  const refreshSharedMedia = async () => {
    if (!currentUserId) return;
    try {
      const sharedMediaResponse = await API.get(`/media-shared/${currentUserId}`);
      setSharedMedia(sharedMediaResponse.data);
    } catch (err) {
      console.error("Error refreshing shared media", err);
    }
  };

  const handleRemoveShare = (shareId) => {
    setSharedMedia(prev => prev.filter(item => item.share_id !== shareId));
    if (selected && selected.share_id === shareId) {
      setSelected(null);
    }
  };

  const handleMediaClick = (media) => {
    // Add share_id to the media object for reference
    const mediaWithShareId = { ...media, share_id: media.share_id };
    setSelected(mediaWithShareId);
  };

  const filteredAndSortedMedia = sharedMedia
    .filter(item => {
      if (filterType === "all") return true;
      if (filterType === "images") return item.type === "image";
      if (filterType === "videos") return item.type === "video";
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "newest") return new Date(b.shared_at) - new Date(a.shared_at);
      if (sortBy === "oldest") return new Date(a.shared_at) - new Date(b.shared_at);
      if (sortBy === "title") return a.title.localeCompare(b.title);
      if (sortBy === "sharer") return a.shared_by_username.localeCompare(b.shared_by_username);
      return 0;
    });

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-white/20 border-t-white rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white/70 text-lg">Loading shared media...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-red-500/30">
            <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">Error Loading Shared Media</h3>
          <p className="text-white/70 mb-4">{error}</p>
          <button
            onClick={refreshSharedMedia}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl text-white font-semibold transition"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
      {/* Header */}
      <div className="container mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Shared Media</h1>
            <p className="text-white/70 text-lg">
              Media shared with you by other users in your organization
            </p>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={refreshSharedMedia}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-xl text-white font-semibold border border-white/20 hover:border-white/30 transition"
            >
              🔄 Refresh
            </button>
          </div>
        </div>

        {/* Filters and Sorting */}
        <div className="flex flex-wrap items-center gap-4 mb-8">
          <div className="flex items-center gap-2">
            <label className="text-white/80 text-sm font-semibold">Type:</label>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-white/30"
            >
              <option value="all">All Types</option>
              <option value="images">Images</option>
              <option value="videos">Videos</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <label className="text-white/80 text-sm font-semibold">Sort by:</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-white/30"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="title">Title A-Z</option>
              <option value="sharer">Sharer A-Z</option>
            </select>
          </div>
        </div>

        {/* Media Grid */}
        {filteredAndSortedMedia.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6 border border-white/10">
              <svg className="w-12 h-12 text-white/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">No Shared Media Yet</h3>
            <p className="text-white/70 text-lg">
              Media shared with you will appear here. Ask your organization members to share media with you.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredAndSortedMedia.map((item) => (
              <SharedMediaCard
                key={item.id}
                item={item}
                onClick={() => handleMediaClick(item)}
                onRemoveShare={handleRemoveShare}
                currentUserId={currentUserId}
              />
            ))}
          </div>
        )}
      </div>

      {/* Media Detail Modal */}
      {selected && (
        <MediaDetail
          item={selected}
          onClose={() => setSelected(null)}
          currentUser={currentUser}
          isShared={true}
          permissionLevel={selected.permission_level}
          sharedBy={selected.shared_by_username}
          sharedAt={selected.shared_at}
          message={selected.message}
        />
      )}
    </div>
  );
}
