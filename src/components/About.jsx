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
                Empecé a desarrollar para la web durante mis estudios y nunca he parado.

                Disfruto transformando ideas en interfaces impecables usando React y herramientas modernas de frontend.
              </p>

              <p>
                He trabajado en proyectos centrados en la experiencia de usuario (UX), el rendimiento y la accesibilidad.
                Me gusta aprender nuevos patrones, mantener el código limpio y desarrollar funcionalidades que encanten a los usuarios.
              </p>

              <p>
                Actualmente desarrollo proyectos personales, contribuyo a aplicaciones colaborativas

                y perfecciono mis habilidades creando frontends rápidos y fáciles de mantener.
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
