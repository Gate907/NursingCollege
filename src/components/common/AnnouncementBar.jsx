import React from 'react';
import { newsList } from '../../data/college';

const AnnouncementBar = () => {
  const urgent = newsList.filter(n => n.urgent);
  return (
    <div className="announce">
      <div className="container announce__inner">
        <strong className="announce__label">Announcements:</strong>
        <div className="announce__marquee" aria-live="polite">
          {urgent.length === 0 ? (
            <span className="muted">No urgent announcements at the moment.</span>
          ) : (
            urgent.map((n) => (
              <span key={n.id} className="announce__item notice--danger">{n.title}</span>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default AnnouncementBar;

