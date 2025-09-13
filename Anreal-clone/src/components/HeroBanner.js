import React, { useState, useEffect } from 'react';
import '../styles/HeroBanner.css';

const HeroBanner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const banners = [
    {
      title: "Avengers: Endgame",
      description: "The epic conclusion to the Infinity Saga",
      image: "/images/banner1.jpg",
      type: "movie"
    },
    {
      title: "The Mandalorian",
      description: "A lone gunfighter makes his way through the outer reaches of the galaxy",
      image: "/images/banner2.jpg",
      type: "series"
    },
    {
      title: "ICC World Cup 2023",
      description: "Watch all matches live",
      image: "/images/banner3.jpg",
      type: "sports"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [banners.length]);

  return (
    <div className="hero-banner">
      <div 
        className="banner-slide active"
        style={{ backgroundImage: `url(${banners[currentSlide].image})` }}
      >
        <div className="banner-content">
          <h1>{banners[currentSlide].title}</h1>
          <p>{banners[currentSlide].description}</p>
          <div className="banner-actions">
            <button className="play-btn">
              <i className="fas fa-play"></i> Play Now
            </button>
            <button className="info-btn">
              <i className="fas fa-info-circle"></i> More Info
            </button>
          </div>
        </div>
      </div>
      
      <div className="banner-indicators">
        {banners.map((_, index) => (
          <button
            key={index}
            className={`indicator ${index === currentSlide ? 'active' : ''}`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroBanner;