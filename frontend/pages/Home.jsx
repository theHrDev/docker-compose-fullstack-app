
import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
const API_URL = import.meta.env.VITE_API_URL;

export default function Home() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchEvents() {
      try {
        const res = await axios.get(
          `${API_URL}/events`
        );
        setEvents(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load events");
      } finally {
        setLoading(false);
      }
    }

    fetchEvents();
  }, []);

  if (loading) {
    return <p>Loading events...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>All Events</h1>
      <p>List of events</p>

      {events.length === 0 ? (
        <p>No events available</p>
      ) : (
        events.map((event) => (
          <div
            key={event._id}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              marginBottom: "10px",
              borderRadius: "8px",
            }}
          >
            <h3>{event.title}</h3>

            <p>
              <strong>Location:</strong> {event.location}
            </p>

            <p>
              <strong>Date:</strong>{" "}
              {new Date(event.date).toLocaleDateString()}
            </p>

            <p>
              <strong>Bookings:</strong>{" "}
              {event.booked} / {event.capacity}
            </p>

            <Link to={`/event/${event._id}`}>
              View Details
            </Link>
          </div>
        ))
      )}
    </div>
  );
}