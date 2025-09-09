import React from 'react';
import { programs, collegeInfo } from '../data/college';

const Admissions = () => {
  return (
    <section className="section">
      <div className="container">
        <h2>Admissions</h2>
        <p className="muted">For queries: {collegeInfo.contacts.admissionsEmail}</p>
        <div className="grid grid--3" style={{ marginTop: 12 }}>
          {programs.map((p) => (
            <div key={p.id} className="card">
              <h3 className="card__title">{p.name}</h3>
              <p className="muted">Duration: {p.duration}</p>
              <p className="muted">Intake: {p.intake}</p>
              <a className="btn btn--ghost" href="/docs/prospectus-2025.pdf" target="_blank" rel="noreferrer">Prospectus</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Admissions;

