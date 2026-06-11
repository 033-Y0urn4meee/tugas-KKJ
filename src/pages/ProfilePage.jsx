// src/pages/ProfilePage.jsx
// Halaman profil: avatar, statistik following/followers/likes, grid video

import { useState } from "react";
import { useApp } from "../context/AppContext";
import { VIDEO_COLORS, EMOJIS } from "../data/constants";

function ProfilePage({ posts }) {
  const { currentUser, followedUsers } = useApp();

  // useState — tab aktif: "videos" atau "liked"
  const [activeTab, setActiveTab] = useState("videos");

  // Hitung jumlah following dari context
  const followingCount = Object.values(followedUsers).filter(Boolean).length;

  const formatCount = (n) =>
    n >= 1000 ? (n / 1000).toFixed(1) + "K" : n;

  return (
    <div style={{ background: "#000", minHeight: "100vh", paddingBottom: 80 }}>

      {/* ── Header Profil ── */}
      <div style={{ padding: "60px 16px 0" }}>

        {/* Avatar + nama */}
        <div style={{ textAlign: "center", marginBottom: 20 }}>
          <div
            style={{
              width: 86,
              height: 86,
              borderRadius: "50%",
              margin: "0 auto 12px",
              background: "linear-gradient(135deg,#fe2c55,#25f4ee)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 40,
              border: "3px solid #222",
            }}
          >
            {currentUser.avatar}
          </div>
          <div
            style={{
              color: "#fff",
              fontWeight: 800,
              fontFamily: "'Syne',sans-serif",
              fontSize: 18,
            }}
          >
            @{currentUser.username}
          </div>
          <div
            style={{
              color: "rgba(255,255,255,0.5)",
              fontSize: 13,
              marginTop: 4,
            }}
          >
            {currentUser.name}
          </div>
        </div>

        {/* Statistik: Following / Followers / Likes */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 32,
            marginBottom: 16,
          }}
        >
          {[
            { label: "Following",  val: followingCount },
            { label: "Followers",  val: "1.2K" },
            { label: "Likes",      val: "8.4K" },
          ].map((s) => (
            <div key={s.label} style={{ textAlign: "center" }}>
              <div
                style={{
                  color: "#fff",
                  fontWeight: 800,
                  fontFamily: "'Syne',sans-serif",
                  fontSize: 18,
                }}
              >
                {s.val}
              </div>
              <div
                style={{
                  color: "rgba(255,255,255,0.45)",
                  fontSize: 12,
                }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* Tombol Edit + opsi */}
        <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
          <button
            style={{
              flex: 1,
              background: "#fe2c55",
              border: "none",
              color: "#fff",
              borderRadius: 8,
              padding: "10px 0",
              fontWeight: 700,
              fontSize: 14,
              cursor: "pointer",
              fontFamily: "'Syne',sans-serif",
            }}
          >
            Edit Profile
          </button>
          <button
            style={{
              width: 44,
              background: "#1a1a1a",
              border: "1px solid #333",
              borderRadius: 8,
              fontSize: 18,
              cursor: "pointer",
              color: "#fff",
            }}
          >
            ⋯
          </button>
        </div>

        {/* Tab: Videos | Liked */}
        <div style={{ display: "flex", borderBottom: "1px solid #1a1a1a" }}>
          {[
            { key: "videos", label: "📹 Videos" },
            { key: "liked",  label: "❤️ Liked" },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              style={{
                flex: 1,
                background: "none",
                border: "none",
                color:
                  activeTab === tab.key
                    ? "#fff"
                    : "rgba(255,255,255,0.4)",
                borderBottom:
                  activeTab === tab.key
                    ? "2px solid #fff"
                    : "2px solid transparent",
                padding: "10px 0",
                fontSize: 13,
                fontWeight: 700,
                cursor: "pointer",
                fontFamily: "'Syne',sans-serif",
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Grid Video 3 kolom ── */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: 2,
          padding: "2px 0",
        }}
      >
        {posts.slice(0, 9).map((p, i) => (
          <div
            key={p.id}
            style={{
              aspectRatio: "9/16",
              position: "relative",
              overflow: "hidden",
              background: `linear-gradient(135deg,
                ${VIDEO_COLORS[i % 10][0]},
                ${VIDEO_COLORS[i % 10][1]})`,
              cursor: "pointer",
            }}
          >
            {/* Emoji thumbnail */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 36,
                opacity: 0.4,
              }}
            >
              {EMOJIS[i % 10]}
            </div>

            {/* Counter like */}
            <div
              style={{
                position: "absolute",
                bottom: 4,
                left: 6,
                color: "#fff",
                fontSize: 11,
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                gap: 3,
                fontFamily: "'Syne',sans-serif",
              }}
            >
              ▶ {formatCount(p.likes)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProfilePage;
