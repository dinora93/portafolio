import React from "react";
import "../styles/About.css";
import AboutDetails from "./AboutDetails"; 

export default function About() {
  return (
    <>
      <section className="about-hero" id="about">
        
        <div className="about-clouds" aria-hidden="true"></div>

        <div className="about-inner">
          {/* LEFT */}
          <div className="about-left">
            <h1 className="about-title">Hola a todos! Soy Dinora.</h1>

            <div className="about-body">
              <p>
                I started building on the web during my studies and never stopped.
                I enjoy turning ideas into polished interfaces using React and modern frontend tools.
              </p>

              <p>
                I’ve worked on projects that focus on UX, performance and accessibility.
                I like to learn new patterns, keep code clean, and ship features that delight users.
              </p>

              <p>
                These days I build personal projects, contribute to collaborative apps,
                and refine my skills building fast, maintainable frontends.
              </p>
            </div>
          </div>

          {/* RIGHT */}
          <div className="about-right" aria-hidden="false">
            <div className="about-photo-frame">
              <img
                src="https://res.cloudinary.com/dmnbaipjy/image/upload/v1762469273/dini_in1w8l.png"
                alt="Dinora Sánchez"
                className="about-photo"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ✅ NUEVA SECCIÓN DE DETALLES */}
      <AboutDetails />

      
    </>
  );
}
