
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Settings() {
    const navigate = useNavigate();

    const [name, setName] = useState("CircleUp User");
    const [email, setEmail] = useState("user@example.com");
    const [notifications, setNotifications] = useState(true);
    const [emailUpdates, setEmailUpdates] = useState(false);
    const [privateAccount, setPrivateAccount] = useState(false);
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");

    function handleProfileSave(e) {
        e.preventDefault();

        if (!name.trim() || !email.trim()) {
            alert("Please enter your name and email.");
            return;
        }

        alert("Profile updated successfully!");
    }

    function handlePasswordChange(e) {
        e.preventDefault();

        if (!currentPassword || !newPassword) {
            alert("Please enter both password fields.");
            return;
        }

        if (newPassword.length < 6) {
            alert("New password must contain at least 6 characters.");
            return;
        }

        alert("Demo only: Password change is not connected to a backend.");

        setCurrentPassword("");
        setNewPassword("");
    }

    function handleLogout() {
        const confirmLogout = window.confirm(
            "Are you sure you want to logout?"
        );

        if (confirmLogout) {
            navigate("/login");
        }
    }

    return (
        <div className="min-h-screen bg-[#edf7f3] text-gray-800 md:flex">

            {/* Sidebar */}
            <aside className="flex w-full flex-col bg-[#073b35] px-5 py-6 text-white md:sticky md:top-0 md:h-screen md:w-64 md:shrink-0">

                <Link to="/dashboard" className="mb-9 flex items-center gap-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400 text-xl text-emerald-950">
                        ◉
                    </span>

                    <span className="text-2xl font-extrabold">
                        CircleUp
                    </span>
                </Link>

                <p className="mb-3 text-xs font-bold uppercase tracking-widest text-emerald-300">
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
                                item.name === "Settings"
                                    ? "bg-emerald-400 text-emerald-950"
                                    : "text-emerald-100 hover:bg-white/10"
                            }`}
                        >
                            <span>{item.icon}</span>
                            {item.name}
                        </Link>
                    ))}
                </nav>

                <div className="mt-auto hidden rounded-2xl border border-emerald-300/20 bg-emerald-300/10 p-5 md:block">
                    <div className="text-3xl">🌿</div>

                    <h3 className="mt-3 font-bold text-emerald-300">
                        Your Space
                    </h3>

                    <p className="mt-2 text-xs leading-5 text-emerald-100">
                        Manage your account and make CircleUp yours.
                    </p>
                </div>
            </aside>

            {/* Main content */}
            <main className="min-w-0 flex-1 px-5 py-6 sm:px-8 lg:px-10">

                {/* Header */}
                <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">
                            ACCOUNT CONTROL
                        </p>

                        <h1 className="mt-2 text-3xl font-extrabold text-[#073b35]">
                            Settings
                        </h1>

                        <p className="mt-2 text-sm text-gray-500">
                            Personalise your account and manage your preferences.
                        </p>
                    </div>

                    <Link
                        to="/dashboard"
                        className="rounded-xl border border-emerald-200 bg-white px-5 py-3 text-sm font-bold text-emerald-900 shadow-sm hover:bg-emerald-50"
                    >
                        ← Dashboard
                    </Link>
                </header>

                {/* Profile banner */}
                <section className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-[#073b35] to-emerald-700 p-7 text-white shadow-lg sm:p-9">

                    <div className="relative z-10 flex flex-wrap items-center gap-6">
                        <div className="flex h-20 w-20 items-center justify-center rounded-3xl border-4 border-white/30 bg-emerald-300 text-4xl font-extrabold text-emerald-950">
                            {name.charAt(0).toUpperCase()}
                        </div>

                        <div>
                            <p className="text-sm font-medium text-emerald-200">
                                YOUR CIRCLEUP ACCOUNT
                            </p>

                            <h2 className="mt-2 text-2xl font-extrabold">
                                {name}
                            </h2>

                            <p className="mt-1 text-sm text-emerald-100">
                                {email}
                            </p>
                        </div>
                    </div>

                    <div className="pointer-events-none absolute -right-10 -top-16 h-64 w-64 rounded-full border-[35px] border-white/10" />
                </section>

                <div className="grid items-start gap-7 xl:grid-cols-2">

                    {/* Profile settings */}
                    <section className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">

                        <div className="mb-6 flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-2xl">
                                👤
                            </div>

                            <div>
                                <h2 className="font-extrabold text-[#073b35]">
                                    Profile Information
                                </h2>

                                <p className="text-xs text-gray-500">
                                    Manage your personal details
                                </p>
                            </div>
                        </div>

                        <form onSubmit={handleProfileSave} className="space-y-5">

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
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
                                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full rounded-xl bg-emerald-700 px-5 py-3 font-bold text-white transition hover:bg-emerald-800"
                            >
                                Save Profile
                            </button>
                        </form>
                    </section>

                    {/* Notification preferences */}
                    <section className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">

                        <div className="mb-6 flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-2xl">
                                🔔
                            </div>

                            <div>
                                <h2 className="font-extrabold text-[#073b35]">
                                    Notifications
                                </h2>

                                <p className="text-xs text-gray-500">
                                    Choose what updates you receive
                                </p>
                            </div>
                        </div>

                        <div className="space-y-5">

                            <label className="flex cursor-pointer items-center justify-between gap-4">
                                <div>
                                    <p className="font-semibold text-gray-800">
                                        App Notifications
                                    </p>

                                    <p className="mt-1 text-xs text-gray-500">
                                        Updates about groups and events
                                    </p>
                                </div>

                                <input
                                    type="checkbox"
                                    checked={notifications}
                                    onChange={(e) => setNotifications(e.target.checked)}
                                    className="h-5 w-5 accent-emerald-700"
                                />
                            </label>

                            <div className="border-t border-gray-100" />

                            <label className="flex cursor-pointer items-center justify-between gap-4">
                                <div>
                                    <p className="font-semibold text-gray-800">
                                        Email Updates
                                    </p>

                                    <p className="mt-1 text-xs text-gray-500">
                                        Receive updates through email
                                    </p>
                                </div>

                                <input
                                    type="checkbox"
                                    checked={emailUpdates}
                                    onChange={(e) => setEmailUpdates(e.target.checked)}
                                    className="h-5 w-5 accent-emerald-700"
                                />
                            </label>
                        </div>
                    </section>

                    {/* Privacy settings */}
                    <section className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">

                        <div className="mb-6 flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-2xl">
                                🔒
                            </div>

                            <div>
                                <h2 className="font-extrabold text-[#073b35]">
                                    Privacy
                                </h2>

                                <p className="text-xs text-gray-500">
                                    Control your account visibility
                                </p>
                            </div>
                        </div>

                        <label className="flex cursor-pointer items-center justify-between gap-4">
                            <div>
                                <p className="font-semibold text-gray-800">
                                    Private Account
                                </p>

                                <p className="mt-1 text-xs text-gray-500">
                                    Keep your profile private
                                </p>
                            </div>

                            <input
                                type="checkbox"
                                checked={privateAccount}
                                onChange={(e) => setPrivateAccount(e.target.checked)}
                                className="h-5 w-5 accent-emerald-700"
                            />
                        </label>

                        <div className="mt-5 rounded-xl bg-emerald-50 p-4">
                            <p className="text-xs leading-5 text-gray-600">
                                These privacy preferences are currently stored
                                only in the page state. Backend integration is
                                needed to enforce account privacy.
                            </p>
                        </div>
                    </section>

                    {/* Security settings */}
                    <section className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">

                        <div className="mb-6 flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-100 text-2xl">
                                🛡️
                            </div>

                            <div>
                                <h2 className="font-extrabold text-[#073b35]">
                                    Account Security
                                </h2>

                                <p className="text-xs text-gray-500">
                                    Change your password
                                </p>
                            </div>
                        </div>

                        <form onSubmit={handlePasswordChange} className="space-y-4">

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Current Password
                                </label>

                                <input
                                    type="password"
                                    value={currentPassword}
                                    onChange={(e) => setCurrentPassword(e.target.value)}
                                    placeholder="Enter current password"
                                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    New Password
                                </label>

                                <input
                                    type="password"
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                    placeholder="Enter new password"
                                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full rounded-xl bg-emerald-700 px-5 py-3 font-bold text-white transition hover:bg-emerald-800"
                            >
                                Update Password
                            </button>
                        </form>
                    </section>
                </div>

                {/* Logout section */}
                <section className="mt-7 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-red-100 bg-white p-6 shadow-sm">

                    <div>
                        <h2 className="font-extrabold text-gray-900">
                            Sign Out
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            Leave your CircleUp account on this device.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={handleLogout}
                        className="rounded-xl bg-red-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-red-700"
                    >
                        Logout →
                    </button>
                </section>

                <footer className="py-8 text-center text-xs text-gray-400">
                    © 2026 CircleUp. Your community, your space.
                </footer>

            </main>
        </div>
    );
}

export default Settings;
