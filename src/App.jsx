import { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import SobreMi from "./components/SobreMi";
import Tecnologias from "./components/Tecnologias";
import ListaProyectos from "./components/ListaProyectos";
import Footer from "./components/Footer";
import { personalInfo, tecnologias, proyectos } from "./data/portfolioData";
import "./App.css";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") {
      setDarkMode(true);
      document.body.classList.add("dark");
    }
  }, []);

  const toggleDark = () => {
    setDarkMode((prev) => {
      const next = !prev;
      document.body.classList.toggle("dark", next);
      localStorage.setItem("theme", next ? "dark" : "light");
      return next;
    });
  };

  return (
    <>
      <Header
        nombre={personalInfo.nombre}
        profesion={personalInfo.profesion}
        darkMode={darkMode}
        toggleDark={toggleDark}
      />
      <main>
        <Hero
          nombre={personalInfo.nombre}
          profesion={personalInfo.profesion}
          tagline={personalInfo.tagline}
          whatsapp={personalInfo.whatsapp}
          email={personalInfo.email}
        />
        <SobreMi sobreMi={personalInfo.sobreMi} />
        <Tecnologias tecnologias={tecnologias} />
        <ListaProyectos proyectos={proyectos} />
      </main>
      <Footer
        email={personalInfo.email}
        whatsapp={personalInfo.whatsapp}
        linkedin={personalInfo.linkedin}
        github={personalInfo.github}
        nombre={personalInfo.nombre}
      />
    </>
  );
}
