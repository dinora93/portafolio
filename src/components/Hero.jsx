import React from "react";
import "../styles/Hero.css";
import { FaGithub, FaInstagram, FaLinkedin, FaTwitter, FaEnvelope, FaGlobe, FaGraduationCap, FaCode } from "react-icons/fa";

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-container">
        <div className="hero-img-container">
          <img src="/programadora.jpg" alt="Foto de programadora" className="hero-img" />
        </div>

        <div className="hero-text">
          <h4>Hola, soy <span className="highlight">Dinora</span> Elizabeth  Sánchez👋</h4>
          <h1>Soy desarrolladora <span className="bold">Full Stack Jr</span>.</h1>

          <ul className="hero-details">
            <li><FaCode className="icon" /> Impulsada por el código limpio y escalable</li>
            <li><FaGlobe className="icon" /> Salvadoreña</li>
            <li><FaGraduationCap className="icon" /> Ingeniera en desarrollo de software</li>
            <li><FaGraduationCap className="icon" /> Maestría en Docencia Universitaría</li>
            <li><FaEnvelope className="icon" />dinorasanchez@gmail.com</li>
          </ul>

          <div className="social-icons">
            <a href="https://github.com/dinora93" target="_blank" rel="GitHub">
              <FaGithub />
            </a>

            <a href="https://www.instagram.com/" target="_blank" rel="Instagram">
              <FaInstagram />
            </a>

            <a href="https://www.linkedin.com/feed/" target="_blank" rel="LinkedIn">
              <FaLinkedin />
            </a>

            <a href="https://x.com/?lang=es" target="_blank" rel="X">
              <FaTwitter />
            </a>
          </div>

        </div>
      </div>

      <footer className="footer">
        <p>Developer Dinora Sánchez ©{new Date().getFullYear()}</p>
      </footer>
    </section>
  );
}
