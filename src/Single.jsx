import { useState } from 'react';
import axios from 'axios';

function Single() {
  const [id, setId] = useState('');
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError('');
      setUser(null);
      const response = await axios.get(`https://itmp.sulla.hu/users/${id}`);
      setUser(response.data);
    } catch (err) {
      setError('Felhasználó nem található vagy hiba történt: ' + err.message);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="single-container">
      <h2>Felhasználó keresése ID alapján</h2>
      
      <form onSubmit={handleSearch} className="single-form">
        <div className="form-group">
          <label htmlFor="id">Felhasználó ID:</label>
          <input
            type="number"
            id="id"
            value={id}
            onChange={(e) => setId(e.target.value)}
            placeholder="1"
            required
            disabled={loading}
          />
        </div>

        <button type="submit" disabled={loading || !id} className="submit-btn">
          {loading ? 'Keresés...' : 'Keresés'}
        </button>
      </form>

      {error && <div className="error-message">{error}</div>}

      {user && (
        <div className="user-details">
          <h3>Felhasználó részletei:</h3>
          <div className="user-card large">
            <div className="user-icon large">
              {user.email ? '📧' : '👤'}
            </div>
            <div className="user-info">
              <p><strong>ID:</strong> {user.id}</p>
              <p><strong>Név:</strong> {user.name || 'Nincs megadva'}</p>
              <p><strong>Email:</strong> {user.email || 'Nincs megadva'}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Single;
