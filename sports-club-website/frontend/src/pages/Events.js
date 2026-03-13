import React from 'react';

function Events({ events, loading, onRefresh }) {
  return (
    <div className="container">
      <h2 style={{ marginTop: '2rem', marginBottom: '2rem' }}>Upcoming Events</h2>
      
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
        Refresh Events
      </button>

      {loading ? (
        <div className="loading">Loading events...</div>
      ) : events.length === 0 ? (
        <p style={{ textAlign: 'center', fontSize: '1.1rem' }}>No events scheduled yet.</p>
      ) : (
        <div className="cards-container">
          {events.map((event) => (
            <div key={event._id} className="card">
              <h3>{event.title}</h3>
              <p><strong>Date:</strong> {new Date(event.date).toLocaleDateString()}</p>
              <p><strong>Time:</strong> {event.time}</p>
              <p><strong>Location:</strong> {event.location}</p>
              <p>{event.description}</p>
              <p><strong>Type:</strong> {event.type}</p>
              <button
                style={{
                  padding: '0.5rem 1rem',
                  backgroundColor: '#667eea',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Register
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Events;
