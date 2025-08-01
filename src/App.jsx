import { useState } from "react";
import Header from "./components/Layout/Header";
import Home from "./components/Home/Home";
import Projects from "./components/Projects/Projects";
import Skills from "./components/Skills/Skills";
import About from "./components/About/About";
import Contact from "./components/Contact/Contact";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  return (
    <div className="app">
      <Header
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />
      <main>
        <section id="home" className={activeSection === "home" ? "active" : ""}>
          <Home />
        </section>
        <section
          id="projects"
          className={activeSection === "projects" ? "active" : ""}
        >
          <Projects />
        </section>
        <section
          id="about"
          className={activeSection === "about" ? "active" : ""}
        >
          <About />
        </section>
        <section
          id="skills"
          className={activeSection === "skills" ? "active" : ""}
        >
          <Skills />
        </section>
        <section
          id="contact"
          className={activeSection === "contact" ? "active" : ""}
        >
          <Contact />
        </section>
      </main>
    </div>
  );
}
