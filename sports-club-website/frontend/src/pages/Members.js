import React from 'react';

function Members({ members, loading, onRefresh }) {
  return (
    <div className="container">
      <h2 style={{ marginTop: '2rem', marginBottom: '2rem' }}>Club Members</h2>
      
      <button 
        onClick={onRefresh}
        style={{
          padding: '0.5rem 1rem',
          marginBottom: '2rem',
          backgroundColor: '#667eea',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        Refresh Members
      </button>

      {loading ? (
        <div className="loading">Loading members...</div>
      ) : members.length === 0 ? (
        <p style={{ textAlign: 'center', fontSize: '1.1rem' }}>No members found.</p>
      ) : (
        <div className="cards-container">
          {members.map((member) => (
            <div key={member._id} className="card">
              <h3>{member.name}</h3>
              <p><strong>Email:</strong> {member.email}</p>
              <p><strong>Phone:</strong> {member.phone}</p>
              <p><strong>Sports:</strong> {member.sports.join(', ')}</p>
              <p><strong>Joined:</strong> {new Date(member.joinDate).toLocaleDateString()}</p>
              <p><strong>Membership:</strong> {member.membershipStatus}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Members;
