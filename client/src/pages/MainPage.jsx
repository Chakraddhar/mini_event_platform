import React, { useEffect, useState } from "react";
import EventCard from "../components/EventCard";
import api from "../api";
import "../index.css";

function MainPage() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const res = await api.get("/events");
      setEvents(res.data);
    } catch (err) {
      console.error("Failed to fetch events", err);
    }
  };

  const handleRSVP = async (eventId) => {
    try {
      await api.post(`/rsvp/${eventId}`);
      alert("RSVP successful!");
      fetchEvents();
    } catch (err) {
      alert(err.response?.data?.message || "RSVP failed");
    }
  };

  return (
    <div>
      <header>
        <h1>Mini Event Platform</h1>
        <nav>
          <a href="/login">Login</a>
        </nav>
      </header>

      <main className="event-grid">
        {events.length === 0 ? (
          <p>No events available</p>
        ) : (
          events.map((event) => (
            <EventCard key={event._id} event={event} onRSVP={handleRSVP} />
          ))
        )}
      </main>
    </div>
  );
}

export default MainPage;
