// src/context/AppContext.jsx
// useContext — menyimpan dan berbagi state global ke seluruh komponen

import { createContext, useContext, useState } from "react";

// Membuat context
export const AppContext = createContext();

// Custom hook agar mudah dipakai di komponen lain
export function useApp() {
  return useContext(AppContext);
}

// Provider — membungkus seluruh aplikasi
export function AppProvider({ children }) {
  const [currentUser] = useState({
    name: "Kamu",
    username: "guest_user",
    avatar: "😎",
  });

  // Status follow per userId: { 1: true, 2: false, ... }
  const [followedUsers, setFollowedUsers] = useState({});

  // Daftar notifikasi aktivitas
  const [notifications, setNotifications] = useState([]);

  // Toggle follow/unfollow user
  const toggleFollow = (userId) => {
    setFollowedUsers((prev) => {
      const next = { ...prev, [userId]: !prev[userId] };
      if (next[userId]) {
        setNotifications((n) => [
          `Kamu mulai mengikuti user #${userId}`,
          ...n.slice(0, 9),
        ]);
      }
      return next;
    });
  };

  return (
    <AppContext.Provider
      value={{ currentUser, followedUsers, toggleFollow, notifications }}
    >
      {children}
    </AppContext.Provider>
  );
}
