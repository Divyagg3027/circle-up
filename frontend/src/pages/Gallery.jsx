
import { useState } from "react";

function Gallery() {
    const [activeCategory, setActiveCategory] = useState("All");

    const [photos, setPhotos] = useState([
        {
            id: 1,
            title: "College Memories",
            category: "Friends",
            image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=700",
        },
        {
            id: 2,
            title: "Weekend Trip",
            category: "Travel",
            image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=700",
        },
        {
            id: 3,
            title: "Birthday Celebration",
            category: "Events",
            image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=700",
        },
        {
            id: 4,
            title: "Beach Day",
            category: "Travel",
            image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=700",
        },
        {
            id: 5,
            title: "Best Friends",
            category: "Friends",
            image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=700",
        },
        {
            id: 6,
            title: "Group Celebration",
            category: "Events",
            image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=700",
        },
    ]);

    const [selectedPhoto, setSelectedPhoto] = useState(null);

    const categories = ["All", "Friends", "Travel", "Events"];

    const filteredPhotos =
        activeCategory === "All"
            ? photos
            : photos.filter(photo => photo.category === activeCategory);

    function deletePhoto(id) {
        setPhotos(photos.filter(photo => photo.id !== id));
        setSelectedPhoto(null);
    }

    return (
        <div className="min-h-screen bg-slate-950 text-white p-5 md:p-10">

            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
                    <div>
                        <p className="text-pink-400 font-semibold">
                            CIRCLEUP / MEMORIES
                        </p>

                        <h1 className="text-3xl md:text-4xl font-bold mt-2">
                            Our Gallery 📸
                        </h1>

                        <p className="text-slate-400 mt-2">
                            Keep your favorite group memories together.
                        </p>
                    </div>

                    <div className="bg-pink-500/10 text-pink-300 px-5 py-3 rounded-xl">
                        {photos.length} Memories
                    </div>
                </div>

                {/* Categories */}
                <div className="flex flex-wrap gap-3 mb-8">
                    {categories.map(category => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`px-5 py-2 rounded-full ${
                                activeCategory === category
                                    ? "bg-pink-600 text-white"
                                    : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                            }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Gallery */}
                {filteredPhotos.length === 0 ? (
                    <p className="text-slate-400">No photos in this category.</p>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredPhotos.map(photo => (
                            <div
                                key={photo.id}
                                className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden group"
                            >
                                <button
                                    onClick={() => setSelectedPhoto(photo)}
                                    className="w-full text-left"
                                >
                                    <img
                                        src={photo.image}
                                        alt={photo.title}
                                        className="w-full h-64 object-cover group-hover:scale-105 transition duration-300"
                                    />

                                    <div className="p-4">
                                        <p className="text-xs text-pink-400">
                                            {photo.category}
                                        </p>

                                        <h2 className="font-semibold text-lg mt-1">
                                            {photo.title}
                                        </h2>
                                    </div>
                                </button>

                                <div className="px-4 pb-4">
                                    <button
                                        onClick={() => deletePhoto(photo.id)}
                                        className="text-sm text-red-400 hover:text-red-300"
                                    >
                                        Delete photo
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Selected photo */}
                {selectedPhoto && (
                    <div
                        className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-5"
                        onClick={() => setSelectedPhoto(null)}
                    >
                        <div
                            className="max-w-3xl w-full bg-slate-900 rounded-2xl overflow-hidden"
                            onClick={e => e.stopPropagation()}
                        >
                            <img
                                src={selectedPhoto.image}
                                alt={selectedPhoto.title}
                                className="w-full max-h-[70vh] object-contain"
                            />

                            <div className="p-5 flex justify-between items-center">
                                <div>
                                    <h2 className="font-bold text-xl">
                                        {selectedPhoto.title}
                                    </h2>
                                    <p className="text-slate-400">
                                        {selectedPhoto.category}
                                    </p>
                                </div>

                                <button
                                    onClick={() => setSelectedPhoto(null)}
                                    className="bg-slate-700 px-4 py-2 rounded-lg"
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                <button
                    onClick={() => window.location.href = "/dashboard"}
                    className="mt-10 px-6 py-3 bg-pink-600 hover:bg-pink-700 rounded-xl font-semibold"
                >
                    ← Back to Dashboard
                </button>

            </div>
        </div>
    );
}

export default Gallery;
