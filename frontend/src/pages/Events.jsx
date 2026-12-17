
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Events() {
    const [eventName, setEventName] = useState("");
    const [eventDate, setEventDate] = useState("");
    const [eventLocation, setEventLocation] = useState("");
    const [events, setEvents] = useState([]);

    const navigate = useNavigate();

    function handleAddEvent() {
        if (
            eventName.trim() === "" ||
            eventDate === "" ||
            eventLocation.trim() === ""
        ) {
            alert("Please fill all the fields");
        } else {
            const newEvent = {
                id: Date.now(),
                name: eventName.trim(),
                date: eventDate,
                location: eventLocation.trim()
            };

            setEvents([...events, newEvent]);

            setEventName("");
            setEventDate("");
            setEventLocation("");
        }
    }

    function handleDeleteEvent(id) {
        const updatedEvents = events.filter(
            (event) => event.id !== id
        );

        setEvents(updatedEvents);
    }

    return (
        <div>
            <button onClick={() => navigate("/dashboard")}>
                Back to Dashboard
            </button>

            <h1>My Events</h1>
            <p>Plan your next meetup with friends!</p>

            <input
                type="text"
                placeholder="Event name"
                value={eventName}
                onChange={(e) => setEventName(e.target.value)}
            />

            <input
                type="date"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
            />

            <input
                type="text"
                placeholder="Event location"
                value={eventLocation}
                onChange={(e) => setEventLocation(e.target.value)}
            />

            <button onClick={handleAddEvent}>
                Create Event
            </button>

            <h2>Upcoming Events</h2>

            {events.length === 0 ? (
                <p>No events created yet.</p>
            ) : (
                events.map((event) => (
                    <div key={event.id}>
                        <h3>{event.name}</h3>
                        <p>Date: {event.date}</p>
                        <p>Location: {event.location}</p>

                        <button
                            onClick={() => handleDeleteEvent(event.id)}
                        >
                            Delete
                        </button>
                    </div>
                ))
            )}
        </div>
    );
}

export default Events;
