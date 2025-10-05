import { Component } from 'react';
import './About.css';

class About extends Component {
  constructor(props) {
    super(props);
    this.state = { photoError: false };
  }

  render() {
    const skills = ['Python', 'Java', 'C/C++', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'SQL', 'React', 'Node.js', 'MongoDB', 'PostgreSQL', 'MySQL', 'Git', 'Azure'];
    return (
      <section className="about-section">
        <div className="about-container">
          <div className="about-photo" aria-label="Your Photo">
            {this.state.photoError ? (
              'Your Photo'
            ) : (
              <img src={process.env.PUBLIC_URL + '/images/aboutme.jpeg'} alt="Md Shams Uddin" onError={() => this.setState({ photoError: true })} />
            )}
          </div>
          <div className="about-content">
            <h2 className="about-title">About Me</h2>
            <p className="about-text">
              I’m Md Shams Uddin, a CS student at NJIT focused on building practical, user-centric
              software. I enjoy turning ideas into reliable products and continually improving my
              engineering craft.
            </p>
            <p className="about-text">
              Recent work spans AI-assisted web apps, data engineering, and security operations.
              I’m comfortable across the stack and motivated by real-world impact.
            </p>

            <h3 className="skills-title">Skills &amp; Technologies</h3>
            <div className="skills-chips">
              {skills.map((s, i) => (
                <span key={i} className="chip">{s}</span>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }
}

export default About;