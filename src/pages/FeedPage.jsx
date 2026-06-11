// src/pages/FeedPage.jsx
// Halaman feed utama — scroll vertikal snap per konten, swipe & wheel support

import { useState, useEffect, useRef } from "react";
import VideoCard from "../components/VideoCard";

function FeedPage({ posts, activeTab }) {
  // useState — index konten yang sedang ditampilkan
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMuted, setIsMuted]           = useState(false);

  // useRef — referensi container & posisi sentuh awal
  const containerRef = useRef(null);
  const touchStartY  = useRef(null);

  // Filter post berdasarkan tab aktif
  const shown =
    activeTab === "Following"
      ? posts.filter((_, i) => i % 3 === 0)
      : posts;

  // useEffect — reset ke atas saat tab berganti
  useEffect(() => {
    setCurrentIndex(0);
  }, [activeTab]);

  const goNext = () =>
    setCurrentIndex((i) => Math.min(i + 1, shown.length - 1));
  const goPrev = () =>
    setCurrentIndex((i) => Math.max(i - 1, 0));

  // Scroll mouse/trackpad
  const handleWheel = (e) => {
    if (e.deltaY > 30)       goNext();
    else if (e.deltaY < -30) goPrev();
  };

  // Swipe sentuh (mobile)
  const handleTouchStart = (e) => {
    touchStartY.current = e.touches[0].clientY;
  };
  const handleTouchEnd = (e) => {
    if (touchStartY.current === null) return;
    const diff = touchStartY.current - e.changedTouches[0].clientY;
    if (diff > 50)       goNext();
    else if (diff < -50) goPrev();
    touchStartY.current = null;
  };

  return (
    <div
      ref={containerRef}
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      style={{
        position: "fixed",
        inset: 0,
        overflow: "hidden",
        background: "#000",
      }}
    >
      {/* Slide container — bergerak vertikal */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translateY(-${currentIndex * 100}%)`,
          transition: "transform 0.4s cubic-bezier(0.25,0.46,0.45,0.94)",
        }}
      >
        {shown.map((post, i) => (
          <div
            key={post.id}
            style={{ width: "100%", height: "100vh", position: "relative" }}
          >
            <VideoCard
              post={post}
              isActive={i === currentIndex}
              isMuted={isMuted}
              onMuteToggle={() => setIsMuted((m) => !m)}
            />
          </div>
        ))}
      </div>

      {/* Indikator posisi scroll (kanan tengah) */}
      <div
        style={{
          position: "absolute",
          right: 6,
          top: "50%",
          transform: "translateY(-50%)",
          display: "flex",
          flexDirection: "column",
          gap: 4,
          zIndex: 5,
          pointerEvents: "none",
        }}
      >
        {shown.map((_, i) => (
          <div
            key={i}
            style={{
              width: 3,
              height: i === currentIndex ? 20 : 6,
              borderRadius: 3,
              background:
                i === currentIndex ? "#fff" : "rgba(255,255,255,0.25)",
              transition: "all 0.3s",
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default FeedPage;
