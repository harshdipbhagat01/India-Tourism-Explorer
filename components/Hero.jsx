import React, { useEffect, useState } from 'react';
import { makeFallbackImage } from './PlaceImage.jsx';

export default function Hero({ slide, slides, onChangeSlide }) {
  const [heroImage, setHeroImage] = useState(slides[slide].image);

  useEffect(() => {
    const image = new window.Image();
    image.onload = () => setHeroImage(slides[slide].image);
    image.onerror = () => setHeroImage(makeFallbackImage('Discover India'));
    image.src = slides[slide].image;
    return () => {
      image.onload = null;
      image.onerror = null;
    };
  }, [slide, slides]);

  return (
    <section className="hero" id="home" style={{ backgroundImage: `linear-gradient(90deg, rgba(14, 24, 22, .68) 0%, rgba(14, 24, 22, .24) 58%, rgba(14, 24, 22, .12) 100%), url("${heroImage}")` }}>
      <div className="hero-content" key={slide}>
        <p className="eyebrow hero-eyebrow"><span className="eyebrow-line" />{slides[slide].eyebrow}</p>
        <h1>{slides[slide].title}</h1>
        <p className="hero-copy">{slides[slide].text}</p>
        <a className="button button-light" href="#destinations">Explore destinations <span aria-hidden="true">↓</span></a>
      </div>
      <div className="hero-bottom">
        <p><span className="hero-location-dot" /> INSPIRATION FOR THE CURIOUS</p>
        <div className="carousel-controls" aria-label="Hero carousel controls">
          <span className="slide-count">0{slide + 1} <i /> 0{slides.length}</span>
          <button type="button" aria-label="Previous slide" onClick={() => onChangeSlide(-1)}>←</button>
          <button type="button" aria-label="Next slide" onClick={() => onChangeSlide(1)}>→</button>
        </div>
      </div>
    </section>
  );
}
