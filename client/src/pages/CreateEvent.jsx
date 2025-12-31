import React, { useState } from "react";
import api from "../api";
import "../index.css";

export default function CreateEvent() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    date: "",
    time: "",
    location: "",
    capacity: "",
  });
  const [image, setImage] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("title", form.title);
    data.append("description", form.description);
    data.append("date", `${form.date}T${form.time}`);
    data.append("location", form.location);
    data.append("capacity", form.capacity);
    data.append("image", image); // ⭐ REAL FILE

    try {
      await api.post("/events", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("Event created successfully!");
      window.location.href = "/";
    } catch (err) {
      console.error(err.response?.data);
      alert("Failed to create event");
    }
  };

  return (
    <div className="create-event-container">
      <h2>Create New Event</h2>
      <form className="create-event-form" onSubmit={handleSubmit}>
        <input name="title" placeholder="Title" onChange={handleChange} required />
        <textarea name="description" placeholder="Description" onChange={handleChange} required />
        <input type="date" name="date" onChange={handleChange} required />
        <input type="time" name="time" onChange={handleChange} required />
        <input name="location" placeholder="Location" onChange={handleChange} required />
        <input type="number" name="capacity" placeholder="Capacity" onChange={handleChange} required />
        <input type="file" onChange={(e) => setImage(e.target.files[0])} required />
        <button type="submit">Create Event</button>
      </form>
    </div>
  );
}
