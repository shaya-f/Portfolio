import "./Header.css";
import "../../styles/common.css";
import { TbFileCv } from "react-icons/tb";

export default function Header({ activeSection, setActiveSection }) {
  function handleNavClick(section) {
    setActiveSection(section);
    document.getElementById(section).scrollIntoView({ behaviour: "smooth" });
  }

  return (
    <header>
      <div className="logo">Shaya Freedman</div>

      <nav>
        <ul>
          <li>
            <button
              onClick={() => handleNavClick("home")}
              className={activeSection === "home" ? "active" : ""}
            >
              Home
            </button>
          </li>
          <li>
            <button
              onClick={() => handleNavClick("projects")}
              className={activeSection === "projects" ? "active" : ""}
            >
              Projects
            </button>
          </li>
          <li>
            <button
              onClick={() => handleNavClick("skills")}
              className={activeSection === "skills" ? "active" : ""}
            >
              Skills
            </button>
          </li>
          <li>
            <button
              onClick={() => handleNavClick("about")}
              className={activeSection === "about" ? "active" : ""}
            >
              About
            </button>
          </li>
          <li>
            <button
              onClick={() => handleNavClick("contact")}
              className={activeSection === "contact" ? "active" : ""}
            >
              Contact
            </button>
          </li>
        </ul>
      </nav>
      <button className="pro-button">
        <TbFileCv className="cv-icon" size={30} />
      </button>
    </header>
  );
}
