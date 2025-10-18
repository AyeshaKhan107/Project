"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [dark, setDark] = useState(false);

  const toggleTheme = () => setDark(!dark);

  useEffect(() => {
    if (dark) {
      document.body.classList.add("dark");
      document.body.classList.remove("light");
    } else {
      document.body.classList.add("light");
      document.body.classList.remove("dark");
    }
  }, [dark]);

  return (
    <html lang="en">
      <body className="light">
      
        <nav className="navbar navbar-hide">
          <div className="logo">&lt;AYESHAKHAN/&gt;</div>
          <ul className="nav-links">
            
            <li><Link href="/">Home</Link></li>
            <li><Link href="/projects">About</Link></li>
<li><Link href="/projects">Projects</Link></li>
            <li><Link href="/skills">Skills</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li><Link href="/notes">Notes</Link></li>
          </ul>
          <button onClick={toggleTheme} className="theme-toggle">
            {dark ? "☀️" : "🌙"}
          </button>
        </nav>

{/* <Navbar /> */}
      {children}
      </body>
    </html>
  );
}
