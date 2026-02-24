import { useState, useEffect } from 'react';

const BASE_URL = 'https://api.cricapi.com/v1/';
const API_KEY = 'c54b60a3-a6b9-48e6-abe0-ad17b0a075a9';

export const useFetch = (endpoint) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const url = `${BASE_URL}${endpoint}`;

        const response = await fetch(url);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (endpoint) {
      fetchData();
    }
  }, [endpoint]);

  return { data, loading, error };
};

// Custom hook for cricket API with common endpoints
export const useCricketAPI = (endpoint) => {
  return useFetch(endpoint);
};

// Example usage:
// const { data, loading, error } = useCricketAPI('series');
// const { data, loading, error } = useCricketAPI('matches');
