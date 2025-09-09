import React from 'react';
import { departments } from '../data/college';

const Departments = () => {
  return (
    <section className="section">
      <div className="container">
        <h2>Departments</h2>
        <div className="grid grid--2" style={{ marginTop: 12 }}>
          {departments.map((d) => (
            <div key={d.id} className="card">
              <h3 className="card__title">{d.name}</h3>
              <p className="muted">{d.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Departments;

