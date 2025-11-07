import React from "react";
import "../styles/Contact.css";

export default function Contact() {
  return (
    <section id="contact" className="contact section">
      <div className="container">
        <h2>Contacto</h2>
        <p className="muted">¿Te interesa colaborar? Escríbeme o conéctate en mis redes.</p>
        <div className="contact-grid">
          <div className="contact-card">
            <h4>Email</h4>
            <a href="mailto:tu@mail.com">tu@mail.com</a>
          </div>
          <div className="contact-card">
            <h4>GitHub</h4>
            <a href="https://github.com/tuusuario" target="_blank" rel="noreferrer">github.com/tuusuario</a>
          </div>
          <div className="contact-card">
            <h4>LinkedIn</h4>
            <a href="https://linkedin.com/in/tuusuario" target="_blank" rel="noreferrer">linkedin.com/in/tuusuario</a>
          </div>
        </div>
      </div>
    </section>
  );
}
