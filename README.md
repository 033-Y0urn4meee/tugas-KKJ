# ๐“ฑ KlikTok โ€” Social Media App
**Penilaian Akhir Semester Ganjil 2025/2026**
**Program Studi Rekayasa Perangkat Lunak & Gim โ€” SMK Letris Indonesia 2**

---

## ๐“– Deskripsi Project

KlikTok adalah aplikasi sosial media berbasis **React JS** yang terinspirasi dari TikTok. Pengguna dapat melihat feed konten full-screen, mencari pengguna, memberikan like, komentar, follow, dan mengakses halaman profil. Data pengguna diambil secara langsung dari API publik JSONPlaceholder.

๐”— **Live Demo:** [https://kliktok.vercel.app](https://kliktok.vercel.app)
๐—๏ธ **Repository:** [https://github.com/username/kliktok](https://github.com/username/kliktok)

---

## ๐€ Cara Menjalankan

```bash
# 1. Clone repository
git clone https://github.com/username/kliktok.git

# 2. Masuk ke folder project
cd kliktok

# 3. Install dependencies
npm install

# 4. Jalankan development server
npm run dev
```

Buka browser di `http://localhost:5173`

---

## ๐ Fetch API

Data pengguna diambil dari endpoint berikut:
```
https://jsonplaceholder.typicode.com/users
```

Pengambilan data menggunakan `fetch()` di dalam `useEffect` saat aplikasi pertama kali dimuat. Data user kemudian digunakan untuk menghasilkan post-post pada feed.

```jsx
useEffect(() => {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then(r => r.json())
    .then(data => {
      setUsers(data);
      // Generate posts dari data user
      const generated = data.map((u, i) => ({
        id: i,
        user: u,
        caption: CAPTIONS[i % CAPTIONS.length],
        song: SONGS[i % SONGS.length],
        likes: Math.floor(Math.random() * 50000) + 1000,
        saves: Math.floor(Math.random() * 5000) + 100,
        comments: [...],
      }));
      setPosts(generated);
      setLoading(false);
    })
    .catch(() => setLoading(false));
}, []); // [] = hanya dijalankan sekali saat mount
```

---

## ๐งฉ Komponen yang Dibuat

| Komponen | File | Fungsi |
|---|---|---|
| `AppProvider` | `context/AppContext.jsx` | Menyediakan global state (follow, notifikasi) ke semua komponen via Context |
| `Navbar` | `components/Navbar.jsx` | Header atas: tab "For You" / "Following", logo, ikon notifikasi |
| `BottomNav` | `components/BottomNav.jsx` | Navigasi bawah bergaya mobile: Home, Search, Post, Inbox, Profile |
| `VideoCard` | `components/VideoCard.jsx` | Kartu konten full-screen: animasi, like, komentar, follow, save, share |
| `FeedPage` | `pages/FeedPage.jsx` | Halaman feed utama dengan scroll vertikal snap per konten |
| `SearchPage` | `pages/SearchPage.jsx` | Halaman pencarian user + trending hashtag |
| `ProfilePage` | `pages/ProfilePage.jsx` | Halaman profil: statistik, grid video, tab liked |
| `Footer` | `components/Footer.jsx` | Footer kredit project |
| `App` | `App.jsx` | Komponen utama: routing halaman, fetch data, render kondisional |
| `Root` | `main.jsx` | Entry point yang membungkus App dengan AppProvider |

---

## โ๏ธ Implementasi React Hook

### 1. `useState`
Menyimpan semua data reaktif yang berubah seiring interaksi pengguna.

```jsx
// Di App.jsx
const [users, setUsers] = useState([]);       // data dari API
const [posts, setPosts] = useState([]);        // post yang digenerate
const [loading, setLoading] = useState(true);  // status loading awal
const [page, setPage] = useState("home");      // halaman aktif
const [feedTab, setFeedTab] = useState("For You"); // tab feed aktif

// Di VideoCard.jsx
const [liked, setLiked] = useState(false);        // status like
const [likeCount, setLikeCount] = useState(post.likes);
const [saved, setSaved] = useState(false);         // status save
const [showHeart, setShowHeart] = useState(false); // animasi hati double-tap
const [isPlaying, setIsPlaying] = useState(true);  // status pause/play
const [comments, setComments] = useState(post.comments); // daftar komentar
const [showComments, setShowComments] = useState(false);  // panel komentar
```

### 2. `useEffect`
Menjalankan side effects: fetch API, auto-focus, dan update state turunan.

```jsx
// Fetch data dari API saat pertama kali app dibuka
useEffect(() => {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then(r => r.json())
    .then(data => { setUsers(data); /* ... */ });
}, []);

// Auto-focus input pencarian saat SearchPage dibuka
useEffect(() => {
  searchRef.current?.focus();
}, []);

// Reset posisi feed ke atas saat tab berganti
useEffect(() => {
  setCurrentIndex(0);
}, [activeTab]);
```

### 3. `useContext`
Berbagi state global (status follow & notifikasi) ke semua komponen tanpa prop drilling.

```jsx
// Membuat Context โ€” AppContext.jsx
const AppContext = createContext();

function AppProvider({ children }) {
  const [followedUsers, setFollowedUsers] = useState({});
  const [notifications, setNotifications] = useState([]);

  const toggleFollow = (userId) => {
    setFollowedUsers(prev => {
      const next = { ...prev, [userId]: !prev[userId] };
      if (next[userId]) {
        setNotifications(n => [`Kamu mulai mengikuti user #${userId}`, ...n]);
      }
      return next;
    });
  };

  return (
    <AppContext.Provider value={{ followedUsers, toggleFollow, notifications }}>
      {children}
    </AppContext.Provider>
  );
}

// Menggunakan Context di komponen manapun tanpa perlu props
const { followedUsers, toggleFollow } = useContext(AppContext); // VideoCard
const { notifications } = useContext(AppContext);               // App
const { currentUser } = useContext(AppContext);                 // ProfilePage
```

### 4. `useRef`
Mengakses elemen DOM dan menyimpan nilai yang tidak memicu re-render.

```jsx
// Referensi ke container feed untuk event handler scroll
const containerRef = useRef(null);

// Menyimpan posisi touch awal untuk deteksi swipe (tanpa re-render)
const touchStartY = useRef(null);
const handleTouchStart = (e) => { touchStartY.current = e.touches[0].clientY; };
const handleTouchEnd = (e) => {
  const diff = touchStartY.current - e.changedTouches[0].clientY;
  if (diff > 50) goNext(); // swipe ke atas
  else if (diff < -50) goPrev(); // swipe ke bawah
};

// Auto-focus input pencarian di SearchPage
const searchRef = useRef(null);
useEffect(() => { searchRef.current?.focus(); }, []);
<input ref={searchRef} placeholder="Cari..." />

// Timer untuk membedakan single tap vs double tap
const tapTimer = useRef(null);
```

---

## ๐ฎ Fitur Interaktif

| Fitur | Keterangan |
|---|---|
| โค๏ธ **Like** | Klik tombol atau double-tap layar untuk like, muncul animasi hati |
| ๐’ฌ **Komentar** | Buka panel komentar, tulis dan kirim komentar baru |
| ๐‘ค **Follow** | Follow/unfollow user langsung dari feed atau halaman Search |
| ๐”– **Save** | Simpan konten favorit |
| ๐” **Search** | Cari user berdasarkan nama/username, klik trending hashtag |
| โธ๏ธ **Pause/Play** | Single tap untuk pause/play konten |
| ๐” **Mute** | Toggle mute/unmute audio |
| ๐“ **Scroll Feed** | Swipe atas/bawah atau scroll wheel untuk ganti konten |
| ๐”” **Notifikasi** | Aktivitas follow masuk ke halaman Inbox |

---

## ๐—๏ธ Struktur File

```
kliktok/
โ”โ”€โ”€ src/
โ”   โ”โ”€โ”€ context/
โ”   โ”   โ””โ”€โ”€ AppContext.jsx        # createContext, AppProvider, toggleFollow
โ”   โ”โ”€โ”€ components/
โ”   โ”   โ”โ”€โ”€ Navbar.jsx            # Header navigasi atas
โ”   โ”   โ”โ”€โ”€ BottomNav.jsx         # Navigasi bawah (mobile style)
โ”   โ”   โ”โ”€โ”€ VideoCard.jsx         # Kartu konten full-screen
โ”   โ”   โ””โ”€โ”€ Footer.jsx            # Footer kredit
โ”   โ”โ”€โ”€ pages/
โ”   โ”   โ”โ”€โ”€ FeedPage.jsx          # Halaman feed utama
โ”   โ”   โ”โ”€โ”€ SearchPage.jsx        # Halaman pencarian
โ”   โ”   โ””โ”€โ”€ ProfilePage.jsx       # Halaman profil
โ”   โ”โ”€โ”€ data/
โ”   โ”   โ””โ”€โ”€ constants.js          # CAPTIONS, SONGS, EMOJIS, VIDEO_COLORS
โ”   โ”โ”€โ”€ App.jsx                   # Komponen utama + routing
โ”   โ””โ”€โ”€ main.jsx                  # Entry point + AppProvider wrapper
โ”โ”€โ”€ public/
โ”โ”€โ”€ README.md
โ””โ”€โ”€ package.json
```

---

## ๐“ Transparansi Penilaian

| No | Aspek | Implementasi |
|---|---|---|
| 1 | **Instalasi React (10)** | Project dibuat dengan Vite + React, dapat dijalankan dan di-deploy ke Vercel |
| 2 | **Fetch API (20)** | Data diambil dari `jsonplaceholder.typicode.com/users` menggunakan `fetch()` + `useEffect` |
| 3 | **Pemecahan Component (20)** | Terdapat 10 komponen terpisah: AppProvider, Navbar, BottomNav, VideoCard, FeedPage, SearchPage, ProfilePage, Footer, App, Root |
| 4 | **React Hook (20)** | Menggunakan `useState`, `useEffect`, `useContext`, dan `useRef` |
| 5 | **Interaktivitas (20)** | Like, komentar, follow, save, search, pause/play, swipe feed, notifikasi |
| 6 | **Dokumentasi (10)** | README ini memuat penjelasan API, komponen, hook, dan potongan kode |

---

*Dibuat untuk keperluan PAS Ganjil 2025/2026 ยท SMK Letris Indonesia 2 ยท Program Studi RPL & Gim*