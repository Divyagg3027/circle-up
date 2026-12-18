
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCircleUp } from "../context/CircleUpContext";
import "./Friends.css";

function Friends() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [search, setSearch] = useState("");

    const { friends, setFriends } = useCircleUp();
    const navigate = useNavigate();

    function handleAddFriend(e) {
        e.preventDefault();

        if (!name.trim() || !email.trim()) {
            alert("Please enter name and email");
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
        setFriends((previousFriends) =>
            previousFriends.filter((friend) => friend.id !== id)
        );
    }

    const filteredFriends = friends.filter((friend) =>
        friend.name.toLowerCase().includes(search.toLowerCase()) ||
        friend.email.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="friends-page">
            <aside className="friends-sidebar">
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

            <main className="friends-content">
                <div className="friends-heading">
                    <h1>My Friends</h1>
                    <p>Connect and manage your friends.</p>
                </div>

                <section>
                    <h2>Add New Friend</h2>

                    <form onSubmit={handleAddFriend}>
                        <input
                            type="text"
                            placeholder="Friend name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />

                        <input
                            type="email"
                            placeholder="Friend email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />

                        <button type="submit">Add Friend</button>
                    </form>
                </section>

                <h2>Your Friends ({friends.length})</h2>

                <input
                    className="friends-search"
                    type="text"
                    placeholder="Search friends..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <div className="friends-grid">
                    {filteredFriends.length === 0 ? (
                        <p>No friends found.</p>
                    ) : (
                        filteredFriends.map((friend) => (
                            <div className="friend-card" key={friend.id}>
                                <div className="friend-avatar">
                                    {friend.name.charAt(0).toUpperCase()}
                                </div>

                                <h3>{friend.name}</h3>
                                <p className="friend-email">{friend.email}</p>

                                <button
                                    onClick={() => handleDeleteFriend(friend.id)}
                                >
                                    Remove Friend
                                </button>
                            </div>
                        ))
                    )}
                </div>
            </main>
        </div>
    );
}

export default Friends;
