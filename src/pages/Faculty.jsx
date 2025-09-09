import React from 'react';
import { facultyList } from '../data/college';

const Faculty = () => {
  return (
    <section className="section">
      <div className="container">
        <h2>Faculty</h2>
        <div className="grid grid--3">
          {facultyList.map((f) => (
            <div key={f.id} className="card card--media">
              <img src={f.photo} alt={`${f.name} photo`} style={{ width: 56, height: 56, objectFit: 'cover', borderRadius: '50%', border: '1px solid var(--color-border)' }} />
              <div>
                <h3 className="card__title">{f.name}</h3>
                <p className="muted">{f.role} • {f.dept}</p>
                <p className="muted">{f.email}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faculty;

