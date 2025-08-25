import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Axioms = () => {
  const [articles, setArticles] = useState([]);       // List of articles
  const [page, setPage] = useState(0);                // Current page
  const [searchTerm, setSearchTerm] = useState('');   // Search input
  const [isLoading, setIsLoading] = useState(false);  // Loading indicator

  // Function to fetch articles from API
  const fetchArticles = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get('https://hn.algolia.com/api/v1/search', {
        params: {
          query: searchTerm,
          page: page,
        },
      });
      // Append new articles to the existing ones
      setArticles(prev => [...prev, ...response.data.hits]);
    } catch (error) {
      console.error('Error fetching articles:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch articles when component mounts or when page changes
  useEffect(() => {
    fetchArticles();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  // Handle user search input
  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    setPage(0);
    setArticles([]); // Reset articles before fetching new search
  };

  // Load more articles (pagination)
  const loadMore = () => {
    setPage(prev => prev + 1);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h2>🔍 Hacker News Search</h2>
      <input
        type="text"
        placeholder="Search articles..."
        onChange={handleSearch}
        style={{ padding: '8px', width: '300px' }}
      />

      {isLoading && <p>Loading...</p>}

      <ul>
        {articles.map(article => (
          <li key={article.objectID}>
            <a href={article.url} target="_blank" rel="noopener noreferrer">
              {article.title || 'No Title'}
            </a>
          </li>
        ))}
      </ul>

      <button onClick={loadMore} style={{ padding: '10px 20px' }}>
        Load More
      </button>
    </div>
  );
};

export default Axioms;
