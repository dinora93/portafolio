import React from "react";
import { motion } from "framer-motion";
import {
  FaReact, FaHtml5, FaCss3Alt, FaJsSquare, FaNodeJs, FaDatabase,
  FaGitAlt, FaGithub, FaDocker, FaAws, FaPython
} from "react-icons/fa";
import { SiMongodb, SiMysql, SiKotlin, SiAndroidstudio, SiFirebase } from "react-icons/si";
import "../styles/TechStack.css";

export default function TechStack() {
  const categories = [
    {
      title: "Frontend",
      techs: [
        { name: "HTML5", icon: <FaHtml5 color="#E44D26" /> },
        { name: "CSS3", icon: <FaCss3Alt color="#1572B6" /> },
        { name: "JavaScript", icon: <FaJsSquare color="#F7DF1E" /> },
        { name: "React", icon: <FaReact color="#61DBFB" /> },
      ],
    },
    {
      title: "Backend",
      techs: [
        { name: "Node.js", icon: <FaNodeJs color="#3C873A" /> },
        { name: "Python", icon: <FaPython color="#3776AB" /> },
      ],
    },
    {
      title: "Bases de Datos",
      techs: [
        { name: "MySQL", icon: <SiMysql color="#00758F" /> },
        { name: "MongoDB", icon: <SiMongodb color="#47A248" /> },
        { name: "Firebase", icon: <SiFirebase color="#FFCA28" /> },
      ],
    },
    {
      title: "Herramientas y Despliegue",
      techs: [
        { name: "Git", icon: <FaGitAlt color="#F1502F" /> },
        { name: "GitHub", icon: <FaGithub color="#000" /> },
        { name: "Docker", icon: <FaDocker color="#2496ED" /> },
        { name: "AWS", icon: <FaAws color="#FF9900" /> },
      ],
    },
    {
      title: "Desarrollo Móvil",
      techs: [
        { name: "Kotlin", icon: <SiKotlin color="#7F52FF" /> },
        { name: "Android Studio", icon: <SiAndroidstudio color="#3DDC84" /> },
      ],
    },
  ];

  return (
    <section className="techstack" id="techstack">
      <h2 className="section-title">Habilidades y Tecnológias</h2>
      <div className="categories-grid">
        {categories.map((category, index) => (
          <motion.div
            key={index}
            className="tech-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <div className="window-header">
              <span className="dot red"></span>
              <span className="dot yellow"></span>
              <span className="dot green"></span>
            </div>

            <h3>{category.title}</h3>
            <div className="tech-icons">
              {category.techs.map((tech, i) => (
                <motion.div
                  key={i}
                  className="tech-icon"
                  whileHover={{ scale: 1.3, rotate: 10 }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  {tech.icon}
                  <p>{tech.name}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
