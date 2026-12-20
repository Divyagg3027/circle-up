
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Settings() {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [notifications, setNotifications] = useState(true);
    const [privateAccount, setPrivateAccount] = useState(false);
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");

    function handleProfileUpdate(e) {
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
            alert("Please enter both passwords.");
            return;
        }

        if (newPassword.length < 6) {
            alert("New password must contain at least 6 characters.");
            return;
        }

        alert("Password changed successfully!");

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
        <div className="min-h-screen bg-emerald-50 text-gray-900">

            {/* Header */}
            <header className="bg-teal-950 px-6 py-5 text-white shadow-md">
                <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
                    <h1 className="text-2xl font-bold">
                        CircleUp
                    </h1>

                    <nav className="flex flex-wrap gap-4 text-sm font-medium">
                        <Link to="/dashboard" className="hover:text-emerald-300">Dashboard</Link>
                        <Link to="/groups" className="hover:text-emerald-300">Groups</Link>
                        <Link to="/friends" className="hover:text-emerald-300">Friends</Link>
                        <Link to="/expenses" className="hover:text-emerald-300">Expenses</Link>
                        <Link to="/events" className="hover:text-emerald-300">Events</Link>
                        <Link to="/settings" className="text-emerald-300">Settings</Link>
                    </nav>
                </div>
            </header>

            <main className="mx-auto max-w-4xl px-6 py-10">

                {/* Heading */}
                <div className="mb-8">
                    <h2 className="text-3xl font-bold text-teal-950">
                        Account Settings
                    </h2>

                    <p className="mt-2 text-gray-600">
                        Manage your profile, security and preferences.
                    </p>
                </div>

                {/* Profile section */}
                <section className="mb-7 rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">
                    <h3 className="mb-5 text-xl font-bold text-teal-950">
                        Profile Information
                    </h3>

                    <form onSubmit={handleProfileUpdate} className="space-y-4">

                        <div>
                            <label className="mb-1 block text-sm font-semibold text-gray-700">
                                Full Name
                            </label>

                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Enter your name"
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none focus:border-teal-600 focus:ring-2 focus:ring-emerald-100"
                                required
                            />
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-semibold text-gray-700">
                                Email Address
                            </label>

                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none focus:border-teal-600 focus:ring-2 focus:ring-emerald-100"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="rounded-lg bg-teal-700 px-6 py-3 font-semibold text-white transition hover:bg-teal-800"
                        >
                            Save Profile
                        </button>
                    </form>
                </section>

                {/* Password section */}
                <section className="mb-7 rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">
                    <h3 className="mb-5 text-xl font-bold text-teal-950">
                        Change Password
                    </h3>

                    <form onSubmit={handlePasswordChange} className="space-y-4">

                        <div>
                            <label className="mb-1 block text-sm font-semibold text-gray-700">
                                Current Password
                            </label>

                            <input
                                type="password"
                                value={currentPassword}
                                onChange={(e) => setCurrentPassword(e.target.value)}
                                placeholder="Enter current password"
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none focus:border-teal-600"
                                required
                            />
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-semibold text-gray-700">
                                New Password
                            </label>

                            <input
                                type="password"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                placeholder="Enter new password"
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none focus:border-teal-600"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="rounded-lg bg-emerald-700 px-6 py-3 font-semibold text-white transition hover:bg-emerald-800"
                        >
                            Update Password
                        </button>
                    </form>
                </section>

                {/* Preferences */}
                <section className="mb-7 rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">
                    <h3 className="mb-5 text-xl font-bold text-teal-950">
                        Preferences
                    </h3>

                    <div className="space-y-5">

                        <label className="flex cursor-pointer items-center justify-between gap-4">
                            <div>
                                <p className="font-semibold text-gray-800">
                                    Email Notifications
                                </p>

                                <p className="text-sm text-gray-500">
                                    Receive updates about your groups and events.
                                </p>
                            </div>

                            <input
                                type="checkbox"
                                checked={notifications}
                                onChange={(e) => setNotifications(e.target.checked)}
                                className="h-5 w-5 accent-teal-700"
                            />
                        </label>

                        <hr className="border-gray-200" />

                        <label className="flex cursor-pointer items-center justify-between gap-4">
                            <div>
                                <p className="font-semibold text-gray-800">
                                    Private Account
                                </p>

                                <p className="text-sm text-gray-500">
                                    Keep your profile private.
                                </p>
                            </div>

                            <input
                                type="checkbox"
                                checked={privateAccount}
                                onChange={(e) => setPrivateAccount(e.target.checked)}
                                className="h-5 w-5 accent-teal-700"
                            />
                        </label>
                    </div>
                </section>

                {/* Logout */}
                <section className="rounded-2xl border border-red-100 bg-white p-6 shadow-sm">
                    <h3 className="text-xl font-bold text-gray-900">
                        Logout
                    </h3>

                    <p className="mt-2 text-sm text-gray-600">
                        Sign out of your CircleUp account.
                    </p>

                    <button
                        onClick={handleLogout}
                        className="mt-5 rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700"
                    >
                        Logout
                    </button>
                </section>

            </main>
        </div>
    );
}

export default Settings;
