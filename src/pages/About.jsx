import React from 'react';
import { collegeInfo, surroundings, programs } from '../data/college';

const About = () => {
  return (
    <section className="section">
      <div className="container">
        <h2>About {collegeInfo.name}</h2>
        <p className="muted">{collegeInfo.tagline}</p>

        <div className="grid grid--2" style={{ marginTop: 16 }}>
          <div className="card">
            <h3>Campus & Surroundings</h3>
            <ul className="list">
              {surroundings.map((s, i) => (
                <li key={i} className="list__item">{s}</li>
              ))}
            </ul>
          </div>
          <div className="card">
            <h3>Programs Offered</h3>
            <ul className="list">
              {programs.map((p) => (
                <li key={p.id} className="list__item">
                  <strong>{p.name}</strong> <span className="muted">• {p.duration} • Intake: {p.intake}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

