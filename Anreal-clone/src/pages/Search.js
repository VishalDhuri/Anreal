import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import ContentRow from '../components/ContentRow';

const Search = () => {
  const { searchQuery } = useApp();
  const [results, setResults] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = () => {
      setLoading(true);
      // Simulate API call with timeout
      setTimeout(() => {
        const allContent = {
          movies: [
            { id: 1, title: "Avengers: Endgame", image: "/images/movie1.jpg" },
            { id: 2, title: "Avatar: The Way of Water", image: "/images/movie2.jpg" },
            { id: 3, title: "Top Gun: Maverick", image: "/images/movie3.jpg" }
          ],
          sports: [
            { id: 1, title: "IPL 2023", image: "/images/sports1.jpg" },
            { id: 2, title: "Premier League", image: "/images/sports2.jpg" }
          ],
          kids: [
            { id: 1, title: "Frozen 2", image: "/images/kids1.jpg" },
            { id: 2, title: "Toy Story 4", image: "/images/kids2.jpg" }
          ]
        };

        // Filter results based on search query
        const filteredResults = {};
        Object.keys(allContent).forEach(key => {
          filteredResults[key] = allContent[key].filter(item =>
            item.title.toLowerCase().includes(searchQuery.toLowerCase())
          );
        });

        setResults(filteredResults);
        setLoading(false);
      }, 500);
    };

    if (searchQuery) {
      fetchResults();
    } else {
      setResults({});
      setLoading(false);
    }
  }, [searchQuery]);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Searching...</p>
      </div>
    );
  }

  return (
    <div className="search-page">
      <div className="page-header">
        <h1>Search Results</h1>
        <p>Results for "{searchQuery}"</p>
      </div>

      {!searchQuery ? (
        <div className="no-search-query">
          <i className="fas fa-search"></i>
          <h2>Search for movies, shows, and sports</h2>
          <p>Enter what you're looking for in the search bar</p>
        </div>
      ) : Object.values(results).flat().length === 0 ? (
        <div className="no-results">
          <i className="fas fa-search"></i>
          <h2>No results found for "{searchQuery}"</h2>
          <p>Try different keywords or browse our categories</p>
        </div>
      ) : (
        <>
          {results.movies && results.movies.length > 0 && (
            <ContentRow title="Movies" items={results.movies} />
          )}
          
          {results.sports && results.sports.length > 0 && (
            <ContentRow title="Sports" items={results.sports} />
          )}
          
          {results.kids && results.kids.length > 0 && (
            <ContentRow title="Kids" items={results.kids} />
          )}
        </>
      )}
    </div>
  );
};

export default Search;