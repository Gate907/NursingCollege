import React from 'react';
import { collegeInfo, galleryImages } from '../data/college';
import HeroCarousel from '../components/home/HeroCarousel';
import Leaders from '../components/home/Leaders';
import FeatureIcons from '../components/home/FeatureIcons';
import NewsNotice from '../components/home/NewsNotice';
import QuickLinks from '../components/home/QuickLinks';

const Landing = () => {
  return (
    <section className="section">
      <div className="hero">
        <div className="container">
          <h2 className="hero__title">Welcome to {collegeInfo.name}</h2>
          <p className="hero__subtitle">{collegeInfo.tagline}</p>
        </div>
      </div>
      <HeroCarousel />

      <div className="container grid grid--2">
        <div className="card">
          <h3>About the College</h3>
          <p>
            Learn about our mission, campus surroundings, and community engagement initiatives.
          </p>
        </div>
        <div className="card">
          <h3>Programs</h3>
          <p>
            Explore undergraduate and postgraduate nursing programs, curriculum, and admissions.
          </p>
        </div>
      </div>

      <div className="container grid grid--3">
        <div className="card">
          <h4>Faculty Highlights</h4>
          <p>Meet our experienced faculty members and their areas of expertise.</p>
        </div>
        <div className="card">
          <h4>Daily Activities</h4>
          <p>See snapshots from labs, clinics, and student life across campus.</p>
        </div>
        <div className="card">
          <h4>Recent Events</h4>
          <p>Workshops, seminars, and community health outreach programs.</p>
        </div>
      </div>

      <div className="container">
        <Leaders />
      </div>

      <div className="container" style={{ marginTop: 16 }}>
        <h3>Surroundings & Campus</h3>
        <div className="grid grid--3" style={{ marginTop: 12 }}>
          {galleryImages.slice(0, 3).map((img) => (
            <figure key={img.id} className="card">
              <img src={img.src} alt={img.alt} style={{ width: '100%', height: 140, objectFit: 'cover', borderRadius: 6 }} />
              <figcaption className="muted" style={{ marginTop: 8 }}>{img.alt}</figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="container">
        <FeatureIcons />
        <NewsNotice />
        <QuickLinks />
      </div>
    </section>
  );
};

export default Landing;

