import React from 'react';
import { newsList } from '../data/college';

const News = () => {
  return (
    <section className="section">
      <div className="container">
        <h2>News & Updates</h2>
        <div className="stack">
          {newsList.map((n) => (
            <article key={n.id} className={`notice ${n.urgent ? 'notice--danger' : ''}`}>
              <div className="notice__meta">{n.date}</div>
              <h3 className="notice__title">{n.title}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default News;

