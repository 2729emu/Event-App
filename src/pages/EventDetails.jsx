import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getEvents } from '../data/events';

function EventDetails() {
  const { id } = useParams();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadEvent() {
      try {
        const events = await getEvents();
        const selectedEvent = events.find(
          (item) => item.id === Number(id)
        );

        setEvent(selectedEvent || null);
      } catch (err) {
        setError('Could not load event details.');
      } finally {
        setLoading(false);
      }
    }

    loadEvent();
  }, [id]);

  if (loading) return <div className="page">Loading event...</div>;
  if (error) return <div className="page">{error}</div>;

  if (!event) {
    return (
      <div className="page">
        <h1>Event Not Found</h1>
        <Link to="/">Back to Events</Link>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="details-card">
        <span className="event-category">{event.category}</span>

        <h1>{event.title}</h1>

        <p>{event.description}</p>

        <div className="event-info">
          <span>📅 Date: {event.date}</span>
          <span>📍 Location: {event.location}</span>
        </div>

        <Link to="/" className="back-link">
          ← Back to Events
        </Link>
      </div>
    </div>
  );
}

export default EventDetails;