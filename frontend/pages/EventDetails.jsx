
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;
export default function EventDetails() {
  const { id } = useParams();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchEvent() {
      try {
        const res = await axios.get(`${API_URL}/events/${id}`);
        setEvent(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load event");
      } finally {
        setLoading(false);
      }
    }

    fetchEvent();
  }, [id]);

  // Book event
  async function bookEvent() {
    try {
      await API.post("/bookings", {
        userName: "Taye",
        eventId: id,
      });

      setMessage("Booking successful!");

      // Update UI instantly
      setEvent((prev) => ({
        ...prev,
        booked: prev.booked + 1,
      }));

    } catch (err) {
      console.error(err);
      setMessage(
        err.response?.data?.message || "Booking failed"
      );
    }
  }

  // Loading state
  if (loading) {
    return <p>Loading event...</p>;
  }

  // Error state
  if (error) {
    return <p>{error}</p>;
  }

  // Not found
  if (!event) {
    return <p>Event not found</p>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>{event.title}</h2>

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

      <button
        onClick={bookEvent}
        disabled={event.booked >= event.capacity}
        style={{
          padding: "10px",
          marginTop: "10px",
          cursor:
            event.booked >= event.capacity
              ? "not-allowed"
              : "pointer",
        }}
      >
        {event.booked >= event.capacity
          ? "Event Full"
          : "Book Event"}
      </button>

      {message && (
        <p style={{ marginTop: "10px", color: "green" }}>
          {message}
        </p>
      )}
    </div>
  );
}