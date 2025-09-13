import React from 'react';
import ContentRow from '../components/ContentRow';
import { useContent } from '../hooks/useContent';

const Movies = () => {
  const { content, loading } = useContent('movies');

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading movies...</p>
      </div>
    );
  }

  return (
    <div className="category-page">
      <div className="page-header">
        <h1>Movies</h1>
        <p>Discover the latest and greatest movies</p>
      </div>
      
      <ContentRow 
        title="New Releases" 
        items={content.slice(0, 6)} 
      />
      
      <ContentRow 
        title="Action Movies" 
        items={content.slice(2, 8)} 
      />
      
      <ContentRow 
        title="Drama" 
        items={content.slice(4, 10)} 
      />
      
      <ContentRow 
        title="Comedy" 
        items={content.slice(1, 7)} 
      />
    </div>
  );
};

export default Movies;