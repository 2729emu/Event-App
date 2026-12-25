import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function CreateEvent() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    category: '',
    date: ''
  });

  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const newErrors = {};

    Object.entries(formData).forEach(([key, value]) => {
      if (!value.trim()) {
        newErrors[key] = 'This field is required';
      }
    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    const newEvent = {
      ...formData,
      id: Date.now()
    };

    const savedEvents = JSON.parse(
      localStorage.getItem('events') || '[]'
    );

    localStorage.setItem(
      'events',
      JSON.stringify([...savedEvents, newEvent])
    );

    navigate('/');
  }

  return (
    <div className="page">
      <h1>Create an Event</h1>
      <p>Share your event with the community.</p>

      <form className="event-form" onSubmit={handleSubmit}>
        <label>Event Title</label>
        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter event title"
        />
        {errors.title && <small>{errors.title}</small>}

        <label>Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Describe your event"
        />
        {errors.description && <small>{errors.description}</small>}

        <label>Location</label>
        <input
          name="location"
          value={formData.location}
          onChange={handleChange}
          placeholder="Enter location"
        />
        {errors.location && <small>{errors.location}</small>}

        <label>Category</label>
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
        >
          <option value="">Select category</option>
          <option value="Technology">Technology</option>
          <option value="Music">Music</option>
          <option value="Education">Education</option>
          <option value="Business">Business</option>
          <option value="Art">Art</option>
          <option value="Community">Community</option>
        </select>
        {errors.category && <small>{errors.category}</small>}

        <label>Date</label>
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
        />
        {errors.date && <small>{errors.date}</small>}

        <button type="submit">Create Event</button>
      </form>
    </div>
  );
}

export default CreateEvent;