import React from 'react';
import { newsList } from '../../data/college';

const NewsNotice = () => {
  const campusNews = newsList.slice(0, 3);
  const notices = newsList.filter(n => n.urgent).slice(0, 3);

  return (
    <div className="grid grid--2" style={{ marginTop: 16 }}>
      <div className="card">
        <h3>Campus News</h3>
        <ul className="list">
          {campusNews.map(n => (
            <li key={n.id} className="list__item">
              <strong>{n.title}</strong>
              <span className="muted"> • {n.date}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="card">
        <h3>Notice Board</h3>
        <ul className="list">
          {notices.map(n => (
            <li key={n.id} className="list__item">
              <span className="notice notice--danger" style={{ display: 'inline-block' }}>{n.title}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default NewsNotice;

