"use client";

import Link from "next/link";


import { useState } from "react";

export default function Navbar() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.body.classList.toggle("dark");
  };

  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-white shadow-md dark:bg-gray-900">
      <h1 className="text-2xl font-bold text-green-600">
        
      </h1>
      <Navbar />

      <ul className="flex space-x-6 font-semibold">
    
  

      </ul>

      <button
        onClick={toggleTheme}
        className="px-4 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-black dark:text-white font-semibold"
      >
        
      </button>
    </nav>
  );
}
