import React from 'react';
import './Contact.css';

function Contact() {
  const contactInfo = [
    {
      title: 'Email',
      detail: 'uddinshams74@gmail.com',
      link: 'mailto:uddinshams74@gmail.com',
      icon: '📧'
    },
    {
      title: 'Phone',
      detail: '+1 (973) 807-8462',
      link: 'tel:+19738078462',
      icon: '📱'
    },
    {
      title: 'Location',
      detail: 'Prospect Park, NJ',
      link: null,
      icon: '📍'
    },
  ];

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <div className="contact-info">
          <h3 className="info-title">Contact Information</h3>
          {contactInfo.map((info, index) => (
            <div key={index} className="contact-card">
              <span className="contact-icon">{info.icon}</span>
              {info.link ? (
                <span><strong>{info.title}:</strong> <a href={info.link} className="contact-value">{info.detail}</a></span>
              ) : (
                <span><strong>{info.title}:</strong> <span className="contact-value">{info.detail}</span></span>
              )}
            </div>
          ))}
          
          <div className="social-media">
            <h4 className="social-title">Follow Me</h4>
            <div className="social-links">
              <a href="https://github.com/mduddin112203" className="social-link github" target="_blank" rel="noreferrer">
                <span className="social-icon">🐙</span> GitHub
              </a>
              <a href="https://www.linkedin.com/in/mduddin11/" className="social-link linkedin" target="_blank" rel="noreferrer">
                <span className="social-icon">💼</span> LinkedIn
              </a>
              <a href="https://twitter.com/" className="social-link twitter" target="_blank" rel="noreferrer">
                <span className="social-icon">🐦</span> Twitter
              </a>
              <a href="https://instagram.com/" className="social-link instagram" target="_blank" rel="noreferrer">
                <span className="social-icon">📸</span> Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;