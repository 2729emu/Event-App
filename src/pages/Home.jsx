
import React, { useState, useEffect } from 'react';
import { getEvents } from '../data/events';
import EventCard from '../components/EventCard';

function Home() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadEvents() {
      try {
        const data = await getEvents();
        setEvents(data);
      } catch (err) {
        setError('Something went wrong while loading events.');
      } finally {
        setLoading(false);
      }
    }

    loadEvents();
  }, []);

  if (loading) {
    return <div className="page">Loading events...</div>;
  }

  if (error) {
    return <div className="page">{error}</div>;
  }

  if (events.length === 0) {
    return <div className="page">No events available.</div>;
  }

  return (
    <div className="page">
      <h1>Discover Events</h1>
      <p>Find exciting events happening around you.</p>

      <div className="event-grid">
        {events.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
}

export default Home;
