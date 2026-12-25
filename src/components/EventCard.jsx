import React from 'react';
import { Link } from 'react-router-dom';

function EventCard({ event }) {
  return (
    <Link to={`/events/${event.id}`} className="event-card-link">
      <div className="event-card">
        <div className="event-category">{event.category}</div>

        <div className="event-content">
          <h3>{event.title}</h3>
          <p>{event.description}</p>

          <div className="event-info">
            <span>Date:{event.date}</span>
            <span>Location:{event.location}</span>
          </div>

          <p className="view-details">View Details →</p>
        </div>
      </div>
    </Link>
  );
}

export default EventCard;