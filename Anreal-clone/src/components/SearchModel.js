import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import '../styles/SearchModal.css';

const SearchModal = () => {
  const { isSearchOpen, setIsSearchOpen, searchQuery, setSearchQuery } = useApp();
  const [searchResults, setSearchResults] = useState([]);
  const [trendingSearches, setTrendingSearches] = useState([
    "Avengers", "Cricket", "Stranger Things", "Money Heist", "IPL"
  ]);

  useEffect(() => {
    if (searchQuery) {
      // Simulate search results
      const results = [
        { id: 1, title: "Avengers: Endgame", type: "movie", image: "/images/movie1.jpg" },
        { id: 2, title: "Avengers: Infinity War", type: "movie", image: "/images/movie2.jpg" },
        { id: 3, title: "The Avengers", type: "movie", image: "/images/movie3.jpg" }
      ].filter(item => 
        item.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
      
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  const closeModal = () => {
    setIsSearchOpen(false);
    setSearchQuery("");
  };

  if (!isSearchOpen) return null;

  return (
    <div className="search-modal-overlay" onClick={closeModal}>
      <div className="search-modal" onClick={e => e.stopPropagation()}>
        <div className="search-header">
          <div className="search-input-container">
            <i className="fas fa-search"></i>
            <input
              type="text"
              placeholder="Search for movies, shows, sports..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
            />
            {searchQuery && (
              <button 
                className="clear-search"
                onClick={() => setSearchQuery("")}
              >
                <i className="fas fa-times"></i>
              </button>
            )}
          </div>
          <button className="close-search" onClick={closeModal}>
            Cancel
          </button>
        </div>
        
        <div className="search-content">
          {searchQuery ? (
            searchResults.length > 0 ? (
              <div className="search-results">
                <h3>Search Results</h3>
                <div className="results-grid">
                  {searchResults.map(item => (
                    <div key={item.id} className="search-result-item">
                      <img src={item.image} alt={item.title} />
                      <div className="result-info">
                        <h4>{item.title}</h4>
                        <p>{item.type}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="no-results">
                <i className="fas fa-search"></i>
                <h3>No results found for "{searchQuery}"</h3>
                <p>Try different keywords or browse our categories</p>
              </div>
            )
          ) : (
            <div className="trending-searches">
              <h3>Trending Searches</h3>
              <div className="trending-tags">
                {trendingSearches.map((tag, index) => (
                  <button 
                    key={index}
                    className="trending-tag"
                    onClick={() => setSearchQuery(tag)}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchModal;