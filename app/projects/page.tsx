"use client";
import Image from "next/image";
import "../globals.css";

export default function Projects() {
  const projects = [
    {
      title : "Bootstrap Theme ",
      image: "/projects/bootstrap.jpg",
      description:
        "A responsive theme built with Bootstrap focusing on modern layouts and interactive UI components for clean user experience.",
    },
    {
      title: "E-Commerce Website",
      image: "/projects/ecommerce.jpg",
      description:
        "An online shopping platform that allows users to browse, add products to the cart, and complete secure purchases with an elegant interface.",
    },
    {
      title: "Fashion Menz Style",
      image: "/projects/fashionstyle.jpg",
      description:
        "A fashion-focused web design showcasing the latest men's wear trends with smooth animations and bold color combinations.",
    },
    {
      title: "Login Project",
      image: "/projects/login.jpg",
      description:
        "A user authentication system built with modern front-end design and validation, ensuring a seamless login experience.",
    },
    {
      title: "CV Portfolio Project",
      image: "/projects/cv.jpg",
      description:
        "A personal CV portfolio website with animated sections and responsive layout to highlight skills and professional achievements.",
    },
    {
      title: " Web Calculator Theme",
      image: "/projects/web calculater builder.jpg",
      description:
        "A stylish and functional calculator app featuring light and dark themes, built for simplicity and aesthetic presentation.",
    },
  ];

  return (
    <div className="projects-container">
      <h1 className="projects-title">MY PROJECTS</h1>
      <p className="projects-subtitle">
        Here are some of my projects — each designed with creativity and precision.
      </p>

      <div className="projects-grid ">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <div className="project-image ">
              <Image
                src={project.image}
                alt={project.title}
                width={400}
                height={250}
                className="rounded-lg object-cover w-full h-[250px] image"
              />
            </div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
