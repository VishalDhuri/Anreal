import React, { useRef } from 'react';
import Card from './Card';
import '../styles/ContentRow.css';

const ContentRow = ({ title, items, isLarge }) => {
  const rowRef = useRef(null);

  const scroll = (direction) => {
    if (rowRef.current) {
      const scrollAmount = 300;
      rowRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="content-row">
      <h2 className="row-title">{title}</h2>
      <div className="row-container">
        <button 
          className="scroll-btn scroll-left"
          onClick={() => scroll('left')}
        >
          <i className="fas fa-chevron-left"></i>
        </button>
        
        <div className="row-content" ref={rowRef}>
          {items.map(item => (
            <Card key={item.id} item={item} isLarge={isLarge} />
          ))}
        </div>
        
        <button 
          className="scroll-btn scroll-right"
          onClick={() => scroll('right')}
        >
          <i className="fas fa-chevron-right"></i>
        </button>
      </div>
    </div>
  );
};

export default ContentRow;