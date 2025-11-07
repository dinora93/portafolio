import React from "react";
import "../styles/AboutDetails.css";
import { FaFemale, FaCode } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

export default function AboutDetails() {
  return (
    <section className="about-details">
      <div className="details-grid">

        {/* 🌎 Nacionalidad */}
        <div className="detail-card flag-card">
          <div className="window-header">
            <span className="dot red"></span>
            <span className="dot yellow"></span>
            <span className="dot green"></span>
          </div>

          <div className="flag-wrapper">
            <img
              src="https://flagcdn.com/w320/sv.png"
              alt="Bandera de El Salvador"
              className="flag-img waving-flag"
            />
          </div>

          
          <h3>Salvadoreña</h3>
          <p>
            Nací y crecí en El Salvador, un país lleno de cultura y tradiciones vibrantes.
          </p>
        </div>

        <div className="detail-card">
          <div className="window-header">
            <span className="dot red"></span>
            <span className="dot yellow"></span>
            <span className="dot green"></span>
          </div>
          <div className="flag-wrapper">
            <img
              src="https://img.icons8.com/arcade/64/laptop-settings.png"
              alt="Bandera de El Salvador"
              className="flag-img waving-flag"
            />
          </div>

          <h3>Ingeniera en Desarrollo</h3>
          <p>
            Graduada de Ingeniera en Sístemas Informáticos en el año 2017, y Maestría en Docencia Universitaria en el año 2025 de la Universidad de Oriente, San Miguel El Salvador. 
          </p>
        </div>

        {/* 💌 Contacto */}
        <div className="detail-card">
          <div className="window-header">
            <span className="dot red"></span>
            <span className="dot yellow"></span>
            <span className="dot green"></span>
          </div>
          <div className="flag-wrapper">
            <img
              src="https://img.icons8.com/stickers/100/music.png"
              alt="Bandera de El Salvador"
              className="flag-img waving-flag"
            />
          </div>
          <h3>Hobbies</h3>
          <p>
            Me encanta leer libros de ciencia ficción, ir al cine, realizar cualquier tipo de deporte y explorar las actualizaciones tecnológicas.
          </p>
        </div>

        {/* 💌 Contacto */}
        <div className="detail-card">
          <div className="window-header">
            <span className="dot red"></span>
            <span className="dot yellow"></span>
            <span className="dot green"></span>
          </div>
          <div className="flag-wrapper">
            <img
              src="https://img.icons8.com/color/96/working-with-a-laptop.png"
              alt="Bandera de El Salvador"
              className="flag-img waving-flag"
            />
          </div>
          <h3>Trayectoria</h3>
          <p>
            Cuento con más de 5 años de experiencia en desarrollo web, trabajando en proyectos variados que van desde sitios web corporativos hasta aplicaciones web interactivas. 4 años como docente universitaria en el área de programación y desarrollo de software.
          </p>
        </div>

        {/* 💻 Más sobre mí */}
        <div className="detail-card wide">
          <div className="window-header">
            <span className="dot red"></span>
            <span className="dot yellow"></span>
            <span className="dot green"></span>
          </div>
          <div className="flag-wrapper">
            <img
              src="https://img.icons8.com/pieces/64/code.png"
              alt="Bandera de El Salvador"
              className="flag-img waving-flag"
            />
          </div>
          <h3>¿Qué busco?</h3>
          <p>
            Estoy en busca de oportunidades para seguir creciendo profesionalmente como desarrolladora frontend, back-end o full-stack,
            contribuir a proyectos innovadores y seguir aprendiendo nuevas tecnologías, me apasiona el diseño y desarollo sentrado en el usuario.
          </p>
        </div>
      </div>
    </section>
  );
}
