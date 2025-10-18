"use client";

import { useState } from "react";
import "./globals.css";
import Link from "next/link";
          <li><a href="#">About</a></li>

export default function Home() {
  const [dark, setDark] = useState(false);

  const toggleTheme = () => {
    setDark(!dark);
    document.body.classList.toggle("dark");
  };
  <li>
//   <Link href="/" scroll={true}>
    // Home
//   </Link>
// </li>
"use client";

// import { useRouter } from "next/navigation";

// export default function Navbar() {
//   const router = useRouter();

  const goHome = () => {
    // router.push("/"); // 
//   };

  // return (
    // <nav className="navbar">
      {/* <div className="logo">&lt;AYESHAKHAN/&gt;</div> */}
      // <ul className="nav-links">
        {/* <li> */}
          {/* <button onClick={goHome} className="nav-btn"> */}
        
          {/* </button> */}
        {/* </li> */}
        {/* <li><a href="/projects">Projects</a></li> */}
        {/* <li><a href="/projects">About</a></li> */}
        {/* <li><a href="/skills">Skills</a></li> */}
        {/* <li><a href="/contact">Contact</a></li> */}
        {/* <li><a href="/notes">Notes</a></li> */}
      // </ul>
    // </nav>
  // );
}



  return (
    <div className={`home-page ${dark ? "dark" : "light"}`}>
    
      {/* <nav className="navbar"> */}
        {/* <div className="logo">&lt;AYESHAKHAN/&gt;</div> */}
        {/* <ul className="nav-links"> */}
          {/* <li><a href="#">Home</a></li> */}
          {/* <li ><a href="#" >About</a></li> */}
          {/* <li><a href="#">Projects</a></li> */}
          {/* <li><a href="#">Skills</a></li> */}
          {/* <li><a href="#">Contact</a></li> */}
          {/* <li><a href="#">Notes</a></li> */}
        
        {/* </ul> */}
        {/* <button onClick={toggleTheme} className="theme-toggle"> */}
          {/* {dark ? "☀️" : "🌙"} */}
        {/* </button> */}
      {/* </nav> */}

    
      <section className="hero">
        <h1>FULL STACK WEB DEVELOPER</h1>
        <p>
          Hello, I'm a Frontend Web Developer. I strive to build immersive and
          beautiful web applications through carefully crafted code and
          user-centric design.
        </p>
        <button className="project-btn">Projects</button>
      </section>
    </div>
  );
}
