// src/components/BottomNav.jsx
// Navigasi bawah bergaya mobile TikTok: Home, Search, Post, Inbox, Profile

function BottomNav({ page, setPage }) {
  const items = [
    { icon: "🏠", label: "Home",    key: "home" },
    { icon: "🔍", label: "Search",  key: "search" },
    { icon: "＋", label: "Post",    key: "post", special: true },
    { icon: "💬", label: "Inbox",   key: "inbox" },
    { icon: "👤", label: "Profile", key: "profile" },
  ];

  return (
    <nav
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 200,
        display: "flex",
        background: "rgba(0,0,0,0.92)",
        backdropFilter: "blur(20px)",
        borderTop: "1px solid rgba(255,255,255,0.08)",
        height: 60,
        alignItems: "center",
      }}
    >
      {items.map((item) => (
        <button
          key={item.key}
          onClick={() => setPage(item.key)}
          style={{
            flex: 1,
            background: "none",
            border: "none",
            cursor: "pointer",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 2,
            padding: "6px 0",
          }}
        >
          {/* Tombol upload (special — gradient) */}
          {item.special ? (
            <div
              style={{
                background: "linear-gradient(135deg, #fe2c55, #25f4ee)",
                borderRadius: 10,
                padding: "6px 14px",
                fontSize: 18,
                fontWeight: 900,
                color: "#fff",
                lineHeight: 1,
                boxShadow: "0 0 16px rgba(254,44,85,0.5)",
              }}
            >
              ＋
            </div>
          ) : (
            <>
              <span
                style={{
                  fontSize: 22,
                  filter:
                    page === item.key
                      ? "none"
                      : "grayscale(0.5) opacity(0.6)",
                }}
              >
                {item.icon}
              </span>
              <span
                style={{
                  fontSize: 10,
                  color:
                    page === item.key ? "#fff" : "rgba(255,255,255,0.45)",
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: page === item.key ? 700 : 400,
                }}
              >
                {item.label}
              </span>
            </>
          )}
        </button>
      ))}
    </nav>
  );
}

export default BottomNav;
