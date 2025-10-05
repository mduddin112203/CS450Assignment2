import { Component } from 'react';
import './Portfolio.css';

class Portfolio extends Component {
  constructor(props) {
    super(props);
    this.state = {
      projects: [
        {
          project_image: process.env.PUBLIC_URL + "/images/Eco.png",
          title: "EcoPantry",
          description: "Reduce food waste with grocery tracking, meal planning, and AI recipe tips.",
          technologies: ["React", "Tailwind CSS", "Spring Boot", "MySQL", "OpenAI Vision"],
          demo: "https://devpost.com/software/ecopantry-4u2qbj",
          code: "https://github.com/naa23/EcoPantry/tree/main",
        },
        {
          project_image: process.env.PUBLIC_URL + "/images/Cafe.png",
          title: "Cafe Column",
          description: "Dynamic cafe review web app with real-time submissions and live updates.",
          technologies: ["HTML", "CSS", "JavaScript", "Node.js", "MongoDB"],
          demo: "https://cafecolumn.com",
          code: "https://github.com/haileyhsiung/CafeColumn",
        },
      ]
    };
  }

  render() {
    return (
      <div className="portfolio-section">
      <div className="portfolio-container">
        <h2 className="portfolio-title">My Portfolio</h2>
        <div className="project-grid">
          {this.state.projects.map((p, index) => (
            <div className="project-card" key={index}>
              <div className="project-image">
                {p.project_image ? <img src={p.project_image} alt={p.title} /> : <span>Project Image</span>}
              </div>
              <div className="project-body">
                <h3 className="project-card-title">{p.title}</h3>
                <p className="project-desc">{p.description}</p>
                <div className="tech-list">
                  {p.technologies.map((t, i) => (
                    <span className="chip" key={i}>{t}</span>
                  ))}
                </div>
                <div className="project-actions">
                  {p.demo && <a className="btn primary" href={p.demo} target="_blank" rel="noreferrer">Live Demo</a>}
                  {p.code && <a className="btn" href={p.code} target="_blank" rel="noreferrer">View Code</a>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      </div>
    );
  }
}

export default Portfolio;