import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import TechStack from "./components/TechStack";
import Portfolio from "./components/Portafolio";
import ScrollToTop from "./components/ScrollToTop"; // 👈 importa el botón
import "./styles/App.css";

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <About />
      <TechStack />
      <Portfolio />
      <ScrollToTop /> {/* 👈 aquí lo agregas al final */}
    </div>
  );
}

export default App;
