import React from "react";

export default function EventCard({ event, onRSVP }) {
  return (
    <div className="event-card">
      <img src={event.image || "https://via.placeholder.com/400x180"} alt={event.title} />
      <div className="event-card-content">
        <h3>{event.title}</h3>
        <p>{event.description}</p>
      </div>
      <div className="event-card-footer">
        <span>{new Date(event.date).toLocaleString()}</span>
        <button onClick={() => onRSVP(event._id)}>RSVP</button>
      </div>
    </div>
  );
}
