// src/components/VideoCard.jsx
// Kartu konten full-screen: animasi latar, like, komentar, follow, save, share

import { useState, useRef } from "react";
import { useApp } from "../context/AppContext";
import { VIDEO_COLORS, EMOJIS } from "../data/constants";

function VideoCard({ post, isActive, isMuted, onMuteToggle }) {
  const { followedUsers, toggleFollow } = useApp();

  // useState — state interaktif per kartu
  const [liked, setLiked]               = useState(false);
  const [likeCount, setLikeCount]       = useState(post.likes);
  const [saved, setSaved]               = useState(false);
  const [showHeart, setShowHeart]       = useState(false);
  const [isPlaying, setIsPlaying]       = useState(true);
  const [comment, setComment]           = useState("");
  const [comments, setComments]         = useState(post.comments || []);
  const [showComments, setShowComments] = useState(false);

  // useRef — timer untuk bedain single tap vs double tap
  const tapTimer = useRef(null);

  const colors   = VIDEO_COLORS[post.id % VIDEO_COLORS.length];
  const followed = followedUsers[post.user.id];

  // Double tap = like + animasi hati
  const handleDoubleTap = () => {
    if (!liked) {
      setLiked(true);
      setLikeCount((c) => c + 1);
    }
    setShowHeart(true);
    setTimeout(() => setShowHeart(false), 900);
  };

  // Single tap = pause/play | double tap = like
  const handleTap = () => {
    if (tapTimer.current) {
      clearTimeout(tapTimer.current);
      tapTimer.current = null;
      handleDoubleTap();
    } else {
      tapTimer.current = setTimeout(() => {
        tapTimer.current = null;
        setIsPlaying((p) => !p);
      }, 250);
    }
  };

  const handleLike = (e) => {
    e.stopPropagation();
    setLiked((l) => !l);
    setLikeCount((c) => (liked ? c - 1 : c + 1));
  };

  const addComment = () => {
    if (!comment.trim()) return;
    setComments((c) => [
      { text: comment, user: "Kamu", time: "baru saja" },
      ...c,
    ]);
    setComment("");
  };

  const formatCount = (n) =>
    n >= 1000 ? (n / 1000).toFixed(1) + "K" : n;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        position: "relative",
        background: `linear-gradient(135deg, ${colors[0]}, ${colors[1]}, ${colors[2]})`,
        overflow: "hidden",
        flexShrink: 0,
      }}
    >
      {/* Animated radial background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse at 30% 40%, ${colors[1]}88, transparent 60%),
                       radial-gradient(ellipse at 70% 70%, ${colors[2]}66, transparent 50%)`,
          animation:
            isActive && isPlaying ? "pulse 3s ease-in-out infinite" : "none",
        }}
      />

      {/* Emoji dekoratif tengah */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -60%)",
          fontSize: 120,
          lineHeight: 1,
          userSelect: "none",
          filter: "drop-shadow(0 0 60px rgba(255,255,255,0.15))",
          animation:
            isActive && isPlaying ? "float 4s ease-in-out infinite" : "none",
          opacity: 0.35,
        }}
      >
        {EMOJIS[post.id % EMOJIS.length]}
      </div>

      {/* Indikator pause */}
      {!isPlaying && (
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-50%)",
            fontSize: 60,
            opacity: 0.8,
            zIndex: 3,
            pointerEvents: "none",
          }}
        >
          ⏸
        </div>
      )}

      {/* Animasi hati saat double tap */}
      {showHeart && (
        <div
          style={{
            position: "absolute",
            top: "40%",
            left: "50%",
            transform: "translateX(-50%)",
            fontSize: 100,
            animation: "heartPop 0.9s ease-out forwards",
            pointerEvents: "none",
            zIndex: 10,
          }}
        >
          ❤️
        </div>
      )}

      {/* Area tap (di bawah semua UI) */}
      <div
        onClick={handleTap}
        style={{ position: "absolute", inset: 0, zIndex: 2 }}
      />

      {/* ── Info bawah / panel komentar ── */}
      <div
        style={{
          position: "absolute",
          ...(showComments
            ? { top: 52, bottom: 60, overflowY: "auto" }
            : { bottom: 70 }),
          left: 0,
          right: 80,
          padding: "0 16px 16px",
          background: showComments
            ? "rgba(0,0,0,0.92)"
            : "linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 100%)",
          zIndex: 3,
        }}
      >
        {!showComments ? (
          /* Info post */
          <>
            {/* User info + tombol follow */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 8,
              }}
            >
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  background:
                    "linear-gradient(135deg,#fe2c55,#25f4ee)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 18,
                  border: "2px solid #fff",
                  flexShrink: 0,
                }}
              >
                {post.user.name[0]}
              </div>
              <div>
                <div
                  style={{
                    color: "#fff",
                    fontWeight: 700,
                    fontSize: 14,
                    fontFamily: "'Syne',sans-serif",
                  }}
                >
                  @{post.user.username}
                </div>
                <div style={{ color: "rgba(255,255,255,0.65)", fontSize: 12 }}>
                  {post.user.name}
                </div>
              </div>

              {/* Tombol Follow */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFollow(post.user.id);
                }}
                style={{
                  marginLeft: 8,
                  background: followed
                    ? "rgba(255,255,255,0.15)"
                    : "none",
                  border: followed
                    ? "1.5px solid rgba(255,255,255,0.4)"
                    : "1.5px solid #fff",
                  color: followed ? "rgba(255,255,255,0.7)" : "#fff",
                  borderRadius: 4,
                  padding: "3px 14px",
                  fontSize: followed ? 12 : 13,
                  fontWeight: 700,
                  cursor: "pointer",
                  fontFamily: "'Syne',sans-serif",
                }}
              >
                {followed ? "Following" : "Follow"}
              </button>
            </div>

            {/* Caption */}
            <p
              style={{
                color: "#fff",
                fontSize: 13,
                margin: "0 0 10px",
                lineHeight: 1.5,
                fontFamily: "'DM Sans',sans-serif",
                textShadow: "0 1px 4px rgba(0,0,0,0.8)",
              }}
            >
              {post.caption}
            </p>

            {/* Nama lagu */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                color: "rgba(255,255,255,0.85)",
                fontSize: 12,
              }}
            >
              <span
                style={{
                  animation: isPlaying
                    ? "spin 3s linear infinite"
                    : "none",
                  display: "inline-block",
                  fontSize: 14,
                }}
              >
                🎵
              </span>
              <span style={{ fontFamily: "'DM Sans',sans-serif" }}>
                {post.song}
              </span>
            </div>
          </>
        ) : (
          /* Panel komentar */
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 16,
                paddingTop: 16,
              }}
            >
              <span
                style={{
                  color: "#fff",
                  fontWeight: 700,
                  fontFamily: "'Syne',sans-serif",
                  fontSize: 15,
                }}
              >
                {comments.length} komentar
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowComments(false);
                }}
                style={{
                  background: "none",
                  border: "none",
                  color: "rgba(255,255,255,0.6)",
                  fontSize: 22,
                  cursor: "pointer",
                }}
              >
                ✕
              </button>
            </div>

            {/* Daftar komentar */}
            {comments.map((c, i) => (
              <div
                key={i}
                style={{ display: "flex", gap: 10, marginBottom: 14 }}
              >
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    background: "#333",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 14,
                    flexShrink: 0,
                  }}
                >
                  {c.user[0]}
                </div>
                <div>
                  <span
                    style={{
                      color: "#fff",
                      fontWeight: 600,
                      fontSize: 13,
                      fontFamily: "'Syne',sans-serif",
                    }}
                  >
                    @{c.user}{" "}
                  </span>
                  <span
                    style={{ color: "rgba(255,255,255,0.85)", fontSize: 13 }}
                  >
                    {c.text}
                  </span>
                  <div
                    style={{
                      color: "rgba(255,255,255,0.4)",
                      fontSize: 11,
                      marginTop: 2,
                    }}
                  >
                    {c.time}
                  </div>
                </div>
              </div>
            ))}

            {/* Input komentar baru */}
            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                display: "flex",
                gap: 8,
                padding: "12px 0",
                borderTop: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <input
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addComment()}
                placeholder="Tambah komentar..."
                style={{
                  flex: 1,
                  background: "rgba(255,255,255,0.1)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  borderRadius: 20,
                  padding: "8px 14px",
                  color: "#fff",
                  fontSize: 13,
                  outline: "none",
                  fontFamily: "'DM Sans',sans-serif",
                }}
              />
              <button
                onClick={addComment}
                style={{
                  background: "#fe2c55",
                  border: "none",
                  borderRadius: 20,
                  padding: "8px 14px",
                  color: "#fff",
                  fontSize: 13,
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                Post
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ── Action bar kanan ── */}
      <div
        style={{
          position: "absolute",
          right: 12,
          bottom: 80,
          zIndex: 4,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
        }}
      >
        {/* Avatar + tombol follow mini */}
        <div style={{ position: "relative" }}>
          <div
            style={{
              width: 46,
              height: 46,
              borderRadius: "50%",
              background: "linear-gradient(135deg,#fe2c55,#25f4ee)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 20,
              border: "2px solid #fff",
            }}
          >
            {post.user.name[0]}
          </div>
          <div
            style={{
              position: "absolute",
              bottom: -8,
              left: "50%",
              transform: "translateX(-50%)",
              background: "#fe2c55",
              borderRadius: "50%",
              width: 18,
              height: 18,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 12,
              color: "#fff",
              fontWeight: 900,
              border: "2px solid #000",
            }}
          >
            +
          </div>
        </div>

        {/* Like */}
        <div
          style={{ textAlign: "center", cursor: "pointer" }}
          onClick={handleLike}
        >
          <div
            style={{
              fontSize: 32,
              transition: "transform 0.15s",
              transform: liked ? "scale(1.2)" : "scale(1)",
              filter: liked ? "none" : "grayscale(1)",
            }}
          >
            {liked ? "❤️" : "🤍"}
          </div>
          <div
            style={{
              color: "#fff",
              fontSize: 12,
              fontWeight: 700,
              fontFamily: "'Syne',sans-serif",
              marginTop: 2,
            }}
          >
            {formatCount(likeCount)}
          </div>
        </div>

        {/* Komentar */}
        <div
          style={{ textAlign: "center", cursor: "pointer" }}
          onClick={(e) => {
            e.stopPropagation();
            setShowComments((s) => !s);
          }}
        >
          <div style={{ fontSize: 30 }}>💬</div>
          <div
            style={{
              color: "#fff",
              fontSize: 12,
              fontWeight: 700,
              fontFamily: "'Syne',sans-serif",
              marginTop: 2,
            }}
          >
            {comments.length}
          </div>
        </div>

        {/* Simpan */}
        <div
          style={{ textAlign: "center", cursor: "pointer" }}
          onClick={(e) => {
            e.stopPropagation();
            setSaved((s) => !s);
          }}
        >
          <div
            style={{ fontSize: 30, filter: saved ? "none" : "grayscale(1)" }}
          >
            🔖
          </div>
          <div
            style={{
              color: "#fff",
              fontSize: 12,
              fontWeight: 700,
              fontFamily: "'Syne',sans-serif",
              marginTop: 2,
            }}
          >
            {saved ? formatCount(post.saves + 1) : formatCount(post.saves)}
          </div>
        </div>

        {/* Share */}
        <div style={{ textAlign: "center", cursor: "pointer" }}>
          <div style={{ fontSize: 30 }}>↗️</div>
          <div
            style={{
              color: "#fff",
              fontSize: 12,
              fontWeight: 700,
              fontFamily: "'Syne',sans-serif",
              marginTop: 2,
            }}
          >
            Share
          </div>
        </div>

        {/* Mute */}
        <div style={{ cursor: "pointer" }} onClick={(e) => { e.stopPropagation(); onMuteToggle(); }}>
          <div style={{ fontSize: 24 }}>{isMuted ? "🔇" : "🔊"}</div>
        </div>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes float {
          0%,100% { transform: translate(-50%,-60%) scale(1); }
          50%      { transform: translate(-50%,-62%) scale(1.05); }
        }
        @keyframes pulse {
          0%,100% { opacity: 1; }
          50%      { opacity: 0.7; }
        }
        @keyframes heartPop {
          0%   { opacity:1; transform:translateX(-50%) scale(0.5); }
          50%  { opacity:1; transform:translateX(-50%) scale(1.3); }
          100% { opacity:0; transform:translateX(-50%) scale(1.1); }
        }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}

export default VideoCard;
