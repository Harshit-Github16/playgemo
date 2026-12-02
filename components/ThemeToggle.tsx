'use client';

import React, { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const isLight = document.documentElement.classList.contains('light');
    setTheme(isLight ? 'light' : 'dark');
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);

    const root = document.documentElement;
    root.classList.remove('dark', 'light');
    root.classList.add(nextTheme);
    root.style.colorScheme = nextTheme;
    root.style.backgroundColor = nextTheme === 'light' ? '#F5F8F5' : '#090D0C';
    document.body.style.backgroundColor = nextTheme === 'light' ? '#F5F8F5' : '#090D0C';

    try {
      localStorage.setItem('playgemo-theme', nextTheme);
    } catch {
      // ignore storage errors
    }
  };

  if (!mounted) {
    return (
      <button
        type="button"
        aria-label="Toggle theme"
        className="p-2 rounded-full border border-black/10 dark:border-white/10 bg-black/[0.04] dark:bg-white/[0.04] text-[#4A5D52] dark:text-[#8E9E94] w-9 h-9 flex items-center justify-center"
      >
        <Sun className="w-4 h-4" />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      className="p-2 rounded-full border border-black/10 dark:border-white/10 bg-black/[0.04] dark:bg-white/[0.04] text-[#080B09] dark:text-[#F5F8F5] hover:border-[#16A34A]/50 dark:hover:border-[#58F287]/50 hover:text-[#16A34A] dark:hover:text-[#58F287] transition-all flex items-center justify-center w-9 h-9"
    >
      {theme === 'dark' ? (
        <Sun className="w-4 h-4 text-[#58F287]" aria-hidden="true" />
      ) : (
        <Moon className="w-4 h-4 text-[#080B09]" aria-hidden="true" />
      )}
    </button>
  );
}
