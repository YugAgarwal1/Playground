const BASE_URL = 'https://v3.football.api-sports.io/';
const API_KEY = import.meta.env.VITE_FOOTBALL_API_KEY; 

export const fetchFootballData = async (endpoint) => {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'GET',
      headers: {
        'x-apisports-key': API_KEY
      }
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
    
  } catch (error) {
    console.error('Football API Error:', error);
    throw error;
  }
};

// Example usage:
// fetchFootballData('leagues')
//   .then(data => console.log(data))
//   .catch(err => console.error(err));

// For React components:
// const [data, setData] = useState(null);
// const [loading, setLoading] = useState(true);
// const [error, setError] = useState(null);

// useEffect(() => {
//   fetchFootballData('leagues')
//     .then(data => {
//       setData(data);
//       setLoading(false);
//     })
//     .catch(err => {
//       setError(err.message);
//       setLoading(false);
//     });
// }, []);
