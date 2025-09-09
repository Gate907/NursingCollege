import React from 'react';
import { dailyActivities, upcomingEvents } from '../data/college';

const Events = () => {
  return (
    <section className="section">
      <div className="container grid grid--2">
        <div>
          <h2>Daily Activities</h2>
          <ul className="list">
            {dailyActivities.map((e) => (
              <li key={e.id} className="list__item">
                <strong>{e.title}</strong>
                <span className="muted"> • {e.time} • {e.location}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Upcoming Events</h2>
          <ul className="list">
            {upcomingEvents.map((e) => (
              <li key={e.id} className="list__item">
                <strong>{e.title}</strong>
                <span className="muted"> • {e.date} • {e.location}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Events;

