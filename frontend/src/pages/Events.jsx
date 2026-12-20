
import { useState } from "react";
import { Link } from "react-router-dom";
import { useCircleUp } from "../context/CircleUpContext";

function Events() {
    const { events, setEvents } = useCircleUp();

    const [eventName, setEventName] = useState("");
    const [eventDate, setEventDate] = useState("");
    const [eventLocation, setEventLocation] = useState("");

    function handleAddEvent(e) {
        e.preventDefault();

        if (!eventName.trim() || !eventDate) {
            alert("Please enter the event name and date.");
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
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this event?"
        );

        if (confirmDelete) {
            setEvents((previousEvents) =>
                previousEvents.filter((event) => event.id !== id)
            );
        }
    }

    return (
        <div className="min-h-screen bg-orange-50 text-gray-900">

            {/* Header */}
            <header className="bg-orange-900 px-6 py-5 text-white shadow-md">
                <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
                    <h1 className="text-2xl font-bold">
                        CircleUp
                    </h1>

                    <nav className="flex flex-wrap gap-4 text-sm font-medium">
                        <Link to="/dashboard" className="hover:text-orange-300">Dashboard</Link>
                        <Link to="/groups" className="hover:text-orange-300">Groups</Link>
                        <Link to="/friends" className="hover:text-orange-300">Friends</Link>
                        <Link to="/expenses" className="hover:text-orange-300">Expenses</Link>
                        <Link to="/events" className="text-orange-300">Events</Link>
                        <Link to="/settings" className="hover:text-orange-300">Settings</Link>
                    </nav>
                </div>
            </header>

            <main className="mx-auto max-w-7xl px-6 py-10">

                {/* Heading */}
                <div className="mb-8">
                    <h2 className="text-3xl font-bold text-orange-950">
                        Events Calendar
                    </h2>

                    <p className="mt-2 text-gray-600">
                        Plan meetups, trips, parties and memorable moments with friends.
                    </p>
                </div>

                {/* Event summary */}
                <div className="mb-8 rounded-2xl bg-orange-800 p-7 text-white shadow-lg">
                    <p className="text-sm font-medium text-orange-100">
                        Total Events
                    </p>

                    <h3 className="mt-2 text-4xl font-bold">
                        {events.length}
                    </h3>

                    <p className="mt-2 text-sm text-orange-100">
                        Events created in CircleUp
                    </p>
                </div>

                <div className="grid gap-8 lg:grid-cols-3">

                    {/* Add event form */}
                    <section className="rounded-2xl border border-orange-100 bg-white p-6 shadow-sm">
                        <h3 className="mb-5 text-xl font-bold text-orange-950">
                            Create New Event
                        </h3>

                        <form onSubmit={handleAddEvent} className="space-y-4">

                            <div>
                                <label className="mb-1 block text-sm font-semibold text-gray-700">
                                    Event Name
                                </label>

                                <input
                                    type="text"
                                    value={eventName}
                                    onChange={(e) => setEventName(e.target.value)}
                                    placeholder="e.g. Weekend Trip"
                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none focus:border-orange-600 focus:ring-2 focus:ring-orange-100"
                                    required
                                />
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-semibold text-gray-700">
                                    Event Date
                                </label>

                                <input
                                    type="date"
                                    value={eventDate}
                                    onChange={(e) => setEventDate(e.target.value)}
                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none focus:border-orange-600 focus:ring-2 focus:ring-orange-100"
                                    required
                                />
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-semibold text-gray-700">
                                    Location
                                </label>

                                <input
                                    type="text"
                                    value={eventLocation}
                                    onChange={(e) => setEventLocation(e.target.value)}
                                    placeholder="e.g. Chennai"
                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none focus:border-orange-600 focus:ring-2 focus:ring-orange-100"
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full rounded-lg bg-orange-700 px-5 py-3 font-semibold text-white transition hover:bg-orange-800"
                            >
                                + Create Event
                            </button>
                        </form>
                    </section>

                    {/* Events list */}
                    <section className="rounded-2xl border border-orange-100 bg-white p-6 shadow-sm lg:col-span-2">

                        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                            <h3 className="text-xl font-bold text-orange-950">
                                Upcoming Events
                            </h3>

                            <span className="rounded-full bg-orange-100 px-3 py-1 text-sm font-semibold text-orange-800">
                                {events.length} Events
                            </span>
                        </div>

                        {events.length === 0 ? (
                            <div className="rounded-xl bg-orange-50 py-12 text-center">
                                <p className="text-lg font-semibold text-gray-800">
                                    No events created yet
                                </p>

                                <p className="mt-2 text-sm text-gray-600">
                                    Create your first event using the form.
                                </p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {events.map((event) => (
                                    <div
                                        key={event.id}
                                        className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-gray-200 p-5 transition hover:border-orange-300 hover:bg-orange-50"
                                    >
                                        <div>
                                            <h4 className="text-lg font-bold text-gray-900">
                                                {event.name}
                                            </h4>

                                            <p className="mt-1 text-sm text-gray-600">
                                                Date: {event.date}
                                            </p>

                                            {event.location && (
                                                <p className="mt-1 text-sm text-gray-600">
                                                    Location: {event.location}
                                                </p>
                                            )}
                                        </div>

                                        <button
                                            onClick={() => handleDeleteEvent(event.id)}
                                            className="rounded-lg bg-red-100 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-200"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>
                </div>
            </main>
        </div>
    );
}

export default Events;
