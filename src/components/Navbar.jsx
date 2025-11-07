import React from "react";
import "../styles/Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About me</a></li>
        <li className="nav-logo"><a href="#techstack">js</a></li>
        <li><a href="#portfolio">Portafolio</a></li>
      </ul>
    </nav>
  );
}
