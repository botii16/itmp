import { useState } from 'react';
import axios from 'axios';

function Mod() {
  const [id, setId] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setMessage('');
      await axios.put(`https://itmp.sulla.hu/users/${id}`, { name, email }, {
        headers: {
          'Content-Type': 'application/json'
        }
      });
      setMessage(`✅ Felhasználó (ID: ${id}) sikeresen módosítva!`);
      setId('');
      setName('');
      setEmail('');
    } catch (err) {
      setMessage('❌ Hiba történt: ' + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mod-container">
      <h2>Felhasználó módosítása</h2>
      
      <form onSubmit={handleSubmit} className="mod-form">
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

        <div className="form-group">
          <label htmlFor="name">Új név:</label>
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
          <label htmlFor="email">Új email cím:</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="newemail@example.com"
            required
            disabled={loading}
          />
        </div>

        <button type="submit" disabled={loading || !id || !name || !email} className="submit-btn">
          {loading ? 'Módosítás...' : '✏️ Módosítás'}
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

export default Mod;
