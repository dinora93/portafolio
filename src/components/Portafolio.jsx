import React, { useState, useEffect } from "react";
import "../styles/Portafolio.css";

const ProjectCard = ({ project }) => {
  const [hoveredButton, setHoveredButton] = useState(null);

  return (
    <div className="project-card">
      {/* Mockup Container */}
      <div className="mockup-container">
        {/* MacBook Laptop */}
        <div className="macbook-container">
          <div className="macbook-screen">
            <div className="macbook-camera-notch"></div>
            <div className="macbook-display">
              <img
                src={project.laptopImage}
                alt={`${project.title} desktop view`}
                className="macbook-display-img"
              />
            </div>
          </div>

          <div className="macbook-base">
            <div className="macbook-hinge"></div>
            <div className="macbook-keyboard">
              <div className="macbook-trackpad"></div>
            </div>
          </div>
        </div>

        {/* Android Phone Mockup */}
        <div className="android-mockup">
          <div className="android-phone">
            <div className="android-power-button"></div>
            <div className="android-volume-button"></div>

            <div className="android-screen">
              <div className="android-status-bar">
                <span className="android-time">12:30</span>
                <div className="android-icons">
                  <div className="android-icon"></div>
                  <div className="android-icon"></div>
                  <div className="android-icon"></div>
                </div>
              </div>

              <img
                src={project.mobileImage}
                alt={`${project.title} mobile view`}
                className="android-screen-img"
              />

              <div className="android-nav-bar">
                <div className="android-nav-button"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Project Info */}
      <div className="project-info">
        <h3 className="project-title">{project.title}</h3>

        <div className="project-buttons">
          <a
            href={project.liveDemo}
            target="_blank"
            rel="noopener noreferrer"
            className={`project-button ${
              hoveredButton === "demo" ? "hovered" : ""
            }`}
            onMouseEnter={() => setHoveredButton("demo")}
            onMouseLeave={() => setHoveredButton(null)}
          >
            <span className="button-icon">👁️</span>
            <span>Live Demo</span>
          </a>

          <a
            href={project.sourceCode}
            target="_blank"
            rel="noopener noreferrer"
            className={`project-button ${
              hoveredButton === "source" ? "hovered" : ""
            }`}
            onMouseEnter={() => setHoveredButton("source")}
            onMouseLeave={() => setHoveredButton(null)}
          >
            <span className="button-icon">&lt;/&gt;</span>
            <span>Source Code</span>
          </a>
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  const projects = [
     {
      id: 1,
      title: "Project 4",
      laptopImage:
        "https://res.cloudinary.com/dmnbaipjy/image/upload/v1762542512/Captura_de_pantalla_2025-11-07_130722_mjywhe.png",
      mobileImage:
        "https://res.cloudinary.com/dmnbaipjy/image/upload/v1762542512/Captura_de_pantalla_2025-11-07_130722_mjywhe.png",
      liveDemo: "https://dinora93.github.io/pwDOM/",
      sourceCode: "https://github.com/dinora93/pwDOM",
    },
    {
      id: 2,
      title: "Project 2",
      laptopImage:
        "https://res.cloudinary.com/dmnbaipjy/image/upload/v1762538066/Captura_de_pantalla_2025-11-07_115327_gvqech.png",
      mobileImage:
        "https://res.cloudinary.com/dmnbaipjy/image/upload/v1762538066/Captura_de_pantalla_2025-11-07_115327_gvqech.png",
      liveDemo: "https://shine-script-khaki.vercel.app/",
      sourceCode: "https://github.com/dinora93/shineScript",
    },
    {
      id: 3,
      title: "Project 3",
      laptopImage:
        "https://res.cloudinary.com/dmnbaipjy/image/upload/v1762538471/Captura_de_pantalla_2025-11-07_120038_zcbx7m.png",
      mobileImage:
        "https://res.cloudinary.com/dmnbaipjy/image/upload/v1762538471/Captura_de_pantalla_2025-11-07_120038_zcbx7m.png",
      liveDemo: "https://dinora93.github.io/siman.github.io/",
      sourceCode: "https://github.com/dinora93/siman.github.io",
    },
    {
      id: 4,
      title: "Project 1",
      laptopImage:
        "https://res.cloudinary.com/dmnbaipjy/image/upload/v1762537534/Captura_de_pantalla_2025-11-07_114352_fgmecd.png",
      mobileImage:
        "https://res.cloudinary.com/dmnbaipjy/image/upload/v1762537534/Captura_de_pantalla_2025-11-07_114352_fgmecd.png",
      liveDemo: "https://kodig0music.netlify.app/",
      sourceCode: "https://github.com/dinora93/shineScript",
    },
    {
      id: 5,
      title: "Project 5",
      laptopImage:
        "https://res.cloudinary.com/dmnbaipjy/image/upload/v1762542855/Captura_de_pantalla_2025-11-07_131346_xdtg7k.png",
      mobileImage:
        "https://res.cloudinary.com/dmnbaipjy/image/upload/v1762542855/Captura_de_pantalla_2025-11-07_131346_xdtg7k.png",
      liveDemo: "https://enchanting-begonia-70f044.netlify.app/",
      sourceCode: "https://github.com/dinora93/miniSinglePage",
    },
  ];

  return (
    <section className="projects-section">
      <div className="projects-container">
        <div className="projects-header">
          <h2 className="header-title">Mis proyectos</h2>
          <p className="header-subtitle">Checa mis trabajos recientes</p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
