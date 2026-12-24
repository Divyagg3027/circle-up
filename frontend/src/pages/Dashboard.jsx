
import { Link, useLocation } from "react-router-dom";
import { useCircleUp } from "../context/CircleUpContext";

function Dashboard() {
    const { groups, friends, expenses, events } = useCircleUp();
    const location = useLocation();

    const totalExpenses = expenses.reduce(
        (total, expense) => total + Number(expense.amount),
        0
    );

    // Sidebar navigation
    const navigation = [
        { name: "Dashboard", path: "/dashboard", icon: "⌂" },
        { name: "Groups", path: "/groups", icon: "◉" },
        { name: "Friends", path: "/friends", icon: "♧" },
        { name: "Expenses", path: "/expenses", icon: "₹" },
        { name: "Events", path: "/events", icon: "▦" },
        { name: "Location Map", path: "/map", icon: "🗺️" },
        { name: "Image Gallery", path: "/gallery", icon: "🖼️" },
        { name: "Audio / Video Calls", path: "/calls", icon: "🎥" },
        { name: "Admin Portal", path: "/admin", icon: "🛡️" },
        { name: "Settings", path: "/settings", icon: "⚙" },
    ];

    return (
        <div className="min-h-screen bg-[#f5f6fb] md:flex">

            {/* Sidebar */}
            <aside className="flex w-full flex-col bg-[#191932] p-5 text-white md:min-h-screen md:w-64 md:shrink-0">

                {/* Logo */}
                <div className="mb-8 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500 text-2xl font-bold">
                        ◉
                    </div>

                    <h1 className="text-2xl font-extrabold">
                        CircleUp
                    </h1>
                </div>

                <p className="mb-3 px-3 text-xs font-bold uppercase tracking-widest text-gray-500">
                    Workspace
                </p>

                {/* Navigation links */}
                <nav className="flex gap-2 overflow-x-auto md:flex-col">

                    {navigation.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                                location.pathname === item.path
                                    ? "bg-violet-600 text-white"
                                    : "text-gray-400 hover:bg-white/10 hover:text-white"
                            }`}
                        >
                            <span className="text-lg">
                                {item.icon}
                            </span>

                            {item.name}
                        </Link>
                    ))}

                </nav>

                {/* Sidebar footer */}
                <div className="mt-auto hidden rounded-2xl bg-violet-500/15 p-4 md:block">
                    <p className="font-bold text-violet-200">
                        Stay connected!
                    </p>

                    <p className="mt-2 text-xs leading-5 text-gray-400">
                        Make plans, share moments and enjoy life together.
                    </p>
                </div>

            </aside>

            {/* Main content */}
            <main className="min-w-0 flex-1 p-5 sm:p-8 lg:p-10">

                {/* Header */}
                <header className="mb-9 flex flex-wrap items-center justify-between gap-4">

                    <div>
                        <p className="text-sm font-medium text-gray-500">
                            Your personal space
                        </p>

                        <h2 className="mt-1 text-3xl font-extrabold text-[#191932]">
                            Dashboard
                        </h2>

                        <p className="mt-2 text-sm text-gray-500">
                            Here's what's happening in your circle.
                        </p>
                    </div>

                    <Link
                        to="/groups"
                        className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-violet-200 transition hover:bg-violet-700"
                    >
                        + Create Group
                    </Link>

                </header>

                {/* Summary cards */}
                <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

                    {/* Total Groups */}
                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <div className="flex items-center justify-between">
                            <p className="text-sm font-semibold text-gray-500">
                                Total Groups
                            </p>

                            <span className="rounded-xl bg-violet-100 p-3 text-xl">
                                👥
                            </span>
                        </div>

                        <h3 className="mt-5 text-3xl font-extrabold text-[#191932]">
                            {groups.length}
                        </h3>

                        <p className="mt-2 text-xs text-gray-400">
                            Your created groups
                        </p>
                    </div>

                    {/* Total Friends */}
                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <div className="flex items-center justify-between">
                            <p className="text-sm font-semibold text-gray-500">
                                Total Friends
                            </p>

                            <span className="rounded-xl bg-pink-100 p-3 text-xl">
                                💜
                            </span>
                        </div>

                        <h3 className="mt-5 text-3xl font-extrabold text-[#191932]">
                            {friends.length}
                        </h3>

                        <p className="mt-2 text-xs text-gray-400">
                            People in your circle
                        </p>
                    </div>

                    {/* Total Expenses */}
                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <div className="flex items-center justify-between">
                            <p className="text-sm font-semibold text-gray-500">
                                Total Expenses
                            </p>

                            <span className="rounded-xl bg-emerald-100 p-3 text-xl">
                                💰
                            </span>
                        </div>

                        <h3 className="mt-5 text-3xl font-extrabold text-[#191932]">
                            ₹{totalExpenses.toFixed(2)}
                        </h3>

                        <p className="mt-2 text-xs text-gray-400">
                            Recorded spending
                        </p>
                    </div>

                    {/* Total Events */}
                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <div className="flex items-center justify-between">
                            <p className="text-sm font-semibold text-gray-500">
                                Total Events
                            </p>

                            <span className="rounded-xl bg-orange-100 p-3 text-xl">
                                🎉
                            </span>
                        </div>

                        <h3 className="mt-5 text-3xl font-extrabold text-[#191932]">
                            {events.length}
                        </h3>

                        <p className="mt-2 text-xs text-gray-400">
                            Planned events
                        </p>
                    </div>

                </section>

                {/* Quick actions */}
                <section className="mt-9">

                    <h3 className="mb-5 text-xl font-extrabold text-[#191932]">
                        Quick Actions
                    </h3>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

                        <Link
                            to="/groups"
                            className="rounded-2xl border border-violet-100 bg-violet-50 p-5 transition hover:-translate-y-1"
                        >
                            <span className="text-2xl">👥</span>

                            <h4 className="mt-3 font-bold text-violet-900">
                                Create a Group
                            </h4>

                            <p className="mt-1 text-xs text-violet-700">
                                Bring people together
                            </p>
                        </Link>

                        <Link
                            to="/friends"
                            className="rounded-2xl border border-pink-100 bg-pink-50 p-5 transition hover:-translate-y-1"
                        >
                            <span className="text-2xl">🤝</span>

                            <h4 className="mt-3 font-bold text-pink-900">
                                Add a Friend
                            </h4>

                            <p className="mt-1 text-xs text-pink-700">
                                Grow your circle
                            </p>
                        </Link>

                        <Link
                            to="/expenses"
                            className="rounded-2xl border border-emerald-100 bg-emerald-50 p-5 transition hover:-translate-y-1"
                        >
                            <span className="text-2xl">💳</span>

                            <h4 className="mt-3 font-bold text-emerald-900">
                                Add Expense
                            </h4>

                            <p className="mt-1 text-xs text-emerald-700">
                                Track your spending
                            </p>
                        </Link>

                        <Link
                            to="/events"
                            className="rounded-2xl border border-orange-100 bg-orange-50 p-5 transition hover:-translate-y-1"
                        >
                            <span className="text-2xl">🎊</span>

                            <h4 className="mt-3 font-bold text-orange-900">
                                Plan an Event
                            </h4>

                            <p className="mt-1 text-xs text-orange-700">
                                Make new memories
                            </p>
                        </Link>

                    </div>
                </section>

                {/* Recent activity */}
                <section className="mt-9 grid grid-cols-1 gap-6 xl:grid-cols-2">

                    {/* Your Groups */}
                    <div className="rounded-2xl bg-white p-6 shadow-sm">

                        <div className="mb-5 flex items-center justify-between">
                            <h3 className="text-lg font-extrabold text-[#191932]">
                                Your Groups
                            </h3>

                            <Link
                                to="/groups"
                                className="text-sm font-bold text-violet-600"
                            >
                                View All →
                            </Link>
                        </div>

                        {groups.length === 0 ? (
                            <p className="rounded-xl bg-gray-50 p-5 text-sm text-gray-500">
                                No groups yet. Create your first group!
                            </p>
                        ) : (
                            groups.slice(0, 4).map((group) => (
                                <div
                                    key={group.id}
                                    className="mb-3 rounded-xl bg-violet-50 p-4"
                                >
                                    <p className="font-bold text-gray-800">
                                        {group.name}
                                    </p>

                                    <p className="mt-1 text-xs text-gray-500">
                                        {group.description || "No description"}
                                    </p>
                                </div>
                            ))
                        )}

                    </div>

                    {/* Recent Friends */}
                    <div className="rounded-2xl bg-white p-6 shadow-sm">

                        <div className="mb-5 flex items-center justify-between">
                            <h3 className="text-lg font-extrabold text-[#191932]">
                                Recent Friends
                            </h3>

                            <Link
                                to="/friends"
                                className="text-sm font-bold text-violet-600"
                            >
                                View All →
                            </Link>
                        </div>

                        {friends.length === 0 ? (
                            <p className="rounded-xl bg-gray-50 p-5 text-sm text-gray-500">
                                No friends added yet.
                            </p>
                        ) : (
                            friends.slice(0, 4).map((friend) => (
                                <div
                                    key={friend.id}
                                    className="mb-3 flex items-center gap-3 rounded-xl bg-pink-50 p-4"
                                >
                                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-pink-200 font-bold text-pink-900">
                                        {friend.name.charAt(0).toUpperCase()}
                                    </div>

                                    <div>
                                        <p className="font-bold text-gray-800">
                                            {friend.name}
                                        </p>

                                        <p className="text-xs text-gray-500">
                                            {friend.email}
                                        </p>
                                    </div>
                                </div>
                            ))
                        )}

                    </div>

                </section>

            </main>
        </div>
    );
}

export default Dashboard;
