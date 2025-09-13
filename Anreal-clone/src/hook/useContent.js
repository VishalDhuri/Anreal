import { useState, useEffect } from 'react';
import { contentData } from '../data/contentData';

export const useContent = (type = null) => {
  const [content, setContent] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = () => {
      setLoading(true);
      // Simulate API call
      setTimeout(() => {
        if (type) {
          setContent(contentData[type] || []);
        } else {
          setContent(contentData);
        }
        setLoading(false);
      }, 500);
    };

    fetchData();
  }, [type]);

  return { content, loading };
};