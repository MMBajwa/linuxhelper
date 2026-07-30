"use client";

import { useState, useEffect } from "react";
import ChatInterface from "@/components/ChatInterface";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Home() {
  const [darkMode, setDarkMode] = useState(true); // Default to dark (terminal theme)
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Load dark mode preference from localStorage
    const savedMode = localStorage.getItem('darkMode');
    if (savedMode) {
      setDarkMode(savedMode === 'true');
    } else {
      setDarkMode(true); // Default to terminal theme
    }
  }, []);

  useEffect(() => {
    // Save dark mode preference
    if (mounted) {
      localStorage.setItem('darkMode', darkMode.toString());
    }
  }, [darkMode, mounted]);

  // Prevent hydration mismatch by not rendering until mounted
  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="text-green-400 text-xl font-mono">Loading terminal...</div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen flex flex-col ${darkMode ? "bg-black" : "bg-gray-50"}`}>
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />
      
      <main className="flex-1 container mx-auto px-4 py-8 max-w-7xl">
        <ChatInterface darkMode={darkMode} />
      </main>
      
      <Footer darkMode={darkMode} />
    </div>
  );
}
