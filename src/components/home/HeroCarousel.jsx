import React, { useEffect, useState } from 'react';

const slides = [
  { id: 1, src: '/assets/clg1.jpg', alt: 'Graduation Ceremony' },
  { id: 2, src: '/assets/n1.jpg', alt: 'Nursing Skills Lab' },
  { id: 3, src: '/assets/co1.jpg', alt: 'Community Outreach' }
];

const HeroCarousel = () => {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), 4500);
    return () => clearInterval(id);
  }, []);

  const current = slides[index];
  return (
    <div className="hero-carousel" role="region" aria-label="Highlights">
      <img src={current.src} alt={current.alt} className="hero-carousel__img" />
      <div className="hero-carousel__dots">
        {slides.map((s, i) => (
          <button key={s.id} aria-label={`Go to slide ${i + 1}`} className={`dot ${i === index ? 'active' : ''}`} onClick={() => setIndex(i)} />
        ))}
      </div>
    </div>
  );
};

export default HeroCarousel;

