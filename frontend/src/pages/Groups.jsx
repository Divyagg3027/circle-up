
import { useState } from "react";
import { Link } from "react-router-dom";
import { useCircleUp } from "../context/CircleUpContext";

function Groups() {
    const { groups, setGroups } = useCircleUp();

    const [groupName, setGroupName] = useState("");
    const [description, setDescription] = useState("");

    function handleCreateGroup(e) {
        e.preventDefault();

        if (!groupName.trim() || !description.trim()) {
            alert("Please fill all the fields");
            return;
        }

        const newGroup = {
            id: Date.now(),
            name: groupName.trim(),
            description: description.trim()
        };

        setGroups((previousGroups) => [
            ...previousGroups,
            newGroup
        ]);

        setGroupName("");
        setDescription("");

        alert("Group created successfully!");
    }

    function handleDeleteGroup(id) {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this group?"
        );

        if (confirmDelete) {
            setGroups((previousGroups) =>
                previousGroups.filter((group) => group.id !== id)
            );
        }
    }

    return (
        <div className="min-h-screen bg-orange-50 text-stone-800">

            {/* Header */}
            <header className="bg-stone-900 px-6 py-6 text-white">
                <h1 className="text-3xl font-bold">
                    CircleUp - Groups
                </h1>

                <p className="mt-2 text-stone-300">
                    Create and manage your friend groups.
                </p>
            </header>

            {/* Navigation */}
            <nav className="flex flex-wrap gap-3 bg-white px-6 py-4 shadow-sm">
                <Link to="/dashboard" className="rounded-lg px-4 py-2 font-medium hover:bg-orange-100">
                    Dashboard
                </Link>

                <Link to="/groups" className="rounded-lg bg-orange-500 px-4 py-2 font-semibold text-white">
                    Groups
                </Link>

                <Link to="/friends" className="rounded-lg px-4 py-2 font-medium hover:bg-orange-100">
                    Friends
                </Link>

                <Link to="/expenses" className="rounded-lg px-4 py-2 font-medium hover:bg-orange-100">
                    Expenses
                </Link>

                <Link to="/events" className="rounded-lg px-4 py-2 font-medium hover:bg-orange-100">
                    Events
                </Link>

                <Link to="/settings" className="rounded-lg px-4 py-2 font-medium hover:bg-orange-100">
                    Settings
                </Link>
            </nav>

            {/* Main Content */}
            <main className="mx-auto max-w-6xl px-5 py-10">

                {/* Page Heading */}
                <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-3xl font-bold text-stone-900">
                            My Groups
                        </h2>

                        <p className="mt-2 text-stone-600">
                            Organize your friends and activities.
                        </p>
                    </div>

                    <div className="rounded-xl bg-orange-200 px-5 py-3 text-orange-950">
                        Total Groups: <strong>{groups.length}</strong>
                    </div>
                </div>

                {/* Create Group Form */}
                <section className="mb-10 rounded-2xl bg-white p-6 shadow-md sm:p-8">

                    <h3 className="mb-6 text-xl font-bold text-stone-900">
                        Create a New Group
                    </h3>

                    <form onSubmit={handleCreateGroup} className="space-y-5">

                        <div>
                            <label className="mb-2 block font-semibold text-stone-700">
                                Group Name
                            </label>

                            <input
                                type="text"
                                placeholder="Enter group name"
                                value={groupName}
                                onChange={(e) => setGroupName(e.target.value)}
                                className="w-full rounded-lg border border-stone-300 px-4 py-3 text-stone-900 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
                                required
                            />
                        </div>

                        <div>
                            <label className="mb-2 block font-semibold text-stone-700">
                                Description
                            </label>

                            <textarea
                                placeholder="Enter group description"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                rows="3"
                                className="w-full rounded-lg border border-stone-300 px-4 py-3 text-stone-900 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="rounded-lg bg-orange-600 px-6 py-3 font-semibold text-white transition hover:bg-orange-700"
                        >
                            Create Group
                        </button>

                    </form>
                </section>

                {/* Group Display */}
                <section>

                    <h3 className="mb-5 text-2xl font-bold text-stone-900">
                        Your Groups
                    </h3>

                    {groups.length === 0 ? (

                        <div className="rounded-2xl border-2 border-dashed border-orange-300 bg-white p-10 text-center">
                            <h4 className="text-xl font-bold text-stone-800">
                                No Groups Yet
                            </h4>

                            <p className="mt-2 text-stone-600">
                                Create your first group to get started.
                            </p>
                        </div>

                    ) : (

                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                            {groups.map((group) => (

                                <div
                                    key={group.id}
                                    className="flex items-start justify-between gap-4 rounded-2xl border-l-4 border-orange-500 bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-lg"
                                >

                                    <div className="flex items-start gap-4">

                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-xl font-bold text-orange-700">
                                            {group.name.charAt(0).toUpperCase()}
                                        </div>

                                        <div>
                                            <h4 className="text-lg font-bold text-stone-900">
                                                {group.name}
                                            </h4>

                                            <p className="mt-2 text-sm text-stone-600">
                                                {group.description}
                                            </p>
                                        </div>

                                    </div>

                                    <button
                                        onClick={() => handleDeleteGroup(group.id)}
                                        className="shrink-0 rounded-lg bg-red-100 px-3 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-200"
                                    >
                                        Delete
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

export default Groups;
