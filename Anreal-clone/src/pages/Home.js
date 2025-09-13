import React from 'react';
import HeroBanner from '../components/HeroBanner';
import ContentRow from '../components/ContentRow';
import { useContent } from '../hooks/useContent';

const Home = () => {
  const { content, loading } = useContent();

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading content...</p>
      </div>
    );
  }

  return (
    <div className="home-page">
      <HeroBanner />
      
      <ContentRow 
        title="Trending Now" 
        items={content.banner} 
        isLarge={true}
      />
      
      <ContentRow 
        title="Popular Movies" 
        items={content.movies} 
      />
      
      <ContentRow 
        title="Sports Events" 
        items={content.sports} 
      />
      
      <ContentRow 
        title="Kids Content" 
        items={content.kids} 
      />
      
      <ContentRow 
        title="Recommended For You" 
        items={content.movies.slice(0, 6)} 
      />
    </div>
  );
};

export default Home;