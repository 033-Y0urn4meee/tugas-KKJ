// src/components/Navbar.jsx
// Komponen header atas: tab "For You" / "Following", logo KlikTok, ikon notifikasi

function Navbar({ activeTab, setActiveTab, notifCount }) {
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 200,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 20px",
        height: 52,
        background:
          "linear-gradient(to bottom, rgba(0,0,0,0.85), transparent)",
      }}
    >
      {/* Tab kiri: Following & For You */}
      <div style={{ display: "flex", gap: 20 }}>
        {["Following", "For You"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              background: "none",
              border: "none",
              color: activeTab === tab ? "#fff" : "rgba(255,255,255,0.5)",
              fontWeight: activeTab === tab ? 700 : 500,
              fontSize: 15,
              cursor: "pointer",
              padding: "4px 0",
              fontFamily: "'Syne', sans-serif",
              borderBottom:
                activeTab === tab
                  ? "2px solid #fff"
                  : "2px solid transparent",
              transition: "all 0.2s",
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Logo tengah */}
      <div
        style={{
          fontFamily: "'Syne', sans-serif",
          fontWeight: 800,
          fontSize: 18,
          color: "#fff",
          letterSpacing: -1,
        }}
      >
        Klik<span style={{ color: "#fe2c55" }}>Tok</span>
      </div>

      {/* Notifikasi kanan */}
      <div style={{ position: "relative" }}>
        <button
          style={{
            background: "none",
            border: "none",
            color: "#fff",
            fontSize: 20,
            cursor: "pointer",
          }}
        >
          🔔
        </button>
        {notifCount > 0 && (
          <span
            style={{
              position: "absolute",
              top: -4,
              right: -4,
              background: "#fe2c55",
              color: "#fff",
              borderRadius: "50%",
              width: 16,
              height: 16,
              fontSize: 10,
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {notifCount}
          </span>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
