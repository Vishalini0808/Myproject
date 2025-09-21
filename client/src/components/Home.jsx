import { useEffect, useState } from 'react';
import axios from 'axios';
import './Auth.css';

export default function Home() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:5000/api/profile', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(res.data.user);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProfile();
  }, []);

  return (
    <div className="card-container">
      <div className="card">
        <h2>Welcome {user?.username || 'User'}!</h2>
        <p>This is the Home page of your app.</p>
      </div>
    </div>
  );
}
