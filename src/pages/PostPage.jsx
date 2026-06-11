// src/pages/PostPage.jsx
// Halaman Upload Video (placeholder — coming soon)

function PostPage() {
  return (
    <div
      style={{
        background: "#000",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: 16,
        paddingBottom: 80,
      }}
    >
      <div style={{ fontSize: 60 }}>📹</div>
      <div
        style={{
          color: "#fff",
          fontFamily: "'Syne',sans-serif",
          fontWeight: 700,
          fontSize: 18,
        }}
      >
        Upload Video
      </div>

      {/* Area drag & drop (placeholder) */}
      <div
        style={{
          width: 200,
          height: 120,
          border: "2px dashed #333",
          borderRadius: 16,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "rgba(255,255,255,0.3)",
          fontSize: 13,
          cursor: "pointer",
          fontFamily: "'DM Sans',sans-serif",
        }}
      >
        + Pilih video
      </div>

      <div
        style={{
          color: "rgba(255,255,255,0.3)",
          fontSize: 12,
          fontFamily: "'DM Sans',sans-serif",
        }}
      >
        Coming soon 🚀
      </div>
    </div>
  );
}

export default PostPage;
