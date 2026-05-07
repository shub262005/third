import { useState, useEffect } from 'react';
import './App.css';

function App() {
  // State variables to hold users, loading status, and error message
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fetch user data from the API when component mounts
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((response) => {
        // Check if the response is successful
        if (!response.ok) {
          throw new Error('Failed to fetch data');
        }
        return response.json();
      })
      .then((data) => {
        // Update state with fetched data
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        // Handle any errors that occur during fetching
        setError(err.message);
        setLoading(false);
      });
  }, []); // Empty dependency array means this runs once on mount

  return (
    <div className="app-container">
      <h1 className="title">User Directory</h1>
      
      {/* Show loading message */}
      {loading && <p className="loading">Loading users...</p>}
      
      {/* Show error message if fetching fails */}
      {error && <p className="error">Error: {error}</p>}
      
      {/* Display user cards if data is successfully loaded */}
      {!loading && !error && (
        <div className="card-grid">
          {users.map((user) => (
            <div className="card" key={user.id}>
              <h2 className="card-title">{user.name}</h2>
              <div className="card-info">
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>Phone:</strong> {user.phone}</p>
                <p><strong>Website:</strong> {user.website}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
