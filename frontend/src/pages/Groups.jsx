
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useCircleUp } from "../context/CircleUpContext";
import {
    getGroups,
    createGroup,
    deleteGroup,
} from "../services/groupApi";

function Groups() {
    const { groups, setGroups } = useCircleUp();

    const [groupName, setGroupName] = useState("");
    const [description, setDescription] = useState("");

    const [loading, setLoading] = useState(true);
    const [creating, setCreating] = useState(false);
    const [error, setError] = useState("");

    // Fetch groups from Python backend
    useEffect(() => {
        async function fetchGroups() {
            try {
                setLoading(true);
                setError("");

                const response = await getGroups();

                const groupList = Array.isArray(response)
                    ? response
                    : response?.groups;

                if (!Array.isArray(groupList)) {
                    throw new Error("Unexpected groups API response.");
                }

                setGroups(groupList);
            } catch (err) {
                setError(err.message || "Unable to load groups.");
            } finally {
                setLoading(false);
            }
        }

        fetchGroups();
    }, [setGroups]);

    // Create group through API
    async function handleCreateGroup(e) {
        e.preventDefault();
        setError("");

        if (!groupName.trim()) {
            setError("Please enter a group name.");
            return;
        }

        try {
            setCreating(true);

            const newGroup = await createGroup({
                name: groupName.trim(),
                description: description.trim(),
            });

            if (!newGroup || newGroup.id === undefined) {
                throw new Error(
                    "Group response is missing its ID. Check the backend response format."
                );
            }

            setGroups((previousGroups) => [
                ...previousGroups,
                newGroup,
            ]);

            setGroupName("");
            setDescription("");
        } catch (err) {
            setError(err.message || "Unable to create group.");
        } finally {
            setCreating(false);
        }
    }

    // Delete group through API
    async function handleDeleteGroup(id) {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this group?"
        );

        if (!confirmDelete) return;

        try {
            setError("");

            await deleteGroup(id);

            setGroups((previousGroups) =>
                previousGroups.filter((group) => group.id !== id)
            );
        } catch (err) {
            setError(err.message || "Unable to delete group.");
        }
    }

    return (
        <div className="min-h-screen bg-[#fff8f3] md:flex">

            {/* Sidebar */}
            <aside className="flex w-full flex-col bg-[#29203d] p-5 text-white md:min-h-screen md:w-64 md:shrink-0">

                <Link to="/dashboard" className="mb-8 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-400 text-2xl font-bold text-[#29203d]">
                        ◉
                    </div>
                    <h1 className="text-2xl font-extrabold">CircleUp</h1>
                </Link>

                <p className="mb-3 px-3 text-xs font-bold uppercase tracking-widest text-gray-500">
                    Workspace
                </p>

                <nav className="flex gap-2 overflow-x-auto md:flex-col">
                    <Link to="/dashboard" className="flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-gray-400 transition hover:bg-white/10 hover:text-white">
                        <span>⌂</span> Dashboard
                    </Link>

                    <Link to="/groups" className="flex shrink-0 items-center gap-3 rounded-xl bg-orange-500 px-4 py-3 text-sm font-semibold text-white">
                        <span>◉</span> Groups
                    </Link>

                    <Link to="/friends" className="flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-gray-400 transition hover:bg-white/10 hover:text-white">
                        <span>♧</span> Friends
                    </Link>

                    <Link to="/expenses" className="flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-gray-400 transition hover:bg-white/10 hover:text-white">
                        <span>₹</span> Expenses
                    </Link>

                    <Link to="/events" className="flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-gray-400 transition hover:bg-white/10 hover:text-white">
                        <span>▦</span> Events
                    </Link>

                    <Link to="/settings" className="flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-gray-400 transition hover:bg-white/10 hover:text-white">
                        <span>⚙</span> Settings
                    </Link>
                </nav>

                <div className="mt-auto hidden rounded-2xl bg-orange-400/10 p-4 md:block">
                    <p className="font-bold text-orange-300">
                        Better together!
                    </p>
                    <p className="mt-2 text-xs leading-5 text-gray-400">
                        Create groups and bring your friends together.
                    </p>
                </div>
            </aside>

            {/* Main content */}
            <main className="min-w-0 flex-1 p-5 sm:p-8 lg:p-10">

                {/* Header */}
                <header className="mb-9 flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <p className="text-sm font-medium text-gray-500">
                            Manage your community
                        </p>
                        <h2 className="mt-1 text-3xl font-extrabold text-[#29203d]">
                            My Groups
                        </h2>
                        <p className="mt-2 text-sm text-gray-500">
                            Create groups and organise your favourite people.
                        </p>
                    </div>

                    <Link
                        to="/dashboard"
                        className="rounded-xl border border-orange-200 bg-white px-5 py-3 text-sm font-bold text-orange-800 transition hover:bg-orange-50"
                    >
                        ← Dashboard
                    </Link>
                </header>

                {/* Error message */}
                {error && (
                    <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                        {error}
                    </div>
                )}

                {/* Create group form */}
                <section className="mb-9 rounded-3xl border border-orange-100 bg-white p-6 shadow-sm sm:p-8">

                    <div className="mb-6 flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100 text-2xl">
                            ✨
                        </div>

                        <div>
                            <h3 className="text-xl font-extrabold text-[#29203d]">
                                Create a New Group
                            </h3>
                            <p className="mt-1 text-sm text-gray-500">
                                Start a new circle with your friends.
                            </p>
                        </div>
                    </div>

                    <form
                        onSubmit={handleCreateGroup}
                        className="grid grid-cols-1 gap-5 md:grid-cols-2"
                    >
                        <div>
                            <label className="mb-2 block text-sm font-bold text-gray-700">
                                Group Name
                            </label>

                            <input
                                type="text"
                                value={groupName}
                                onChange={(e) => setGroupName(e.target.value)}
                                placeholder="e.g. College Friends"
                                className="w-full rounded-xl border border-orange-100 bg-orange-50/40 px-4 py-3.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                                required
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-bold text-gray-700">
                                Description
                            </label>

                            <input
                                type="text"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="What is this group about?"
                                className="w-full rounded-xl border border-orange-100 bg-orange-50/40 px-4 py-3.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                            />
                        </div>

                        <div className="md:col-span-2">
                            <button
                                type="submit"
                                disabled={creating}
                                className="rounded-xl bg-orange-500 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-200 transition hover:-translate-y-0.5 hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {creating ? "Creating..." : "+ Create Group"}
                            </button>
                        </div>
                    </form>
                </section>

                {/* Group summary */}
                <section className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="rounded-2xl bg-orange-100 p-5">
                        <p className="text-sm font-semibold text-orange-800">
                            Total Groups
                        </p>
                        <h3 className="mt-2 text-3xl font-extrabold text-[#29203d]">
                            {groups.length}
                        </h3>
                    </div>

                    <div className="rounded-2xl bg-rose-100 p-5">
                        <p className="text-sm font-semibold text-rose-800">
                            Your Community
                        </p>
                        <h3 className="mt-2 text-xl font-extrabold text-[#29203d]">
                            Growing Together
                        </h3>
                    </div>

                    <div className="rounded-2xl bg-amber-100 p-5">
                        <p className="text-sm font-semibold text-amber-800">
                            Group Status
                        </p>
                        <h3 className="mt-2 text-xl font-extrabold text-[#29203d]">
                            Active
                        </h3>
                    </div>
                </section>

                {/* Groups list */}
                <section>
                    <div className="mb-5 flex items-center justify-between">
                        <h3 className="text-xl font-extrabold text-[#29203d]">
                            All Groups
                        </h3>

                        <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-800">
                            {groups.length} Groups
                        </span>
                    </div>

                    {loading ? (
                        <div className="rounded-3xl bg-white px-5 py-16 text-center text-gray-500">
                            Loading groups...
                        </div>
                    ) : groups.length === 0 ? (
                        <div className="rounded-3xl border-2 border-dashed border-orange-200 bg-white px-5 py-16 text-center">
                            <div className="text-5xl">👥</div>
                            <h4 className="mt-5 text-xl font-extrabold text-[#29203d]">
                                No groups created yet
                            </h4>
                            <p className="mt-2 text-sm text-gray-500">
                                Create your first group to get started!
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                            {groups.map((group, index) => (
                                <div
                                    key={group.id}
                                    className="group rounded-2xl border border-orange-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                                >
                                    <div className="flex items-start justify-between">
                                        <div
                                            className={`flex h-12 w-12 items-center justify-center rounded-2xl text-2xl ${
                                                index % 3 === 0
                                                    ? "bg-orange-100"
                                                    : index % 3 === 1
                                                    ? "bg-rose-100"
                                                    : "bg-amber-100"
                                            }`}
                                        >
                                            👥
                                        </div>

                                        <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-700">
                                            Active
                                        </span>
                                    </div>

                                    <h4 className="mt-5 text-lg font-extrabold text-[#29203d]">
                                        {group.name}
                                    </h4>

                                    <p className="mt-2 min-h-10 text-sm leading-5 text-gray-500">
                                        {group.description || "No description added."}
                                    </p>

                                    <div className="mt-5 border-t border-gray-100 pt-4">
                                        <button
                                            onClick={() => handleDeleteGroup(group.id)}
                                            className="text-sm font-bold text-red-500 transition hover:text-red-700"
                                        >
                                            Delete Group
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>

            </main>
        </div>
    );
}

export default Groups;
