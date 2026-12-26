
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useCircleUp } from "../context/CircleUpContext";
import { getEvents } from "../services/eventApi";

function Events() {
    const { events, setEvents } = useCircleUp();

    const [eventName, setEventName] = useState("");
    const [date, setDate] = useState("");
    const [location, setLocation] = useState("");
    const [description, setDescription] = useState("");
    const [search, setSearch] = useState("");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Load events from Python backend
    useEffect(() => {
        async function loadEvents() {
            try {
                setLoading(true);
                setError("");

                const data = await getEvents();

                const formattedEvents = data.map((event) => ({
                    id: event.id,
                    name: event.title,
                    date: new Date(event.start_time).toLocaleString(),
                    location: event.location || "",
                    description: event.description || ""
                }));

                setEvents(formattedEvents);
            } catch (error) {
                setError(error.message || "Unable to load events.");
            } finally {
                setLoading(false);
            }
        }

        loadEvents();
    }, [setEvents]);

    // Temporary local event creation
    function handleCreateEvent(e) {
        e.preventDefault();

        if (!eventName.trim() || !date || !location.trim()) {
            alert("Please enter the event name, date and location.");
            return;
        }

        const newEvent = {
            id: Date.now(),
            name: eventName.trim(),
            date,
            location: location.trim(),
            description: description.trim()
        };

        setEvents((previousEvents) => [
            ...previousEvents,
            newEvent
        ]);

        setEventName("");
        setDate("");
        setLocation("");
        setDescription("");
    }

    // Temporary local event deletion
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

    const filteredEvents = events.filter((event) =>
        `${event.name} ${event.location}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    const eventStyles = [
        { icon: "🏖️", color: "from-orange-300 to-amber-100" },
        { icon: "🎂", color: "from-pink-300 to-rose-100" },
        { icon: "🎓", color: "from-yellow-200 to-orange-100" },
        { icon: "🎉", color: "from-red-200 to-orange-100" }
    ];

    return (
        <div className="min-h-screen bg-[#fff8f0] text-gray-800 md:flex">

            {/* Sidebar */}
            <aside className="flex w-full flex-col bg-[#38251e] px-5 py-6 text-white md:sticky md:top-0 md:h-screen md:w-64 md:shrink-0">

                <Link to="/dashboard" className="mb-9 flex items-center gap-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-400 text-xl text-orange-950">
                        ◉
                    </span>

                    <span className="text-2xl font-extrabold">
                        CircleUp
                    </span>
                </Link>

                <p className="mb-3 text-xs font-bold uppercase tracking-widest text-orange-300">
                    Workspace
                </p>

                <nav className="grid grid-cols-3 gap-2 md:flex md:flex-col">
                    {[
                        { name: "Home", icon: "🏠", link: "/dashboard" },
                        { name: "My Groups", icon: "👥", link: "/groups" },
                        { name: "Events", icon: "📅", link: "/events" },
                        { name: "Friends", icon: "🤝", link: "/friends" },
                        { name: "Expenses", icon: "💳", link: "/expenses" },
                        { name: "Settings", icon: "⚙️", link: "/settings" }
                    ].map((item) => (
                        <Link
                            key={item.name}
                            to={item.link}
                            className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                                item.name === "Events"
                                    ? "bg-orange-400 text-orange-950"
                                    : "text-orange-100 hover:bg-white/10"
                            }`}
                        >
                            <span>{item.icon}</span>
                            {item.name}
                        </Link>
                    ))}
                </nav>

                <div className="mt-auto hidden rounded-2xl border border-orange-300/20 bg-orange-300/10 p-5 md:block">
                    <div className="text-3xl">🌅</div>

                    <h3 className="mt-3 font-bold text-orange-300">
                        Make Memories
                    </h3>

                    <p className="mt-2 text-xs leading-5 text-orange-100">
                        Plan exciting moments and enjoy every celebration together.
                    </p>
                </div>
            </aside>

            {/* Main content */}
            <main className="min-w-0 flex-1 px-5 py-6 sm:px-8 lg:px-10">

                {/* Top bar */}
                <div className="mb-8 flex flex-wrap items-center justify-between gap-4">

                    <input
                        type="search"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search events or locations..."
                        className="w-full max-w-xl rounded-full border border-orange-100 bg-white px-5 py-3 text-sm text-gray-800 shadow-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                    />

                    <Link
                        to="/settings"
                        className="flex h-11 w-11 items-center justify-center rounded-full bg-orange-200 font-bold text-orange-900"
                    >
                        D
                    </Link>
                </div>

                {/* Heading */}
                <section className="mb-8">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-700">
                        PLANS AND CELEBRATIONS
                    </p>

                    <h1 className="mt-2 text-3xl font-extrabold text-[#38251e]">
                        Events & Experiences
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        Turn ordinary days into unforgettable memories.
                    </p>
                </section>

                {/* Welcome banner */}
                <section className="relative mb-9 overflow-hidden rounded-3xl bg-gradient-to-r from-orange-600 via-orange-500 to-rose-500 p-8 text-white shadow-lg sm:p-10">

                    <div className="relative z-10 max-w-lg">
                        <span className="rounded-full bg-white/20 px-4 py-2 text-xs font-bold tracking-wider">
                            LET'S MAKE IT HAPPEN
                        </span>

                        <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">
                            Good Times Start Together! 🌴
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-orange-50">
                            Organise trips, birthdays, get-togethers and
                            special occasions with your favourite people.
                        </p>

                        <a
                            href="#create-event"
                            className="mt-6 inline-block rounded-full bg-white px-6 py-3 text-sm font-bold text-orange-800 transition hover:bg-orange-100"
                        >
                            + Plan an Event
                        </a>
                    </div>

                    <div className="pointer-events-none absolute -right-12 -top-16 h-64 w-64 rounded-full border-[35px] border-white/10" />

                    <div className="absolute bottom-4 right-10 hidden text-7xl sm:block">
                        🎊
                    </div>
                </section>

                {/* Event summary */}
                <section className="mb-9 grid grid-cols-2 gap-4">

                    <div className="rounded-2xl border border-orange-100 bg-white p-5 shadow-sm">
                        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-xl">
                            🎉
                        </div>

                        <p className="text-sm text-gray-500">
                            Total Events
                        </p>

                        <h3 className="mt-2 text-3xl font-extrabold text-[#38251e]">
                            {events.length}
                        </h3>
                    </div>

                    <div className="rounded-2xl border border-orange-100 bg-white p-5 shadow-sm">
                        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-rose-100 text-xl">
                            📍
                        </div>

                        <p className="text-sm text-gray-500">
                            Planned Locations
                        </p>

                        <h3 className="mt-2 text-3xl font-extrabold text-[#38251e]">
                            {new Set(events.map((event) => event.location).filter(Boolean)).size}
                        </h3>
                    </div>
                </section>

                <div className="grid items-start gap-8 xl:grid-cols-3">

                    {/* Create event form */}
                    <section
                        id="create-event"
                        className="rounded-2xl border border-orange-100 bg-white p-6 shadow-sm"
                    >

                        <div className="mb-6 flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100 text-2xl">
                                🗓️
                            </div>

                            <div>
                                <h2 className="font-extrabold text-[#38251e]">
                                    Create an Event
                                </h2>

                                <p className="text-xs text-gray-500">
                                    Plan your next experience
                                </p>
                            </div>
                        </div>

                        <form onSubmit={handleCreateEvent} className="space-y-4">

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Event Name
                                </label>

                                <input
                                    type="text"
                                    value={eventName}
                                    onChange={(e) => setEventName(e.target.value)}
                                    placeholder="e.g. Weekend Trip"
                                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                                    required
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Event Date
                                </label>

                                <input
                                    type="date"
                                    value={date}
                                    onChange={(e) => setDate(e.target.value)}
                                    min={new Date().toISOString().split("T")[0]}
                                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                                    required
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Location
                                </label>

                                <input
                                    type="text"
                                    value={location}
                                    onChange={(e) => setLocation(e.target.value)}
                                    placeholder="Enter event location"
                                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                                    required
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Description
                                </label>

                                <textarea
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    placeholder="Tell your friends about the event..."
                                    rows="3"
                                    className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full rounded-xl bg-orange-600 px-5 py-3 font-bold text-white shadow-sm transition hover:bg-orange-700"
                            >
                                + Create Event
                            </button>
                        </form>
                    </section>

                    {/* Events list */}
                    <section className="xl:col-span-2">

                        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h2 className="text-xl font-extrabold text-[#38251e]">
                                    Your Upcoming Plans
                                </h2>

                                <p className="mt-1 text-sm text-gray-500">
                                    All your special moments in one place.
                                </p>
                            </div>

                            <span className="rounded-full bg-orange-100 px-4 py-2 text-xs font-bold text-orange-800">
                                {filteredEvents.length} Events
                            </span>
                        </div>

                        {loading ? (
                            <div className="rounded-2xl bg-white p-10 text-center text-gray-600">
                                Loading events...
                            </div>
                        ) : error ? (
                            <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center text-red-700">
                                <p>{error}</p>
                                <p className="mt-2 text-sm">
                                    Please check the backend and APISIX connection.
                                </p>
                            </div>
                        ) : filteredEvents.length === 0 ? (
                            <div className="rounded-2xl border border-dashed border-orange-200 bg-white px-6 py-14 text-center">
                                <div className="text-5xl">🎈</div>

                                <h3 className="mt-4 font-bold text-gray-800">
                                    {search ? "No matching events" : "Your next adventure awaits!"}
                                </h3>

                                <p className="mt-2 text-sm text-gray-500">
                                    {search
                                        ? "Try searching with another event or location."
                                        : "Create your first event and invite your friends."}
                                </p>
                            </div>
                        ) : (
                            <div className="grid gap-5 sm:grid-cols-2">

                                {filteredEvents.map((event, index) => (
                                    <article
                                        key={event.id}
                                        className="overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                                    >
                                        <div className={`flex h-32 items-center justify-center bg-gradient-to-br ${eventStyles[index % eventStyles.length].color}`}>
                                            <span className="text-6xl">
                                                {eventStyles[index % eventStyles.length].icon}
                                            </span>
                                        </div>

                                        <div className="p-5">
                                            <h3 className="text-lg font-extrabold text-[#38251e]">
                                                {event.name}
                                            </h3>

                                            <div className="mt-4 space-y-2 text-sm text-gray-600">
                                                <p>📅 {event.date}</p>
                                                <p>📍 {event.location}</p>
                                            </div>

                                            {event.description && (
                                                <p className="mt-3 text-sm leading-5 text-gray-500">
                                                    {event.description}
                                                </p>
                                            )}

                                            <div className="mt-5 flex justify-end border-t border-gray-100 pt-4">
                                                <button
                                                    type="button"
                                                    onClick={() => handleDeleteEvent(event.id)}
                                                    className="rounded-lg bg-red-50 px-3 py-2 text-xs font-bold text-red-600 transition hover:bg-red-100"
                                                >
                                                    Delete Event
                                                </button>
                                            </div>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        )}
                    </section>
                </div>

                <footer className="py-8 text-center text-xs text-gray-400">
                    © 2026 CircleUp. Make every moment count.
                </footer>

            </main>
        </div>
    );
}

export default Events;
