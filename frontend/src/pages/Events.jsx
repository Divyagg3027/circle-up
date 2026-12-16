
import { useState } from "react";

function Events() {
    const [eventName, setEventName] = useState("");
    const [eventDate, setEventDate] = useState("");
    const [eventLocation, setEventLocation] = useState("");

    const [events, setEvents] = useState([]);

    function handleAddEvent() {
        if (!eventName || !eventDate || !eventLocation) {
            alert("Please fill all the fields");
        } else {
            const newEvent = {
                name: eventName,
                date: eventDate,
                location: eventLocation
            };

            setEvents([...events, newEvent]);

            setEventName("");
            setEventDate("");
            setEventLocation("");
        }
    }

    return (
        <div>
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

            {events.map((event, index) => (
                <div key={index}>
                    <h3>{event.name}</h3>
                    <p>Date: {event.date}</p>
                    <p>Location: {event.location}</p>
                </div>
            ))}
        </div>
    );
}

export default Events;
