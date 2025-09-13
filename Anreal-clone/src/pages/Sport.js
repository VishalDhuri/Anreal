import React from 'react';
import ContentRow from '../components/ContentRow';
import { useContent } from '../hooks/useContent';

const Sports = () => {
  const { content, loading } = useContent('sports');

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading sports content...</p>
      </div>
    );
  }

  return (
    <div className="category-page">
      <div className="page-header">
        <h1>Sports</h1>
        <p>Live and upcoming sports events</p>
      </div>
      
      <div className="live-events">
        <h2 className="section-title">Live Now</h2>
        <div className="live-banner">
          <div className="live-indicator">
            <span className="live-dot"></span>
            LIVE
          </div>
          <h3>IPL 2023: Mumbai Indians vs Chennai Super Kings</h3>
          <p>Watch the thrilling match live</p>
          <button className="watch-live-btn">
            <i className="fas fa-play"></i> Watch Live
          </button>
        </div>
      </div>
      
      <ContentRow 
        title="Upcoming Matches" 
        items={content} 
      />
      
      <ContentRow 
        title="Football" 
        items={[
          { id: 1, title: "Premier League", image: "/images/sports1.jpg" },
          { id: 2, title: "Champions League", image: "/images/sports2.jpg" }
        ]} 
      />
      
      <ContentRow 
        title="Cricket" 
        items={[
          { id: 1, title: "ICC World Cup", image: "/images/sports1.jpg" },
          { id: 2, title: "T20 Series", image: "/images/sports2.jpg" }
        ]} 
      />
    </div>
  );
};

export default Sports;