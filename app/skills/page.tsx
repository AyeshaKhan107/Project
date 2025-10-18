
"use client";
import Link from "next/link";
import { useState } from "react";
import { Code, Layers, Zap, Cpu, Globe, Terminal, Settings, Server, Database, Cloud } from "lucide-react";

export default function Skills() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = () => setDarkMode(!darkMode);

  const skills = [
    { name: "HTML", icon: <Code size={18} />, color: "bg-red-500" },
    { name: "CSS", icon: <Layers size={18} />, color: "bg-blue-500" },
    { name: "JavaScript", icon: <Zap size={18} />, color: "bg-yellow-400" },
    { name: "React.js", icon: <Cpu size={18} />, color: "bg-cyan-500" },
    { name: "Next.js", icon: <Globe size={18} />, color: "bg-gray-700" },
    { name: "TypeScript", icon: <Terminal size={18} />, color: "bg-blue-600" },
    { name: "Redux", icon: <Settings size={18} />, color: "bg-purple-600" },
    { name: "Node.js", icon: <Server size={18} />, color: "bg-green-600" },
    { name: "MongoDB", icon: <Database size={18} />, color: "bg-green-700" },
    { name: "Tailwind", icon: <Cloud size={18} />, color: "bg-sky-500" },
    { name: "Github", icon: <Layers size={18} />, color: "bg-pink-500" },
  ];

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-all duration-300">

        {/* Navbar */}
        {/* <nav className="flex justify-between items-center px-10 py-5 shadow-md bg-white dark:bg-gray-800 sticky top-0 z-50"> */}
          {/* <div className="logo text-2xl font-extrabold text-green-600">&lt;AYESHAKHAN/&gt;</div> */}
          {/* <ul className="nav-links flex gap-6"> */}
            {/* <li><a href="#">Home</a></li> */}
            {/* <li><a href="#">About</a></li> */}
            {/* <li><a href="#">Projects</a></li> */}
            {/* <li><a href="#">Skills</a></li> */}
            {/* <li><a href="#">Contact</a></li> */}
            {/* <li><a href="#">Notes</a></li> */}
          {/* </ul> */}
          {/* <button onClick={toggleTheme} className="theme-toggle p-2 border rounded"> */}
            {/* {darkMode ? "☀️" : "🌙"} */}
          {/* </button> */}
        {/* </nav> */}

        {/* Skills Section */}
        <section className="text-center py-20 px-6">
          <h1 className="text-5xl font-extrabold mb-2 text-green-800">Skills</h1>
          <p className="text-gray-600 dark:text-gray-300 mb-12 text-lg">
            Tools and technologies I work with
          </p>

          <div className="flex flex-wrap justify-center gap-5 max-w-5xl mx-auto">
            {skills.map((skill) => (
              <button
                key={skill.name}
                className={`flex items-center gap-2 ${skill.color} text-white font-semibold px-6 py-3 rounded-full shadow-lg hover:scale-105 hover:shadow-2xl transition-transform duration-200`}
              >
                {skill.icon}
                {skill.name}
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

