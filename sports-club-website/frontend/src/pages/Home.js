import React from 'react';

function Home() {
  return (
    <div className="container">
      <div className="hero">
        <h2>Welcome to Our Sports Club</h2>
        <p>Join our community of passionate sports enthusiasts</p>
        <a href="/events" className="btn">Explore Events</a>
      </div>

      <section>
        <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Why Join Us?</h2>
        <div className="cards-container">
          <div className="card">
            <h3>🏆 Professional Coaching</h3>
            <p>Learn from experienced coaches with years of expertise in various sports.</p>
          </div>
          <div className="card">
            <h3>🤝 Community</h3>
            <p>Connect with fellow sports enthusiasts and build lasting friendships.</p>
          </div>
          <div className="card">
            <h3>📅 Regular Events</h3>
            <p>Participate in friendly matches, tournaments, and training sessions.</p>
          </div>
          <div className="card">
            <h3>🎯 Skill Development</h3>
            <p>Improve your athletic skills through structured training programs.</p>
          </div>
          <div className="card">
            <h3>🏅 Competitions</h3>
            <p>Compete in inter-club and inter-state competitions.</p>
          </div>
          <div className="card">
            <h3>🌟 Member Benefits</h3>
            <p>Access to exclusive facilities, discounts, and member-only events.</p>
          </div>
        </div>
      </section>

      <section style={{ marginTop: '3rem', padding: '2rem', backgroundColor: '#f5f5f5', borderRadius: '8px' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>About Us</h2>
        <p>
          Founded in 2010, our sports club has grown into one of the most respected athletic institutions in the region.
          We offer training and participation opportunities across multiple sports including football, cricket, basketball, 
          and tennis. Our mission is to promote sports excellence and foster a healthy, active community.
        </p>
      </section>
    </div>
  );
}

export default Home;
