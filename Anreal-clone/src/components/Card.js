import React from 'react';
import '../styles/Card.css';

const Card = ({ item, isLarge }) => {
  return (
    <div className={`card ${isLarge ? 'card-large' : ''}`}>
      <div className="card-image">
        <img src={item.image} alt={item.title} />
        <div className="card-overlay">
          <button className="play-btn">
            <i className="fas fa-play"></i>
          </button>
          <div className="card-actions">
            <button className="action-btn">
              <i className="fas fa-plus"></i>
            </button>
            <button className="action-btn">
              <i className="far fa-thumbs-up"></i>
            </button>
          </div>
        </div>
      </div>
      <div className="card-content">
        <h3 className="card-title">{item.title}</h3>
        <p className="card-info">98% Match • 2022 • 2h 30m</p>
        <div className="card-tags">
          <span>Action</span>
          <span>Adventure</span>
          <span>Sci-Fi</span>
        </div>
      </div>
    </div>
  );
};

export default Card;