import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <section className="section">
      <div className="container" style={{ textAlign: 'center' }}>
        <h2>Page Not Found</h2>
        <p className="muted">The page you are looking for does not exist.</p>
        <Link className="btn" to="/">Go Home</Link>
      </div>
    </section>
  );
};

export default NotFound;

