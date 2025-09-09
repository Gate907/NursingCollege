import React from 'react';
import { facultyList } from '../../data/college';

const Leaders = () => {
  const principal = facultyList.find(f => f.role.toLowerCase().includes('principal'));
  const hod = facultyList.find(f => f.role.toLowerCase().includes('hod'));
  return (
    <div className="grid grid--2" style={{ marginTop: 12 }}>
      {[principal, hod].filter(Boolean).map((f) => (
        <div key={f.id} className="card card--media">
          <img src={f.photo} alt={`${f.name} photo`} style={{ width: 56, height: 56, objectFit: 'cover', borderRadius: '50%', border: '1px solid var(--color-border)' }} />
          <div>
            <h3 className="card__title">{f.name}</h3>
            <p className="muted">{f.role}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Leaders;

