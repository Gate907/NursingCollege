import React from 'react';
import { documents } from '../data/college';

const Documents = () => {
  return (
    <section className="section">
      <div className="container">
        <h2>Documents</h2>
        <ul className="list list--files">
          {documents.map((d) => (
            <li key={d.id} className="list__item list__item--file">
              <span className="file__icon" aria-hidden="true">📄</span>
              <span className="file__name">{d.name}</span>
              <a className="btn btn--ghost" href={d.url} target="_blank" rel="noreferrer">View</a>
              <a className="btn" href={d.url} download>Download</a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Documents;

