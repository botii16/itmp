import { useState, useEffect } from 'react';
import axios from 'axios';

function List() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState(''); // 'view', 'edit', 'delete'

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await axios.get('https://itmp.sulla.hu/users');
      setUsers(response.data);
      setError(null);
    } catch (err) {
      setError('Hiba történt a felhasználók betöltésekor: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleView = (user) => {
    setSelectedUser(user);
    setModalType('view');
    setShowModal(true);
  };

  const handleEdit = (user) => {
    setSelectedUser(user);
    setModalType('edit');
    setShowModal(true);
  };

  const handleDelete = async (user) => {
    if (window.confirm(`Biztosan törölni szeretnéd ezt a felhasználót?\nID: ${user.id}\nEmail: ${user.email}`)) {
      try {
        await axios.delete(`https://itmp.sulla.hu/users/${user.id}`);
        alert('✅ Felhasználó sikeresen törölve!');
        fetchUsers();
      } catch (err) {
        alert('❌ Hiba történt a törlés során: ' + err.message);
      }
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newName = formData.get('name');
    const newEmail = formData.get('email');
    
    try {
      await axios.put(`https://itmp.sulla.hu/users/${selectedUser.id}`, {
        name: newName,
        email: newEmail
      }, {
        headers: {
          'Content-Type': 'application/json'
        }
      });
      alert('✅ Felhasználó sikeresen módosítva!');
      setShowModal(false);
      fetchUsers();
    } catch (err) {
      console.error('Hiba részletei:', err.response?.data);
      alert('❌ Hiba történt a módosítás során: ' + (err.response?.data?.message || err.message));
    }
  };

  if (loading) return <div className="loading">Betöltés...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <>
      <div className="list-container">
        <h2>Felhasználók listája</h2>
        <button onClick={fetchUsers} className="refresh-btn">🔄 Frissítés</button>
        
        <div className="users-grid">
          {users.map((user) => (
            <div key={user.id} className="user-card">
              <div className="user-card-content">
                <div className="user-icon">
                  {user.email ? '📧' : '👤'}
                </div>
                <div className="user-info">
                  <div><strong>ID:</strong> {user.id}</div>
                  <div><strong>Név:</strong> {user.name || 'Nincs megadva'}</div>
                  <div><strong>Email:</strong> {user.email || 'Nincs megadva'}</div>
                </div>
              </div>
              <div className="user-card-actions">
                <button className="action-btn view-btn" onClick={() => handleView(user)} title="Megtekintés">👁️</button>
                <button className="action-btn edit-btn" onClick={() => handleEdit(user)} title="Szerkesztés">✏️</button>
                <button className="action-btn delete-btn" onClick={() => handleDelete(user)} title="Törlés">🗑️</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
            
            {modalType === 'view' && selectedUser && (
              <div className="modal-view">
                <h3>Felhasználó részletei</h3>
                <div className="user-details-modal">
                  <div className="user-icon large">📧</div>
                  <p><strong>ID:</strong> {selectedUser.id}</p>
                  <p><strong>Név:</strong> {selectedUser.name || 'Nincs megadva'}</p>
                  <p><strong>Email:</strong> {selectedUser.email}</p>
                </div>
              </div>
            )}

            {modalType === 'edit' && selectedUser && (
              <div className="modal-edit">
                <h3>Felhasználó szerkesztése</h3>
                <form onSubmit={handleUpdate}>
                  <div className="form-group">
                    <label>ID: {selectedUser.id}</label>
                  </div>
                  <div className="form-group">
                    <label htmlFor="name">Név:</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      defaultValue={selectedUser.name || ''}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email cím:</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      defaultValue={selectedUser.email}
                      required
                    />
                  </div>
                  <button type="submit" className="submit-btn">✏️ Módosítás</button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default List;
