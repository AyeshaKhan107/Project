"use client";

import Image from "next/image";
import React from "react";
import "./contact.css";

export default function ContactPage() {
  return (
    <section className="contact-section">
      <h1 className="heading">CONTACT ME</h1>

      <div className="contact-container">
        {/* Left Side - Image */}
        <div className="contact-info">
          <Image
            src="/icon.img.jpg"
            alt="Lets get in touch"
            width={400}
            height={300}
            className="contact-icons"
          />
        </div>

        {/* Right Side - Form */}
        <form className="contact-form">
          <div className="input-group">
            <input type="text" placeholder="Full Name" required />
            <input type="text" placeholder="Last Name" required />
          </div>

          <div className="input-group">
            <input type="text" placeholder="Surname" required />
            <input type="email" placeholder="Email Address" required />
          </div>

          <div className="input-group">
            <input type="tel" placeholder="Phone Number" required />
          </div>

          <textarea placeholder="Your Message..." required></textarea>

          <button type="submit">Send Message</button>
        </form>
      </div>
    </section>
  );
}
