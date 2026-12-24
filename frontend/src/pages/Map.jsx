
import { useState } from "react";

function Map() {
    const [search, setSearch] = useState("");
    const [selectedPlace, setSelectedPlace] = useState(null);

    const places = [
        {
            id: 1,
            name: "College Meetup",
            category: "Study Group",
            location: "Coimbatore",
            emoji: "🎓",
        },
        {
            id: 2,
            name: "Weekend Hangout",
            category: "Friends Group",
            location: "Chennai",
            emoji: "☕",
        },
        {
            id: 3,
            name: "Team Celebration",
            category: "Event",
            location: "Bangalore",
            emoji: "🎉",
        },
    ];

    const filteredPlaces = places.filter(place =>
        `${place.name} ${place.category} ${place.location}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-slate-950 text-white p-5 md:p-10">

            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="mb-8">
                    <p className="text-violet-400 font-medium">
                        CIRCLEUP / EXPLORE
                    </p>

                    <h1 className="text-3xl md:text-4xl font-bold mt-2">
                        Explore Locations 🗺️
                    </h1>

                    <p className="text-slate-400 mt-2">
                        Discover where your friends and groups meet.
                    </p>
                </div>

                {/* Search */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 mb-6">
                    <input
                        type="text"
                        placeholder="Search city, event or group..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className="w-full bg-slate-800 rounded-xl p-4 outline-none border border-slate-700 focus:border-violet-500"
                    />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    {/* Map placeholder */}
                    <div className="lg:col-span-2 min-h-[450px] rounded-2xl overflow-hidden border border-slate-700 bg-slate-900 relative">

                        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                            <div className="text-6xl mb-5">🗺️</div>

                            <h2 className="text-2xl font-bold">
                                Your CircleUp Map
                            </h2>

                            <p className="text-slate-400 mt-3 max-w-md">
                                Connect a map provider to display real locations,
                                meetup points and directions here.
                            </p>

                            <p className="text-xs text-slate-500 mt-5">
                                Map preview placeholder
                            </p>
                        </div>
                    </div>

                    {/* Location list */}
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">

                        <h2 className="text-xl font-bold mb-5">
                            Group Locations
                        </h2>

                        <div className="space-y-4">

                            {filteredPlaces.length === 0 && (
                                <p className="text-slate-400">
                                    No locations found.
                                </p>
                            )}

                            {filteredPlaces.map(place => (
                                <button
                                    key={place.id}
                                    onClick={() => setSelectedPlace(place)}
                                    className={`w-full text-left p-4 rounded-xl border transition ${
                                        selectedPlace?.id === place.id
                                            ? "border-violet-500 bg-violet-500/10"
                                            : "border-slate-700 bg-slate-800 hover:border-violet-500"
                                    }`}
                                >
                                    <div className="flex gap-3 items-center">
                                        <span className="text-3xl">
                                            {place.emoji}
                                        </span>

                                        <div>
                                            <h3 className="font-semibold">
                                                {place.name}
                                            </h3>

                                            <p className="text-sm text-slate-400">
                                                {place.category}
                                            </p>

                                            <p className="text-sm text-violet-300 mt-1">
                                                📍 {place.location}
                                            </p>
                                        </div>
                                    </div>
                                </button>
                            ))}

                        </div>

                        {selectedPlace && (
                            <div className="mt-5 p-4 bg-slate-800 rounded-xl">
                                <h3 className="font-semibold">
                                    Selected Location
                                </h3>
                                <p className="text-slate-300 mt-2">
                                    {selectedPlace.name}
                                </p>
                                <p className="text-sm text-slate-400">
                                    {selectedPlace.location}
                                </p>
                            </div>
                        )}

                    </div>
                </div>

                <button
                    onClick={() => window.location.href = "/dashboard"}
                    className="mt-8 px-6 py-3 bg-violet-600 hover:bg-violet-700 rounded-xl font-semibold"
                >
                    ← Back to Dashboard
                </button>

            </div>
        </div>
    );
}

export default Map;
