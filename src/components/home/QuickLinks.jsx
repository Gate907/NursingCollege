import React from 'react';

const links = [
  { id: 'iqac', title: 'IQAC', desc: 'Quality assurance and enhancement.', href: '#' },
  { id: 'rti', title: 'RTI', desc: 'Right to Information Act requests.', href: '#' },
  { id: 'results', title: 'Exam & Result', desc: 'Latest exam results and notices.', href: '#' },
  { id: 'alumni', title: 'Alumni', desc: 'Alumni activities and registration.', href: '#' }
];

const QuickLinks = () => {
  return (
    <div className="grid grid--4" style={{ marginTop: 16 }}>
      {links.map((l) => (
        <div key={l.id} className="card">
          <h3 className="card__title">{l.title}</h3>
          <p className="muted">{l.desc}</p>
          <a className="btn" href={l.href}>View More</a>
        </div>
      ))}
    </div>
  );
};

export default QuickLinks;

