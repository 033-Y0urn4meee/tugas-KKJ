// src/App.jsx
// Komponen utama — fetch API, routing halaman, render kondisional

import { useState, useEffect } from "react";
import { useApp } from "./context/AppContext";
import { CAPTIONS, SONGS } from "./data/constants";

import Navbar      from "./components/Navbar";
import BottomNav   from "./components/BottomNav";
import Footer      from "./components/Footer";
import FeedPage    from "./pages/FeedPage";
import SearchPage  from "./pages/SearchPage";
import ProfilePage from "./pages/ProfilePage";
import InboxPage   from "./pages/InboxPage";
import PostPage    from "./pages/PostPage";

function App() {
  const { notifications } = useApp();

  // useState — data & navigasi
  const [users, setUsers]     = useState([]);
  const [posts, setPosts]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage]       = useState("home");
  const [feedTab, setFeedTab] = useState("For You");

  // useEffect — Fetch API data user dari JSONPlaceholder
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((r) => r.json())
      .then((data) => {
        setUsers(data);

        // Generate posts dari data user yang diambil
        const generated = data.map((u, i) => ({
          id: i,
          user: u,
          caption: CAPTIONS[i % CAPTIONS.length],
          song: SONGS[i % SONGS.length],
          likes: Math.floor(Math.random() * 50000) + 1000,
          saves: Math.floor(Math.random() * 5000) + 100,
          comments: [
            { user: "budi_dev",   text: "keren banget! 🔥",     time: "2 jam lalu" },
            { user: "siti_code",  text: "mantap jiwa 💯",        time: "1 jam lalu" },
            { user: data[(i + 1) % data.length]?.username,
              text: "ini works beneran?", time: "30 menit lalu" },
          ],
        }));

        setPosts(generated);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []); // [] = jalankan sekali saat mount

  // Loading screen
  if (loading) {
    return (
      <div
        style={{
          background: "#000",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 16,
        }}
      >
        <div
          style={{ fontSize: 60, animation: "spin 0.8s linear infinite" }}
        >
          ⟳
        </div>
        <div
          style={{
            color: "#fff",
            fontFamily: "'Syne',sans-serif",
            fontWeight: 700,
            fontSize: 18,
          }}
        >
          Klik<span style={{ color: "#fe2c55" }}>Tok</span>
        </div>
        <div
          style={{
            color: "rgba(255,255,255,0.4)",
            fontSize: 13,
            fontFamily: "'DM Sans',sans-serif",
          }}
        >
          Memuat konten...
        </div>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return (
    <div
      style={{
        background: "#000",
        maxWidth: 480,
        margin: "0 auto",
        position: "relative",
      }}
    >
      {/* Google Fonts */}
      <link
        href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@400;500;600&display=swap"
        rel="stylesheet"
      />

      {/* Render halaman sesuai state page */}
      {page === "home" && (
        <>
          <Navbar
            activeTab={feedTab}
            setActiveTab={setFeedTab}
            notifCount={notifications.length}
          />
          <FeedPage posts={posts} activeTab={feedTab} />
        </>
      )}

      {page === "search" && (
        <div style={{ paddingTop: 52 }}>
          <SearchPage users={users} />
        </div>
      )}

      {page === "profile" && <ProfilePage posts={posts} />}
      {page === "inbox"   && <InboxPage />}
      {page === "post"    && <PostPage />}

      {/* Navigasi bawah selalu tampil */}
      <BottomNav page={page} setPage={setPage} />

      {/* Footer hanya tampil di luar halaman home */}
      {page !== "home" && <Footer />}
    </div>
  );
}

export default App;
