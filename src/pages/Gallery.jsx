import React from 'react';
import { galleryImages } from '../data/college';

const Gallery = () => {
  return (
    <section className="section">
      <div className="container">
        <h2>Campus Gallery</h2>
        <div className="grid grid--3" style={{ marginTop: 12 }}>
          {galleryImages.map((img) => (
            <figure key={img.id} className="card">
              <img src={img.src} alt={img.alt} style={{ width: '100%', height: 160, objectFit: 'cover', borderRadius: 6 }} />
              <figcaption className="muted" style={{ marginTop: 8 }}>{img.alt}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;

