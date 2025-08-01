import { FaArrowDown } from "react-icons/fa6";
import "./Home.css";

export default function Home() {
  return (
    <div className="home-container">
      <div className="hero">
        <div className="hero-content">
          <h1>
            Hi, I'm <span className="highlight-text">Shaya</span>
            <br />
            <span className="secondary-text">Software</span> Developer.
          </h1>
        </div>
        <div className="cta-buttons">
          <a href="#projects" className="button">
            Veiw my work <FaArrowDown />
          </a>
        </div>
      </div>
      <div className="stats-section">
        <div className="stat-item">
          <div className="stat-icon projects"></div>
          <div className="stat-content">
            <h3>5+ Projects</h3>
            <p>
              Check out my projects of web applications, from simple landing
              pages to complex full-stack solutions
            </p>
          </div>
        </div>
        <div className="stat-item">
          <div className="stat-icon experience"></div>
          <div className="stat-content">
            <h3>5+ Years Experience</h3>
            <p>
              Working with modern technologies like React, Node.js, and various
              CSS frameworks to create responsive website designs.
            </p>
          </div>
        </div>
        <div className="stat-item">
          <div className="stat-icon clients"></div>
          <div className="stat-content">
            <h3>Client Satisfaction</h3>
            <p>
              Delivering high-quality, user-friendly projects that exceed client
              expectations and business goals
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
