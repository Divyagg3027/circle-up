
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCircleUp } from "../context/CircleUpContext";
import "./Events.css";

function Events() {
    const [eventName, setEventName] = useState("");
    const [eventDate, setEventDate] = useState("");
    const [eventLocation, setEventLocation] = useState("");

    const { events, setEvents } = useCircleUp();
    const navigate = useNavigate();

    function handleAddEvent(e) {
        e.preventDefault();

        if (!eventName.trim() || !eventDate || !eventLocation.trim()) {
            alert("Please fill all the fields");
            return;
        }

        const newEvent = {
            id: Date.now(),
            name: eventName.trim(),
            date: eventDate,
            location: eventLocation.trim()
        };

        setEvents((previousEvents) => [
            ...previousEvents,
            newEvent
        ]);

        setEventName("");
        setEventDate("");
        setEventLocation("");
    }

    function handleDeleteEvent(id) {
        setEvents((previousEvents) =>
            previousEvents.filter((event) => event.id !== id)
        );
    }

    return (
        <div className="events-page">
            <aside className="events-sidebar">
                <h2>CircleUp</h2>
                <nav>
                    <button onClick={() => navigate("/dashboard")}>Dashboard</button>
                    <button onClick={() => navigate("/groups")}>Groups</button>
                    <button onClick={() => navigate("/friends")}>Friends</button>
                    <button onClick={() => navigate("/expenses")}>Expenses</button>
                    <button onClick={() => navigate("/events")}>Events</button>
                    <button onClick={() => navigate("/settings")}>Settings</button>
                </nav>
            </aside>

            <main className="events-content">
                <h1>Manage Events</h1>
                <p>Plan and manage your group events.</p>

                <form className="event-form" onSubmit={handleAddEvent}>
                    <input
                        type="text"
                        placeholder="Event name"
                        value={eventName}
                        onChange={(e) => setEventName(e.target.value)}
                        required
                    />

                    <input
                        type="date"
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                        required
                    />

                    <input
                        type="text"
                        placeholder="Event location"
                        value={eventLocation}
                        onChange={(e) => setEventLocation(e.target.value)}
                        required
                    />

                    <button type="submit">Create Event</button>
                </form>

                <h2>Your Events ({events.length})</h2>

                {events.length === 0 ? (
                    <p>No events created yet.</p>
                ) : (
                    events.map((event) => (
                        <div className="event-card" key={event.id}>
                            <div>
                                <h3>{event.name}</h3>
                                <p>Date: {event.date}</p>
                                <p>Location: {event.location}</p>
                            </div>

                            <button
                                onClick={() => handleDeleteEvent(event.id)}
                            >
                                Delete
                            </button>
                        </div>
                    ))
                )}
            </main>
        </div>
    );
}

export default Events;
