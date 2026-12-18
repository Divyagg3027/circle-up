
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Settings.css";

function Settings() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");

    const [notifications, setNotifications] = useState({
        groups: true,
        events: true,
        expenses: true
    });

    const [privacy, setPrivacy] = useState({
        profileVisible: true,
        locationSharing: false
    });

    const navigate = useNavigate();

    function handleSaveProfile(e) {
        e.preventDefault();

        if (!name.trim() || !email.trim() || !email.includes("@")) {
            alert("Please enter a valid name and email");
            return;
        }

        alert("Profile saved successfully!");
    }

    function handleChangePassword(e) {
        e.preventDefault();

        if (!currentPassword || !newPassword) {
            alert("Please fill both password fields");
            return;
        }

        if (newPassword.length < 6) {
            alert("New password must contain at least 6 characters");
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
        <div className="settings-page">
            <aside className="settings-sidebar">
                <h2>CircleUp</h2>

                <nav>
                    <button onClick={() => navigate("/dashboard")}>Dashboard</button>
                    <button onClick={() => navigate("/groups")}>Groups</button>
                    <button onClick={() => navigate("/friends")}>Friends</button>
                    <button onClick={() => navigate("/expenses")}>Expenses</button>
                    <button onClick={() => navigate("/events")}>Events</button>
                    <button onClick={() => navigate("/settings")}>Settings</button>
                </nav>
            </aside>

            <main className="settings-content">
                <h1>Settings</h1>
                <p>Manage your CircleUp account and preferences.</p>

                <section className="settings-section">
                    <h2>Profile Settings</h2>

                    <form onSubmit={handleSaveProfile}>
                        <label>Full Name</label>
                        <input
                            type="text"
                            placeholder="Enter your name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />

                        <label>Email Address</label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />

                        <button type="submit">Save Profile</button>
                    </form>
                </section>

                <section className="settings-section">
                    <h2>Change Password</h2>

                    <form onSubmit={handleChangePassword}>
                        <label>Current Password</label>
                        <input
                            type="password"
                            value={currentPassword}
                            onChange={(e) => setCurrentPassword(e.target.value)}
                            required
                        />

                        <label>New Password</label>
                        <input
                            type="password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            required
                        />

                        <button type="submit">Change Password</button>
                    </form>
                </section>

                <section className="settings-section">
                    <h2>Notification Preferences</h2>

                    <label>
                        <input
                            type="checkbox"
                            checked={notifications.groups}
                            onChange={(e) =>
                                setNotifications((previous) => ({
                                    ...previous,
                                    groups: e.target.checked
                                }))
                            }
                        />
                        Group Notifications
                    </label>

                    <label>
                        <input
                            type="checkbox"
                            checked={notifications.events}
                            onChange={(e) =>
                                setNotifications((previous) => ({
                                    ...previous,
                                    events: e.target.checked
                                }))
                            }
                        />
                        Event Notifications
                    </label>

                    <label>
                        <input
                            type="checkbox"
                            checked={notifications.expenses}
                            onChange={(e) =>
                                setNotifications((previous) => ({
                                    ...previous,
                                    expenses: e.target.checked
                                }))
                            }
                        />
                        Expense Notifications
                    </label>
                </section>

                <section className="settings-section">
                    <h2>Privacy Settings</h2>

                    <label>
                        <input
                            type="checkbox"
                            checked={privacy.profileVisible}
                            onChange={(e) =>
                                setPrivacy((previous) => ({
                                    ...previous,
                                    profileVisible: e.target.checked
                                }))
                            }
                        />
                        Make my profile visible
                    </label>

                    <label>
                        <input
                            type="checkbox"
                            checked={privacy.locationSharing}
                            onChange={(e) =>
                                setPrivacy((previous) => ({
                                    ...previous,
                                    locationSharing: e.target.checked
                                }))
                            }
                        />
                        Allow location sharing
                    </label>
                </section>

                <button className="logout-button" onClick={handleLogout}>
                    Logout
                </button>
            </main>
        </div>
    );
}

export default Settings;
