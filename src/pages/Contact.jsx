import React from 'react';
import { collegeInfo } from '../data/college';

const Contact = () => {
  const { address, contacts } = collegeInfo;
  return (
    <section className="section">
      <div className="container">
        <h2>Contact Us</h2>
        <div className="grid grid--2" style={{ marginTop: 12 }}>
          <div className="card">
            <h3>Address</h3>
            <p>
              {address.line1}<br />
              {address.line2}<br />
              {address.city}, {address.state} {address.zip}<br />
              {address.country}
            </p>
            <h3 style={{ marginTop: 16 }}>Contact</h3>
            <p className="muted">Phone: {contacts.phone}</p>
            <p className="muted">Email: {contacts.email}</p>
            <p className="muted">Admissions: {contacts.admissionsEmail}</p>
            <p className="muted">Office Hours: {contacts.officeHours}</p>
          </div>
          <div className="card">
            <h3>Find Us</h3>
            <div style={{ aspectRatio: '16 / 9', background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: 8, display: 'grid', placeItems: 'center' }}>
              <span className="muted">Map placeholder</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

