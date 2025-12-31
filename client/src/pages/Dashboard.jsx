import React, { useEffect, useState } from "react";
import EventCard from "../components/EventCard";
import api from "../api";
import "../index.css";

export default function Dashboard() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const res = await api.get("/events");
      setEvents(res.data);
    } catch (err) {
      console.error(err);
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
    <div className="dashboard-container" style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <div className="hero">
        <h2>Welcome to Mini Event Platform</h2>
      </div>

      <main className="event-grid" style={{ flex: 1 }}>
        {events.length === 0 ? (
          <div className="no-events">
            <img
              src="https://cdn-icons-png.flaticon.com/512/4076/4076549.png"
              alt="No events"
              className="no-events-img"
            />
            <h3>No Events Available</h3>
            <p>Looks like there are no upcoming events. Please check back later!</p>
          </div>
        ) : (
          events.map((event) => (
            <EventCard key={event._id} event={event} onRSVP={handleRSVP} />
          ))
        )}
      </main>

      <footer>
        &copy; 2025 Mini Event Platform. All rights reserved.
      </footer>
    </div>
  );
}

