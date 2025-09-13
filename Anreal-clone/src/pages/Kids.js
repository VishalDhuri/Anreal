import React from 'react';
import ContentRow from '../components/ContentRow';
import { useContent } from '../hooks/useContent';

const Kids = () => {
  const { content, loading } = useContent('kids');

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading kids content...</p>
      </div>
    );
  }

  return (
    <div className="category-page kids-page">
      <div className="page-header">
        <h1>Kids</h1>
        <p>Fun and educational content for children</p>
      </div>
      
      <ContentRow 
        title="Popular Cartoons" 
        items={content} 
        isLarge={true}
      />
      
      <ContentRow 
        title="Educational Shows" 
        items={[
          { id: 1, title: "Science Adventures", image: "/images/kids1.jpg" },
          { id: 2, title: "Math Magic", image: "/images/kids2.jpg" },
          { id: 3, title: "Nature Explorers", image: "/images/kids1.jpg" },
          { id: 4, title: "History Heroes", image: "/images/kids2.jpg" }
        ]} 
      />
      
      <ContentRow 
        title="Animated Movies" 
        items={[
          { id: 1, title: "Frozen 2", image: "/images/kids1.jpg" },
          { id: 2, title: "Toy Story 4", image: "/images/kids2.jpg" },
          { id: 3, title: "The Lion King", image: "/images/kids1.jpg" },
          { id: 4, title: "Finding Nemo", image: "/images/kids2.jpg" }
        ]} 
      />
      
      <ContentRow 
        title="Learning Videos" 
        items={[
          { id: 1, title: "ABC Songs", image: "/images/kids1.jpg" },
          { id: 2, title: "Number Fun", image: "/images/kids2.jpg" },
          { id: 3, title: "Color World", image: "/images/kids1.jpg" },
          { id: 4, title: "Shape Adventure", image: "/images/kids2.jpg" }
        ]} 
      />
    </div>
  );
};

export default Kids;