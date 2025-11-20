import { useState, useEffect, useRef } from "react";
import { socket } from "../lib/socket";
import API from "../lib/api";

export default function MediaDetail({ 
  item, 
  onClose, 
  currentUser, 
  isShared = false, 
  permissionLevel = 'viewer',
  sharedBy = null,
  sharedAt = null,
  message = null
}) {
  const src = `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}${item.file_path}`;
  const mediaRef = useRef(null);
  const videoRef = useRef(null);
  
  // States
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(item.likes || 0);
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);
  const [annotations, setAnnotations] = useState([]);
  const [isConnected, setIsConnected] = useState(false);
  const [activeTab, setActiveTab] = useState("comments");
  const [annotationMode, setAnnotationMode] = useState("point");
  const [isAnnotating, setIsAnnotating] = useState(false);
  const [selectedAnnotation, setSelectedAnnotation] = useState(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [videoDuration, setVideoDuration] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // Check if user has permission to annotate/comment
  const canAnnotate = !isShared || (permissionLevel !== 'viewer');
  const canComment = !isShared || (permissionLevel !== 'viewer');

  // Socket connection and room joining
  useEffect(() => {
    socket.connect();
    setIsConnected(true);
    socket.emit('join-media', item.id);

    socket.on('new-comment', (newComment) => {
      setComments(prev => [...prev, newComment]);
    });

    socket.on('new-annotation', (newAnnotation) => {
      setAnnotations(prev => [...prev, newAnnotation]);
    });

    return () => {
      socket.off('new-comment');
      socket.off('new-annotation');
      socket.disconnect();
      setIsConnected(false);
    };
  }, [item.id]);

  // Fetch existing comments and annotations
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [commentsRes, annotationsRes] = await Promise.all([
          API.get(`/comments?media_id=${item.id}`),
          API.get(`/annotations?media_id=${item.id}`)
        ]);
        setComments(commentsRes.data);
        setAnnotations(annotationsRes.data);
      } catch (err) {
        console.error('Error fetching data:', err);
      }
    };
    fetchData();
  }, [item.id]);

  // Video time tracking
  useEffect(() => {
    const video = videoRef.current;
    if (!video || item.type !== 'video') return;

    const handleTimeUpdate = () => setCurrentTime(video.currentTime);
    const handleDurationChange = () => setVideoDuration(video.duration);
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('durationchange', handleDurationChange);
    video.addEventListener('play', handlePlay);
    video.addEventListener('pause', handlePause);

    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('durationchange', handleDurationChange);
      video.removeEventListener('play', handlePlay);
      video.removeEventListener('pause', handlePause);
    };
  }, [item.type]);

  const toggleLike = () => {
    setLiked(!liked);
    setLikes(prev => prev + (liked ? -1 : 1));
  };

  const addComment = async () => {
    if (!comment.trim() || !canComment) return;

    const newComment = {
      media_id: item.id,
      user_id: currentUser?.id || 'anonymous',
      username: currentUser?.username || 'Anonymous',
      text: comment.trim()
    };

    const optimisticComment = { ...newComment, createdAt: new Date() };
    setComments(prev => [...prev, optimisticComment]);
    setComment("");

    try {
      const response = await API.post('/comments', newComment);
      socket.emit('new-comment', { mediaId: item.id, comment: response.data });
    } catch (err) {
      console.error('Error posting comment:', err);
      setComments(prev => prev.slice(0, -1));
    }
  };

  // Enhanced annotation handler for both image and video
  const handleMediaClick = async (e) => {
    if (!isAnnotating || !canAnnotate) return;

    let annotationData = {
      media_id: item.id,
      user_id: currentUser?.id || 'anonymous',
      username: currentUser?.username || 'Anonymous',
      type: annotationMode,
    };

    if (item.type === 'image') {
      const rect = e.target.getBoundingClientRect();
      const x = parseFloat(((e.clientX - rect.left) / rect.width * 100).toFixed(2));
      const y = parseFloat(((e.clientY - rect.top) / rect.height * 100).toFixed(2));
      annotationData.coordinates = { x, y };
    } else if (item.type === 'video') {
      annotationData.timestamp = currentTime;
      annotationData.coordinates = { x: 0, y: 0 }; // Required by schema
    }

    if (annotationMode === 'text') {
      const text = prompt(`Enter annotation text${item.type === 'video' ? ` (at ${formatTime(currentTime)})` : ''}:`);
      if (!text) return;
      annotationData.text = text;
    }

    const tempAnnotation = {
      ...annotationData,
      _id: Date.now().toString(),
      createdAt: new Date()
    };
    setAnnotations(prev => [...prev, tempAnnotation]);

    try {
      const response = await API.post('/annotations', annotationData);
      socket.emit('new-annotation', { mediaId: item.id, annotation: response.data });
      setIsAnnotating(false);
    } catch (err) {
      console.error('Error creating annotation:', err);
      setAnnotations(prev => prev.filter(ann => ann._id !== tempAnnotation._id));
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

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

  const seekToAnnotation = (timestamp) => {
    if (videoRef.current && timestamp !== undefined) {
      videoRef.current.currentTime = timestamp;
    }
  };

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-xl flex z-50">
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        
        {/* Royal Header */}
        <div className="flex items-center justify-between p-6 bg-white/[0.02] backdrop-blur-3xl border-b border-white/10 shadow-2xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-white/20 to-white/5 rounded-xl flex items-center justify-center text-white font-bold border border-white/10 shadow-2xl">
              {(item.username || 'U')[0].toUpperCase()}
            </div>
            <div>
              <h2 className="text-white font-bold text-lg tracking-wide">{item.title}</h2>
              <p className="text-white/60 text-sm">
                by {item.username || 'Unknown'} • {formatTimeAgo(item.created_at)} ago
                {isShared && (
                  <span>
                    <br />
                    <span className="text-green-400">
                      📤 Shared by {sharedBy} • {formatTimeAgo(sharedAt)} ago
                    </span>
                    {message && (
                      <span>
                      <br />
                      <span className="text-blue-400 italic">"{message}"</span>
                      </span>
                    )}
                  </span>
                )}
              </p>
            </div>
          </div>

          {/* Permission Warning for Viewers */}
          {isShared && permissionLevel === 'viewer' && (
            <div className="bg-yellow-500/20 border border-yellow-500/30 rounded-lg px-4 py-2">
              <div className="flex items-center gap-2 text-yellow-400 text-sm">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
                <span className="font-semibold">Viewer Mode</span>
                <span>• Can only view and play media</span>
              </div>
            </div>
          )}

          <button
            onClick={onClose}
            className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-xl flex items-center justify-center text-white hover:text-white/80 transition border border-white/20 hover:border-white/30"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Premium Media Display */}
        <div className="flex-1 flex items-center justify-center p-8 bg-gradient-to-br from-black via-gray-900 to-black">
          <div className="relative max-w-full max-h-full">
            {item.type === 'image' ? (
              <div className="relative">
              <img
                ref={mediaRef}
                src={src}
                alt={item.title}
                  className={`max-w-full max-h-[70vh] object-contain rounded-2xl shadow-2xl border border-white/10 ${
                    isAnnotating ? 'cursor-crosshair' : 'cursor-default'
                  }`}
                  onClick={handleMediaClick}
                />
                
                {/* Royal Image Annotations */}
                {annotations
                  .filter(ann => !ann.timestamp)
                  .map((annotation, index) => (
                  <div
                    key={annotation._id || index}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                    style={{
                      left: `${annotation.coordinates.x}%`,
                      top: `${annotation.coordinates.y}%`,
                    }}
                    onClick={() => setSelectedAnnotation(annotation)}
                  >
                    <div className="w-4 h-4 bg-white border-2 border-black rounded-full shadow-2xl animate-pulse group-hover:scale-150 transition-transform"></div>
                    {annotation.text && (
                      <div className="absolute top-6 left-1/2 transform -translate-x-1/2 bg-black/90 backdrop-blur-xl text-white px-4 py-2 rounded-xl text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity border border-white/20 shadow-2xl">
                        {annotation.text}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <video
                ref={videoRef}
                src={src}
                controls
                className={`max-w-full max-h-[70vh] object-contain rounded-2xl shadow-2xl border border-white/10 ${
                  isAnnotating ? 'cursor-crosshair' : ''
                }`}
                onClick={handleMediaClick}
              />
            )}

            {/* Fixed Annotation Tools - Repositioned to top-right, smaller size */}
            {canAnnotate && (
              <div className="absolute top-4 right-4 flex flex-col gap-2">
                <button
                  onClick={() => setIsAnnotating(!isAnnotating)}
                  className={`px-3 py-2 rounded-lg text-xs font-bold tracking-wider transition-all backdrop-blur-3xl shadow-xl ${
                    isAnnotating 
                      ? 'bg-white/20 text-black border border-white/30' 
                      : 'bg-white/5 text-black hover:bg-white/10 border border-white/10 hover:border-white/20'
                  }`}
                >
                  {isAnnotating ? 'CANCEL' : 'ANNOTATE'}
                </button>
                
                {isAnnotating && (
                  <div className="flex flex-col gap-1 bg-black/40 backdrop-blur-3xl rounded-lg p-2 border border-white/10 shadow-2xl">
                    {['point', 'text'].map((mode) => (
                      <button
                        key={mode}
                        onClick={() => setAnnotationMode(mode)}
                        className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all tracking-wider ${
                          annotationMode === mode 
                            ? 'bg-white text-black shadow-lg' 
                            : 'text-white/70 hover:text-white hover:bg-white/10'
                        }`}
                      >
                        {mode === 'point' ? '📍' : '💬'}
                      </button>
                    ))}
              </div>
            )}
              </div>
            )}
          </div>
        </div>

        {/* Elegant Bottom Info */}
        <div className="p-6 bg-white/[0.02] backdrop-blur-3xl border-t border-white/10 shadow-2xl">
          <div className="flex items-center gap-6">
            <button
              onClick={toggleLike}
              className={`flex items-center gap-3 px-6 py-3 rounded-xl transition-all font-bold tracking-wider shadow-2xl ${
                liked 
                  ? 'bg-white/20 text-white border border-white/30' 
                  : 'text-white/70 hover:text-white hover:bg-white/5 border border-white/10 hover:border-white/20'
              }`}
            >
              <span className="text-lg">{liked ? <i
                  className="fa-solid fa-thumbs-up"
                  style={{ color: "#d23737", fontSize: "24px" }}
                ></i>
                : <i
                className="fa-solid fa-thumbs-up"
                style={{ color: "#ffffff", fontSize: "24px" }}
                ></i>
              }</span>
              <span>{likes}</span>
            </button>
            <span className="text-white/60 font-semibold tracking-wider">💬 {comments.length}</span>
            <span className="text-white/60 font-semibold tracking-wider">📍 {annotations.length}</span>
            {item.type === 'video' && videoDuration > 0 && (
              <span className="text-white/60 font-semibold tracking-wider">⏱️ {formatTime(videoDuration)}</span>
            )}
          </div>
        </div>
      </div>

      {/* Royal Sidebar */}
      <div className="w-96 bg-white/[0.02] backdrop-blur-3xl border-l border-white/10 flex flex-col shadow-2xl">
        
        {/* Sophisticated Tab Navigation */}
          <div className="flex border-b border-white/10">
            <button
            onClick={() => setActiveTab('comments')}
            className={`flex-1 py-5 px-4 font-bold text-sm transition-all relative tracking-wider ${
              activeTab === 'comments'
                ? 'text-white bg-white/[0.05]'
                : 'text-white/60 hover:text-white hover:bg-white/[0.02]'
            }`}
          >
            COMMENTS ({comments.length})
            {activeTab === 'comments' && (
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-white shadow-lg"></div>
            )}
            </button>
            <button
            onClick={() => setActiveTab('annotations')}
            className={`flex-1 py-5 px-4 font-bold text-sm transition-all relative tracking-wider ${
              activeTab === 'annotations'
                ? 'text-white bg-white/[0.05]'
                : 'text-white/60 hover:text-white hover:bg-white/[0.02]'
            }`}
          >
            ANNOTATIONS ({annotations.length})
            {activeTab === 'annotations' && (
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-white shadow-lg"></div>
            )}
            </button>
          </div>

        {/* Royal Content */}
        <div className="flex-1 overflow-hidden flex flex-col">
          
          {/* Comments Tab */}
          {activeTab === 'comments' && (
            <>
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {comments.length === 0 ? (
                  <div className="text-center py-16 text-white/60">
                    <div className="text-4xl mb-4">💬</div>
                    <p className="text-sm font-semibold tracking-wider">NO COMMENTS YET</p>
                  </div>
                ) : (
                  comments.map((commentItem, index) => (
                    <div key={commentItem._id || index} className="bg-white/[0.02] backdrop-blur-3xl rounded-2xl p-5 border border-white/10 shadow-xl">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-white text-sm font-bold border border-white/10 shadow-lg">
                          {(commentItem.username || 'A')[0].toUpperCase()}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <span className="font-bold text-white text-sm tracking-wide">{commentItem.username}</span>
                            <span className="text-xs text-white/50 font-semibold">{formatTimeAgo(commentItem.createdAt)}</span>
                          </div>
                          <p className="text-white/90 text-sm leading-relaxed">{commentItem.text}</p>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Premium Comment Input */}
                {canComment && (
                <div className="p-4 border-t border-white/10">
                  <div className="flex gap-3">
                    <input
                      type="text"
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Add your comment..."
                      className="flex-1 px-4 py-3 bg-white/[0.03] backdrop-blur-3xl border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-transparent transition-all shadow-xl"
                      onKeyPress={(e) => e.key === 'Enter' && addComment()}
                    />
                    <button
                      onClick={addComment}
                      disabled={!comment.trim()}
                      className="px-6 py-3 bg-white text-black rounded-xl hover:bg-white/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-bold tracking-wider shadow-2xl"
                    >
                      SEND
                    </button>
                  </div>
                  </div>
                )}

                {/* Permission Warning for Viewers */}
                {!canComment && (
                <div className="p-4 border-t border-white/10">
                  <div className="bg-yellow-500/20 border border-yellow-500/30 rounded-lg px-4 py-3">
                    <div className="flex items-center gap-2 text-yellow-400 text-sm">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                      </svg>
                      <span className="font-semibold">Commenting Restricted</span>
                      <span>• Viewers cannot add comments to shared media</span>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}

          {/* Annotations Tab */}
          {activeTab === 'annotations' && (
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {annotations.length === 0 ? (
                <div className="text-center py-16 text-white/60">
                  <div className="text-4xl mb-4">📍</div>
                  <p className="text-sm font-semibold tracking-wider">NO ANNOTATIONS YET</p>
                  <p className="text-xs mt-2">Click "ANNOTATE" to add markers</p>
                      </div>
              ) : (
                annotations.map((annotation, index) => (
                  <div 
                    key={annotation._id || index} 
                    className={`bg-white/[0.02] backdrop-blur-3xl rounded-2xl p-5 border border-white/10 transition-all hover:bg-white/[0.05] cursor-pointer shadow-xl ${
                      selectedAnnotation?._id === annotation._id ? 'ring-2 ring-white/50' : ''
                    }`}
                    onClick={() => {
                      setSelectedAnnotation(annotation);
                      if (annotation.timestamp !== undefined) {
                        seekToAnnotation(annotation.timestamp);
                      }
                    }}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-white text-sm border border-white/10 shadow-lg">
                        📍
                    </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <span className="font-bold text-white text-sm tracking-wide">{annotation.username}</span>
                          <span className="text-xs text-white/50 font-semibold">{formatTimeAgo(annotation.createdAt)}</span>
                          <span className="text-xs bg-white/10 text-white px-3 py-1 rounded-full border border-white/20 font-bold tracking-wider">
                            {annotation.type.toUpperCase()}
                          </span>
              </div>
                        
                        {annotation.timestamp !== undefined ? (
                          <div className="flex items-center gap-3 mb-3">
                            <span className="text-xs text-white/70 font-semibold">⏱️ {formatTime(annotation.timestamp)}</span>
                    <button
                              onClick={() => seekToAnnotation(annotation.timestamp)}
                              className="text-xs text-white hover:text-white/80 transition-colors font-bold tracking-wider"
                            >
                              JUMP TO
                    </button>
                  </div>
                        ) : (
                          <p className="text-xs text-white/70 mb-3 font-semibold">
                            📍 {annotation.coordinates.x.toFixed(1)}%, {annotation.coordinates.y.toFixed(1)}%
                          </p>
                        )}
                        
                        {annotation.text && (
                          <p className="text-white/90 text-sm leading-relaxed">{annotation.text}</p>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
              </div>
            )}
        </div>
      </div>
    </div>
  );
}
