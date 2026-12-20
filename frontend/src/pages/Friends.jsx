
import { useState } from "react";
import { Link } from "react-router-dom";
import { useCircleUp } from "../context/CircleUpContext";

function Friends() {
    const { friends, setFriends } = useCircleUp();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [search, setSearch] = useState("");

    function handleAddFriend(e) {
        e.preventDefault();

        if (!name.trim() || !email.trim()) {
            alert("Please enter your friend's name and email.");
            return;
        }

        const newFriend = {
            id: Date.now(),
            name: name.trim(),
            email: email.trim()
        };

        setFriends((previousFriends) => [
            ...previousFriends,
            newFriend
        ]);

        setName("");
        setEmail("");
    }

    function handleDeleteFriend(id) {
        const confirmDelete = window.confirm(
            "Are you sure you want to remove this friend?"
        );

        if (confirmDelete) {
            setFriends((previousFriends) =>
                previousFriends.filter((friend) => friend.id !== id)
            );
        }
    }

    const filteredFriends = friends.filter((friend) =>
        `${friend.name} ${friend.email}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    const avatarColors = [
        "bg-rose-200 text-rose-800",
        "bg-violet-200 text-violet-800",
        "bg-orange-200 text-orange-800",
        "bg-blue-200 text-blue-800",
        "bg-fuchsia-200 text-fuchsia-800",
        "bg-emerald-200 text-emerald-800"
    ];

    return (
        <div className="min-h-screen bg-[#fff5f8] text-gray-800 md:flex">

            {/* Sidebar */}
            <aside className="flex w-full flex-col bg-white px-5 py-6 shadow-sm md:sticky md:top-0 md:h-screen md:w-64 md:shrink-0">

                <Link to="/dashboard" className="mb-9 flex items-center gap-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-fuchsia-700 text-xl text-white">
                        ◉
                    </span>
                    <span className="text-2xl font-extrabold text-indigo-950">
                        CircleUp
                    </span>
                </Link>

                <p className="mb-3 text-xs font-bold uppercase tracking-widest text-gray-400">
                    Menu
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
                                item.name === "Friends"
                                    ? "bg-fuchsia-100 text-fuchsia-800"
                                    : "text-gray-600 hover:bg-fuchsia-50 hover:text-fuchsia-800"
                            }`}
                        >
                            <span>{item.icon}</span>
                            {item.name}
                        </Link>
                    ))}
                </nav>

                <div className="mt-auto hidden rounded-2xl bg-gradient-to-br from-fuchsia-700 to-rose-600 p-5 text-white md:block">
                    <div className="text-3xl">💗</div>
                    <h3 className="mt-3 font-bold">Good Friends, Great Memories</h3>
                    <p className="mt-2 text-xs leading-5 text-pink-100">
                        Every connection makes life more meaningful.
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
                        placeholder="Find a friend by name or email..."
                        className="w-full max-w-xl rounded-full border border-rose-100 bg-white px-5 py-3 text-sm text-gray-800 shadow-sm outline-none focus:border-fuchsia-400 focus:ring-2 focus:ring-pink-100"
                    />

                    <Link
                        to="/settings"
                        className="flex h-11 w-11 items-center justify-center rounded-full bg-fuchsia-200 font-bold text-fuchsia-900"
                    >
                        D
                    </Link>
                </div>

                {/* Heading */}
                <section className="mb-8 flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <p className="text-sm font-bold uppercase tracking-widest text-fuchsia-600">
                            YOUR CIRCLE
                        </p>

                        <h1 className="mt-2 text-3xl font-extrabold text-gray-900">
                            Friends & Connections
                        </h1>

                        <p className="mt-2 text-sm text-gray-500">
                            Keep your favourite people close.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-rose-100 bg-white px-6 py-4 shadow-sm">
                        <p className="text-xs font-semibold text-gray-500">
                            Total Friends
                        </p>
                        <p className="mt-1 text-3xl font-extrabold text-fuchsia-700">
                            {friends.length}
                        </p>
                    </div>
                </section>

                {/* Unique welcome banner */}
                <section className="relative mb-9 overflow-hidden rounded-3xl bg-gradient-to-r from-rose-600 via-fuchsia-600 to-purple-700 p-8 text-white shadow-lg sm:p-10">

                    <div className="relative z-10 max-w-lg">
                        <span className="rounded-full bg-white/20 px-4 py-2 text-xs font-bold tracking-wider text-white">
                            CONNECTIONS THAT MATTER
                        </span>

                        <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">
                            Life is better with friends. 💕
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-pink-100">
                            Grow your circle, stay connected and make
                            every moment special with the people you love.
                        </p>

                        <a
                            href="#add-friend"
                            className="mt-6 inline-block rounded-full bg-white px-6 py-3 text-sm font-bold text-fuchsia-800 transition hover:bg-pink-100"
                        >
                            + Add a Friend
                        </a>
                    </div>

                    <div className="pointer-events-none absolute -right-10 -top-16 h-64 w-64 rounded-full border-[35px] border-white/10" />
                    <div className="absolute bottom-5 right-12 hidden text-7xl sm:block">
                        🫂
                    </div>
                </section>

                <div className="grid items-start gap-8 xl:grid-cols-3">

                    {/* Add friend form */}
                    <section
                        id="add-friend"
                        className="rounded-2xl border border-rose-100 bg-white p-6 shadow-sm"
                    >
                        <div className="mb-6 flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-pink-100 text-2xl">
                                💌
                            </div>

                            <div>
                                <h2 className="font-extrabold text-gray-900">
                                    New Connection
                                </h2>
                                <p className="text-xs text-gray-500">
                                    Add someone to your circle
                                </p>
                            </div>
                        </div>

                        <form onSubmit={handleAddFriend} className="space-y-5">

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Friend's Name
                                </label>

                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Enter full name"
                                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none focus:border-fuchsia-500 focus:ring-2 focus:ring-pink-100"
                                    required
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="friend@example.com"
                                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none focus:border-fuchsia-500 focus:ring-2 focus:ring-pink-100"
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full rounded-xl bg-fuchsia-700 px-5 py-3 font-bold text-white shadow-sm transition hover:bg-fuchsia-800"
                            >
                                + Add to My Circle
                            </button>
                        </form>

                        <div className="mt-6 rounded-xl bg-pink-50 p-4">
                            <p className="text-sm font-bold text-fuchsia-900">
                                ✨ Stay Connected
                            </p>
                            <p className="mt-1 text-xs leading-5 text-gray-600">
                                Add your friends and keep your community growing.
                            </p>
                        </div>
                    </section>

                    {/* Friend cards */}
                    <section className="xl:col-span-2">

                        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h2 className="text-xl font-extrabold text-gray-900">
                                    People in Your Circle
                                </h2>
                                <p className="mt-1 text-sm text-gray-500">
                                    Your connections, all in one place.
                                </p>
                            </div>

                            <span className="rounded-full bg-pink-100 px-4 py-2 text-xs font-bold text-fuchsia-800">
                                {filteredFriends.length} Found
                            </span>
                        </div>

                        {filteredFriends.length === 0 ? (
                            <div className="rounded-2xl border border-dashed border-rose-200 bg-white px-6 py-14 text-center">
                                <div className="text-5xl">💗</div>

                                <h3 className="mt-4 font-bold text-gray-800">
                                    {search ? "No friends found" : "Your circle is waiting!"}
                                </h3>

                                <p className="mt-2 text-sm text-gray-500">
                                    {search
                                        ? "Try another name or email."
                                        : "Add your first friend to get started."}
                                </p>
                            </div>
                        ) : (
                            <div className="grid gap-4 sm:grid-cols-2">

                                {filteredFriends.map((friend, index) => (
                                    <article
                                        key={friend.id}
                                        className="group rounded-2xl border border-rose-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-fuchsia-200 hover:shadow-lg"
                                    >
                                        <div className="flex items-center gap-4">

                                            <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-2xl font-extrabold ${
                                                avatarColors[index % avatarColors.length]
                                            }`}>
                                                {(friend.name || "F").charAt(0).toUpperCase()}
                                            </div>

                                            <div className="min-w-0 flex-1">
                                                <h3 className="truncate font-extrabold text-gray-900">
                                                    {friend.name}
                                                </h3>

                                                <p className="mt-1 truncate text-xs text-gray-500">
                                                    {friend.email}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                                            <span className="text-xs font-semibold text-fuchsia-700">
                                                ● Connected
                                            </span>

                                            <button
                                                type="button"
                                                onClick={() => handleDeleteFriend(friend.id)}
                                                className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-bold text-rose-600 transition hover:bg-rose-100"
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        )}
                    </section>
                </div>

                <footer className="py-8 text-center text-xs text-gray-400">
                    © 2026 CircleUp. Made for meaningful connections.
                </footer>

            </main>
        </div>
    );
}

export default Friends;
