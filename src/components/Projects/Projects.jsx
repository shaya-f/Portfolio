import { HiRefresh } from "react-icons/hi";
import "./Projects.css";

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "Global Stories",
      description:
        "A website to help Aardvark students connect all over the world.",
      technologies: ["React", "Node.js", "MongoDB"],
      image:
        "https://images.pexels.com/photos/18785909/pexels-photo-18785909.jpeg?auto=compress&cs=tinysrgb&fit=crop&fp-y=0.4000000059604645&h=500&w=1400&dpr=1",
      href: ".....",
    },
    {
      id: 2,
      title: "news management",
      description: "A website to share news from around the world.",
      technologies: ["React", "Node.js", "MongoDB"],
      image:
        "https://images.pexels.com/photos/9118614/pexels-photo-9118614.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500",
      href: ".....",
    },
    {
      id: 3,
      title: "Learn HTML & CSS",
      description:
        "A website to teach beginners in web development the basics.",
      technologies: ["HTML", "CSS"],
      image: ".....",
      href: ".....",
    },
  ];

  return (
    <div className="projects-container" id="projects">
      <h2>
        My <span className="highlight-text">Projects</span>
      </h2>
      <p className="section-subtitle">
        Recent work that showcases my skills and passion for web development
      </p>
      <div className="grid">
        {projects.map((project) => (
          <div className="card project-card" key={project.id}>
            <a href="www.google.com" target="_blank">
              <img src={project.image} alt={project.title} />
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="technologies">
                {project.technologies.map((tech, index) => (
                  <span key={index} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
