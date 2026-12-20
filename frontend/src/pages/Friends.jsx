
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
            alert("Please fill all the fields");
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

        alert("Friend added successfully!");
    }

    function handleRemoveFriend(id) {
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
        friend.name.toLowerCase().includes(search.toLowerCase()) ||
        friend.email.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-violet-50 text-slate-800">

            {/* Header */}
            <header className="bg-indigo-950 px-6 py-6 text-white">
                <h1 className="text-3xl font-bold">
                    CircleUp - Friends
                </h1>
                <p className="mt-2 text-indigo-200">
                    Stay connected with your friends.
                </p>
            </header>

            {/* Navigation */}
            <nav className="flex flex-wrap gap-3 bg-white px-6 py-4 shadow-sm">
                <Link to="/dashboard" className="rounded-lg px-4 py-2 font-medium hover:bg-violet-100">
                    Dashboard
                </Link>
                <Link to="/groups" className="rounded-lg px-4 py-2 font-medium hover:bg-violet-100">
                    Groups
                </Link>
                <Link to="/friends" className="rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white">
                    Friends
                </Link>
                <Link to="/expenses" className="rounded-lg px-4 py-2 font-medium hover:bg-violet-100">
                    Expenses
                </Link>
                <Link to="/events" className="rounded-lg px-4 py-2 font-medium hover:bg-violet-100">
                    Events
                </Link>
                <Link to="/settings" className="rounded-lg px-4 py-2 font-medium hover:bg-violet-100">
                    Settings
                </Link>
            </nav>

            {/* Main Content */}
            <main className="mx-auto max-w-6xl px-5 py-10">

                {/* Heading */}
                <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-3xl font-bold text-indigo-950">
                            My Friends
                        </h2>
                        <p className="mt-2 text-slate-600">
                            Manage your CircleUp connections.
                        </p>
                    </div>

                    <div className="rounded-xl bg-violet-200 px-5 py-3 text-violet-950">
                        Total Friends: <strong>{friends.length}</strong>
                    </div>
                </div>

                {/* Add Friend Form */}
                <section className="mb-10 rounded-2xl bg-white p-6 shadow-md sm:p-8">

                    <h3 className="mb-6 text-xl font-bold text-indigo-950">
                        Add a New Friend
                    </h3>

                    <form onSubmit={handleAddFriend} className="grid grid-cols-1 gap-5 md:grid-cols-2">

                        <div>
                            <label className="mb-2 block font-semibold text-slate-700">
                                Friend Name
                            </label>

                            <input
                                type="text"
                                placeholder="Enter friend name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                                required
                            />
                        </div>

                        <div>
                            <label className="mb-2 block font-semibold text-slate-700">
                                Email Address
                            </label>

                            <input
                                type="email"
                                placeholder="Enter email address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                                required
                            />
                        </div>

                        <div className="md:col-span-2">
                            <button
                                type="submit"
                                className="rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700"
                            >
                                Add Friend
                            </button>
                        </div>

                    </form>
                </section>

                {/* Search Friends */}
                <section className="mb-8">
                    <label className="mb-2 block font-semibold text-indigo-950">
                        Search Friends
                    </label>

                    <input
                        type="text"
                        placeholder="Search by name or email..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full rounded-xl border border-violet-200 bg-white px-5 py-4 text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                    />
                </section>

                {/* Friends List */}
                <section>
                    <h3 className="mb-5 text-2xl font-bold text-indigo-950">
                        Your Friends
                    </h3>

                    {filteredFriends.length === 0 ? (

                        <div className="rounded-2xl border-2 border-dashed border-violet-300 bg-white p-10 text-center">
                            <h4 className="text-xl font-bold text-slate-800">
                                No Friends Found
                            </h4>
                            <p className="mt-2 text-slate-600">
                                Add a friend or try another search.
                            </p>
                        </div>

                    ) : (

                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

                            {filteredFriends.map((friend) => (

                                <div
                                    key={friend.id}
                                    className="rounded-2xl border border-violet-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                                >

                                    <div className="mb-4 flex items-center gap-4">

                                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-indigo-100 text-2xl font-bold text-indigo-700">
                                            {friend.name.charAt(0).toUpperCase()}
                                        </div>

                                        <div>
                                            <h4 className="text-lg font-bold text-slate-900">
                                                {friend.name}
                                            </h4>
                                            <p className="break-all text-sm text-slate-600">
                                                {friend.email}
                                            </p>
                                        </div>

                                    </div>

                                    <button
                                        onClick={() => handleRemoveFriend(friend.id)}
                                        className="w-full rounded-lg bg-red-100 px-4 py-2 font-semibold text-red-700 transition hover:bg-red-200"
                                    >
                                        Remove Friend
                                    </button>

                                </div>

                            ))}

                        </div>

                    )}

                </section>

            </main>

        </div>
    );
}

export default Friends;
