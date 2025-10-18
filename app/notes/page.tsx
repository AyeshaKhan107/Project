"use client";
import { useEffect, useState } from "react";
import "./notes.css";

export default function NotesPage() {
  const [notes, setNotes] = useState([
    {
      title: "Bootstrap Theme",
      description: "A responsive Bootstrap theme with modern UI and reusable components.",
      color: "#d8f3dc",
      isActive: true,
      createdAt: "2025-10-01",
    },
    {
      title: "E-Commerce Website",
      description: "Full-featured e-commerce site with cart, checkout, and product filters.",
      color: "#b7e4c7",
      isActive: true,
      createdAt: "2025-09-28",
    },
    {
      title: "Fashion Menz Style",
      description: "Men's fashion landing page with elegant animations and color balance.",
      color: "#95d5b2",
      isActive: true,
      createdAt: "2025-09-21",
    },
    {
      title: "Login Project",
      description: "A secure login & signup system with authentication validation.",
      color: "#74c69d",
      isActive: false,
      createdAt: "2025-09-15",
    },
    {
      title: "CV Project",
      description: "A modern CV web app that displays user portfolio and achievements.",
      color: "#52b788",
      isActive: true,
      createdAt: "2025-09-10",
    },
    {
      title: "Frontend Website",
      description: "A visually stunning frontend web experience built with React and CSS animations.",
      color: "#40916c",
      isActive: true,
      createdAt: "2025-09-02",
    },
    {
      title: "Calculator Web App",
      description: "A clean and aesthetic calculator web page using HTML, CSS, JS.",
      color: "#2d6a4f",
      isActive: false,
      createdAt: "2025-08-25",
    },
    {
      title: "Portfolio Notes App",
      description: "An interactive portfolio-integrated notes management system.",
      color: "#1b4332",
      isActive: true,
      createdAt: "2025-08-10",
    },
  ]);

  useEffect(() => {
    // Fetch notes from your API
    fetch("/api/notes")
      .then((res) => res.json())
      .then((data) => setNotes(data))
      .catch((err) => console.error("Error fetching notes:", err));
  }, []); // empty dependency array means run once on mount

  return (
    <section className="notes-section">
      <h1 className="notes-title">MY NOTES</h1>
      <p className="notes-desc">
        Manage your creative ideas and projects through these functional notes.
      </p>

    
      <div className="notes-grid">
        {notes.map((note, index) => (
          <div key={index} className="note-card" style={{ backgroundColor: note.color }}>
            <h2>{note.title}</h2>
            <p>{note.description}</p>
            <div className="note-meta">
              <span>Status: {note.isActive ? "Active" : "Inactive"}</span>
              <span>Created: {note.createdAt}</span>
            </div>
          </div>
        ))}
      </div>

    
      <h2 className="table-heading">Notes Database Table</h2>
      <table className="notes-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Description</th>
            <th>Status</th>
            <th>Color</th>
            <th>Created At</th>
          </tr>
        </thead>
        <tbody>
          {notes.map((note, index) => (
            <tr key={index}>
              <td>{note.title}</td>
              <td>{note.description}</td>
              <td>{note.isActive ? "Active" : "Inactive"}</td>
              <td>{note.color}</td>
              <td>{note.createdAt}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
