import { useState } from 'react';
import axios from 'axios';

function Create() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [confirmCreate, setConfirmCreate] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!confirmCreate) {
      setMessage('⚠️ Kérlek erősítsd meg a létrehozást!');
      return;
    }

    try {
      setLoading(true);
      setMessage('');
      const response = await axios.post('https://itmp.sulla.hu/users', { name, email });
      setMessage(`✅ Felhasználó sikeresen létrehozva! ID: ${response.data.id || 'N/A'}`);
      setName('');
      setEmail('');
      setConfirmCreate(false);
    } catch (err) {
      setMessage('❌ Hiba történt: ' + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-container">
      <h2>Új felhasználó létrehozása</h2>
      
      <form onSubmit={handleSubmit} className="create-form">
        <div className="form-group">
          <label htmlFor="name">Név:</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Kovács János"
            required
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email cím:</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="user@example.com"
            required
            disabled={loading}
          />
        </div>

        <div className="form-group checkbox-group">
          <label>
            <input
              type="checkbox"
              checked={confirmCreate}
              onChange={(e) => setConfirmCreate(e.target.checked)}
              disabled={loading}
            />
            <span>Biztos? (Megerősítés szükséges)</span>
          </label>
        </div>

        <button type="submit" disabled={loading || !name || !email} className="submit-btn">
          {loading ? 'Létrehozás...' : '➕ Létrehozás'}
        </button>
      </form>

      {message && (
        <div className={message.includes('✅') ? 'success-message' : 'error-message'}>
          {message}
        </div>
      )}
    </div>
  );
}

export default Create;
