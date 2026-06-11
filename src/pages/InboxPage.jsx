// src/pages/InboxPage.jsx
// Halaman Inbox — menampilkan notifikasi aktivitas follow dari AppContext

import { useApp } from "../context/AppContext";

function InboxPage() {
  const { notifications } = useApp();

  return (
    <div
      style={{
        background: "#000",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: 12,
        paddingBottom: 80,
        paddingTop: 60,
      }}
    >
      <div style={{ fontSize: 60 }}>💬</div>
      <div
        style={{
          color: "#fff",
          fontFamily: "'Syne',sans-serif",
          fontWeight: 700,
          fontSize: 18,
          marginBottom: 8,
        }}
      >
        Inbox
      </div>

      {notifications.length === 0 ? (
        <div
          style={{
            color: "rgba(255,255,255,0.4)",
            fontSize: 14,
            fontFamily: "'DM Sans',sans-serif",
          }}
        >
          Belum ada notifikasi
        </div>
      ) : (
        notifications.map((notif, i) => (
          <div
            key={i}
            style={{
              background: "#111",
              borderRadius: 10,
              padding: "10px 16px",
              color: "rgba(255,255,255,0.8)",
              fontSize: 13,
              maxWidth: 320,
              width: "90%",
              fontFamily: "'DM Sans',sans-serif",
              borderLeft: "3px solid #fe2c55",
            }}
          >
            🔔 {notif}
          </div>
        ))
      )}
    </div>
  );
}

export default InboxPage;
