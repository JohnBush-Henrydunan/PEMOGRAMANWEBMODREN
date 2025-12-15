import React, { useState, useEffect } from 'react';

const DataFetchingDemo = () => {
  const [userId, setUserId] = useState(1);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [userDetail, setUserDetail] = useState(null); // untuk detail user yang dipilih

  // Effect untuk fetch matching semua users (sekali saat mount)
  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);

      // Simulasi API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Data dummy users
      const dummyUsers = [
        { id: 1, name: 'John Doe', email: 'john@example.com' },
        { id: 2, name: 'Bob Johnson', email: 'bob@example.com' },
        { id: 3, name: 'Alice Smith', email: 'alice@example.com' },
      ];

      setUsers(dummyUsers);
    } catch (err) {
      console.error('Error fetching users:', err);
      setError('Error fetching user data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []); // Empty Dependency - hanya sekali saat mount

  // ---

  // Effect untuk fetching user detail berdasarkan userId
  const fetchUserDetail = async (id) => {
    if (!id) return;

    try {
      setLoading(true);
      setError(null);

      // Simulasi API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Data dummy detail (mengambil data detail yang cocok dengan id)
      const dummyUserDetail = {
        id: id,
        name: `User ${id} Detail`,
        email: `detail${id}@example.com`,
        phone: `+62 8xx xxxx ${id}`,
        address: `Jl. Demo Jakarta, ${id}`,
      };

      setUserDetail(dummyUserDetail);
    } catch (err) {
      console.error('Error fetching user detail:', err);
      setError('Error fetching user detail.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserDetail(userId);
  }, [userId]); // Dependency: userId akan re-fetch ketika userId berubah

  const handleUserChange = (event) => {
    setUserId(parseInt(event.target.value));
  };

  // ---

  return (
    <div className="data-fetching-demo">
      <h2 style={{color: '#4e9a06'}}>Demo Data Fetching dengan useEffect</h2>

      {/* Tampilan Loading dan Error */}
      {(loading && users.length === 0) && (
        <div className="loading">
          <p>Loading...</p>
          <div className="spinner"></div> {/* Asumsi ada CSS untuk spinner */}
        </div>
      )}

      {error && (
        <div className="error-message">
          <p>Error: {error}</p>
        </div>
      )}

      {/* Konten Utama */}
      {!loading && users.length > 0 && (
        <div className="user-section">
          <h3>Daftar Users</h3>
          <div className="user-list">
            {users.map(user => (
              <div key={user.id} className={`user-card ${user.id === userId ? 'selected' : ''}`} onClick={() => setUserId(user.id)} style={{cursor: 'pointer', padding: '10px', margin: '5px 0', border: '1px solid #ccc', borderRadius: '5px', backgroundColor: user.id === userId ? '#e6f7ff' : 'white'}}>
                <p><strong>{user.name}</strong></p>
                <p><small>{user.email}</small></p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* User Detail Section */}
      <div className="user-detail-section" style={{marginTop: '20px', padding: '15px', border: '1px solid #ddd', borderRadius: '5px', backgroundColor: '#f9f9f9'}}>
        <h3>Detail User</h3>
        <div className="user-selector" style={{marginBottom: '15px'}}>
          <label>Pilih User ID: </label>
          <select value={userId} onChange={handleUserChange} style={{padding: '5px', borderRadius: '3px'}}>
            {[1, 2, 3].map(id => (
              <option key={id} value={id}>
                User {id}
              </option>
            ))}
          </select>
        </div>

        {userDetail && (
          <div className="user-detail-card">
            <p><strong>Nama:</strong> {userDetail.name}</p>
            <p><strong>Email:</strong> {userDetail.email}</p>
            <p><strong>Phone:</strong> {userDetail.phone}</p>
            <p><strong>Address:</strong> {userDetail.address}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DataFetchingDemo;