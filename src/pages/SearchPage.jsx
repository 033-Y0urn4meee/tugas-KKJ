// src/pages/SearchPage.jsx
// Halaman pencarian user + trending hashtag

import { useState, useEffect, useRef } from "react";
import { useApp } from "../context/AppContext";
import { VIDEO_COLORS, TRENDING_TAGS } from "../data/constants";

function SearchPage({ users }) {
  const { followedUsers, toggleFollow } = useApp();

  // useState — query pencarian
  const [query, setQuery] = useState("");

  // useRef — auto-focus input saat halaman dibuka
  const searchRef = useRef(null);

  // useEffect — fokuskan input saat komponen mount
  useEffect(() => {
    searchRef.current?.focus();
  }, []);

  // Filter user berdasarkan nama atau username
  const filtered = users.filter(
    (u) =>
      !query ||
      u.name.toLowerCase().includes(query.toLowerCase()) ||
      u.username.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      style={{
        padding: "60px 16px 80px",
        background: "#000",
        minHeight: "100vh",
      }}
    >
      {/* Search input */}
      <div style={{ position: "relative", marginBottom: 20 }}>
        <span
          style={{
            position: "absolute",
            left: 14,
            top: "50%",
            transform: "translateY(-50%)",
            fontSize: 16,
          }}
        >
          🔍
        </span>
        <input
          ref={searchRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari akun, lagu, atau hashtag..."
          style={{
            width: "100%",
            padding: "12px 12px 12px 42px",
            borderRadius: 10,
            background: "#1a1a1a",
            border: "1px solid #333",
            color: "#fff",
            fontSize: 14,
            outline: "none",
            boxSizing: "border-box",
            fontFamily: "'DM Sans',sans-serif",
          }}
        />
      </div>

      {/* Trending hashtag — hanya tampil jika tidak ada query */}
      {!query && (
        <>
          <div
            style={{
              color: "#fff",
              fontWeight: 700,
              fontFamily: "'Syne',sans-serif",
              marginBottom: 12,
            }}
          >
            Trending
          </div>
          <div
            style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 28 }}
          >
            {TRENDING_TAGS.map((t) => (
              <span
                key={t}
                onClick={() => setQuery(t.slice(1))}
                style={{
                  background: "#1a1a1a",
                  color: "#fe2c55",
                  padding: "6px 14px",
                  borderRadius: 20,
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: "pointer",
                  border: "1px solid #2a2a2a",
                  fontFamily: "'Syne',sans-serif",
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </>
      )}

      {/* Label hasil */}
      <div
        style={{
          color: "rgba(255,255,255,0.5)",
          fontSize: 13,
          marginBottom: 12,
          fontFamily: "'DM Sans',sans-serif",
        }}
      >
        {query
          ? `${filtered.length} hasil untuk "${query}"`
          : "Semua Pengguna"}
      </div>

      {/* Daftar user */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {filtered.map((user) => (
          <div
            key={user.id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              background: "#111",
              borderRadius: 12,
              padding: "12px 14px",
            }}
          >
            {/* Avatar */}
            <div
              style={{
                width: 50,
                height: 50,
                borderRadius: "50%",
                flexShrink: 0,
                background: `linear-gradient(135deg,
                  ${VIDEO_COLORS[user.id % 10][1]},
                  ${VIDEO_COLORS[user.id % 10][2]})`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 22,
                border: "2px solid #222",
              }}
            >
              {user.name[0]}
            </div>

            {/* Info */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  color: "#fff",
                  fontWeight: 700,
                  fontFamily: "'Syne',sans-serif",
                  fontSize: 14,
                }}
              >
                @{user.username}
              </div>
              <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 12 }}>
                {user.name}
              </div>
              <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 11 }}>
                {user.email}
              </div>
            </div>

            {/* Tombol Follow */}
            <button
              onClick={() => toggleFollow(user.id)}
              style={{
                background: followedUsers[user.id] ? "transparent" : "#fe2c55",
                border: followedUsers[user.id]
                  ? "1.5px solid #555"
                  : "none",
                color: followedUsers[user.id] ? "#888" : "#fff",
                borderRadius: 6,
                padding: "7px 16px",
                fontSize: 13,
                fontWeight: 700,
                cursor: "pointer",
                flexShrink: 0,
                fontFamily: "'Syne',sans-serif",
              }}
            >
              {followedUsers[user.id] ? "Following" : "Follow"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SearchPage;
