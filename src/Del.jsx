import { useState } from 'react';
import axios from 'axios';

function Del() {
  const [id, setId] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!confirmDelete) {
      setMessage('Kérlek erősítsd meg a törlést!');
      return;
    }

    try {
      setLoading(true);
      setMessage('');
      await axios.delete(`https://itmp.sulla.hu/users/${id}`);
      setMessage(`Felhasználó (ID: ${id}) sikeresen törölve!`);
      setId('');
      setConfirmDelete(false);
    } catch (err) {
      setMessage('Hiba történt: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="del-container">
      <h2>Felhasználó törlése</h2>
      
      <form onSubmit={handleSubmit} className="del-form">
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

        <div className="form-group checkbox-group">
          <label>
            <input
              type="checkbox"
              checked={confirmDelete}
              onChange={(e) => setConfirmDelete(e.target.checked)}
              disabled={loading}
            />
            <span className="warning-text">Biztos törlöd? (Visszavonhatatlan!)</span>
          </label>
        </div>

        <button 
          type="submit" 
          disabled={loading || !id} 
          className="submit-btn delete-btn"
        >
          {loading ? 'Törlés...' : 'Törlés'}
        </button>
      </form>

      {message && (
        <div className={message.includes('sikeresen törölve') ? 'success-message' : 'error-message'}>
          {message}
        </div>
      )}
    </div>
  );
}

export default Del;
