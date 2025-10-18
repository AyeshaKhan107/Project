"use client";
import Link from "next/link";
import React from "react";

export default function About() {
      <li><a href="/about">About</a></li>

  
  const resumeLink = "/MY-CV.pdf";

  const openResume = () => {
    window.open(resumeLink, "_blank");
  };
            <li><Link href="/projects">About</Link></li>

  return (
    <section className="about-section">
      <h1 className="about-title">ABOUT</h1>
      <p className="about-text">
        As a Full Stack Developer, my focus is on creating intuitive and visually stunning user interfaces for web applications and websites, always learning and staying up-to-date with the latest technologies and best practices in the field.
        <br />
        <br />
        I am a fast learner and thrive in collaborative environments, and am always looking for ways to improve my skills and contribute.
      </p>

      <div className="about-container">
      
        <div className="about-image-card">
<img src="/my-profile.jpg" alt="Ayesha Khan" className="about-image-card"/>

          
                          
          <div className="about-img"></div>
        </div>

    
        <div className="about-content">
          <h2>Hello! I’m Ayesha Khan</h2>
          <p>
            I love building beautiful and user-friendly digital experiences using
            clean code, modern frameworks, and creative design.
          </p>

          {/* Resume button */}
          <button className="resume-btn pdf" onClick={openResume}>
            View Resume
          </button>
        </div>
      </div>
    </section>
  );
}
