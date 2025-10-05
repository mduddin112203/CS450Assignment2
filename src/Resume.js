import React from 'react';
import './Resume.css';

function Resume() {
  const education = [
    {
      degree: "Bachelor of Science, Computer Science",
      school: "New Jersey Institute of Technology (NJIT)",
      year: "Sep 2022 – May 2026",
      gpa: "3.4/4.0"
    }
  ];

  const experience = [
    {
      title: "Data Engineer Intern: AML Transaction Monitoring",
      company: "UBS",
      period: "Jun 2025 – Aug 2025",
      responsibilities: [
        "Built AI-powered React–Python app to streamline HR resume screening, cutting review time by 30%",
        "Automated monthly AML reporting using Bash scripts to schedule SQL across Unix systems",
        "Developed Python to automate AML checks, increasing efficiency by 80% and data quality",
        "Created AML data controls and governance documentation for metadata validation"
      ]
    },
    {
      title: "Cybersecurity Intern: Global Event Monitoring Service (GEMS)",
      company: "Deloitte",
      period: "Jun 2024 – Aug 2024",
      responsibilities: [
        "Investigated phishing with Cofense Triage and Microsoft 365 to improve detection and escalation",
        "Analyzed Splunk logs to trace malicious activity and produce incident response exposure reports",
        "Supported SOC operations by triaging 10+ alerts daily and assisting with recovery",
        "Placed 2nd in Deloitte’s AI Challenge for an internal process solution"
      ]
    }
  ];

  const skills = {
    "Languages": ["Python", "Java", "C/C++", "TypeScript", "JavaScript", "HTML", "CSS", "SQL"],
    "Libraries & Frameworks": ["Spring Boot", "FastAPI", "React.js", "Node.js", "Pandas", "NumPy"],
    "Databases & Cloud": ["PostgreSQL", "MySQL", "MongoDB", "Azure"],
    "Security & Monitoring": ["Splunk", "Cofense Triage", "SIEM"],
    "Tools": ["Git", "Bash", "REST APIs", "Figma"]
  };

  return (
    <section id="resume" className="resume-section">
      <div className="resume-container">
        <h2 className="resume-title">Resume</h2>
        
        <div className="resume-content">
          {/* Education Section */}
          <div className="resume-block">
            <h3 className="section-title">Education</h3>
            <div className="timeline">
              {education.map((edu, index) => (
                <div key={index} className="timeline-item">
                  <div className="timeline-marker"></div>
                  <div className="timeline-content">
                    <h4 className="item-title">{edu.degree}</h4>
                    <p className="item-subtitle">{edu.school}</p>
                    <div className="item-details">
                      <span className="item-period">{edu.year}</span>
                      <span className="item-gpa">GPA: {edu.gpa}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Experience Section */}
          <div className="resume-block">
            <h3 className="section-title">Experience</h3>
            <div className="timeline">
              {experience.map((exp, index) => (
                <div key={index} className="timeline-item">
                  <div className="timeline-marker"></div>
                  <div className="timeline-content">
                    <h4 className="item-title">{exp.title}</h4>
                    <p className="item-subtitle">{exp.company} ({exp.period})</p>
                    <ul className="responsibilities">
                      {exp.responsibilities.map((resp, respIndex) => (
                        <li key={respIndex}>{resp}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills Section */}
          <div className="resume-block">
            <h3 className="section-title">Skills</h3>
            <div className="skills-categories">
              {Object.entries(skills).map(([category, skillList], index) => (
                <div key={index} className="skill-category">
                  <h4 className="category-title">{category}</h4>
                  <div className="skill-list">
                    {skillList.map((skill, skillIndex) => (
                      <span key={skillIndex} className="skill-item">{skill}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Resume;