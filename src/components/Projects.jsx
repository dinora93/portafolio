import React from "react";
import "../styles/Projects.css";

/* Ejemplo de datos, cambia por tus proyectos reales */
const projects = [
  {
    title: "App de Tareas",
    desc: "Aplicación para gestionar tareas con persistencia en localStorage.",
    tech: ["React", "CSS", "localStorage"],
    repo: "https://github.com/tuusuario/tareas",
    demo: "#"
  },
  {
    title: "Juego Quiz de Programación",
    desc: "Juego de preguntas con rachas y vidas (temporizador para recuperar vidas).",
    tech: ["HTML", "JS", "CSS"],
    repo: "https://github.com/tuusuario/quiz",
    demo: "#"
  },
  {
    title: "E-commerce UI",
    desc: "Interfaz de tienda con carrito y filtros. Proyecto UI responsive.",
    tech: ["React", "Grid", "CSS"],
    repo: "https://github.com/tuusuario/ecommerce-ui",
    demo: "#"
  },
];

export default function Projects() {
  return (
    <section id="projects" className="projects section">
      <div className="container">
        <h2>Proyectos destacados</h2>
        <div className="projects-grid">
          {projects.map((p) => (
            <article key={p.title} className="project-card">
              <div className="project-thumb">
                {/* Aquí puedes colocar una imagen real */}
                <div className="thumb-placeholder">{p.title}</div>
              </div>
              <div className="project-body">
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <p className="tech">
                  {p.tech.map((t) => <span key={t} className="tag">{t}</span>)}
                </p>
                <div className="proj-links">
                  <a href={p.repo} target="_blank" rel="noreferrer">Repo</a>
                  {p.demo && <a href={p.demo} target="_blank" rel="noreferrer">Demo</a>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
