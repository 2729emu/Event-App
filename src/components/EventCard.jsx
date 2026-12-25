
import React from 'react';

function EventCard({ event }) {
  return (
    <div className="event-card">
      <div className="event-category">
        {event.category}
      </div>

      <div className="event-content">
        <h3>{event.title}</h3>

        <p>{event.description}</p>

        <div className="event-info">
          <span>{event.date}</span>
          <span>{event.location}</span>
        </div>
      </div>
    </div>
  );
}

export default EventCard;
