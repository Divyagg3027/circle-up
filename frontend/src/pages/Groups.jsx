
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCircleUp } from "../context/CircleUpContext";
import GroupCard from "./GroupCard";
import "./Groups.css";

function Groups() {
    const [groupName, setGroupName] = useState("");
    const [description, setDescription] = useState("");

    const { groups, setGroups } = useCircleUp();
    const navigate = useNavigate();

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

        setGroups((previousGroups) => [...previousGroups, newGroup]);

        setGroupName("");
        setDescription("");

        alert("Group created successfully!");
    }

    function handleDeleteGroup(id) {
        setGroups((previousGroups) =>
            previousGroups.filter((group) => group.id !== id)
        );
    }

    return (
        <div className="groups-page">
            <aside className="groups-sidebar">
                <h2>CircleUp</h2>
                <nav>
                    <button onClick={() => navigate("/dashboard")}>Dashboard</button>
                    <button onClick={() => navigate("/groups")}>My Groups</button>
                    <button onClick={() => navigate("/friends")}>Friends</button>
                    <button onClick={() => navigate("/expenses")}>Expenses</button>
                    <button onClick={() => navigate("/events")}>Events</button>
                    <button onClick={() => navigate("/settings")}>Settings</button>
                </nav>
            </aside>

            <main className="groups-content">
                <div className="groups-header">
                    <div>
                        <h1>My Groups</h1>
                        <p>Create and manage your groups with friends.</p>
                    </div>
                    <span className="groups-count">{groups.length} Groups</span>
                </div>

                <section className="groups-form">
                    <h2>Create New Group</h2>

                    <form onSubmit={handleCreateGroup}>
                        <label>Group Name</label>
                        <input
                            type="text"
                            placeholder="Enter group name"
                            value={groupName}
                            onChange={(e) => setGroupName(e.target.value)}
                            required
                        />

                        <label>Group Description</label>
                        <textarea
                            placeholder="Enter group description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            required
                        />

                        <button type="submit">+ Create Group</button>
                    </form>
                </section>

                <section className="groups-display">
                    <h2>Your Groups</h2>

                    {groups.length === 0 ? (
                        <div className="groups-empty">
                            <h3>No Groups Yet</h3>
                            <p>Create your first group to get started!</p>
                        </div>
                    ) : (
                        <div className="groups-list">
                            {groups.map((group) => (
                                <GroupCard
                                    key={group.id}
                                    group={group}
                                    onDelete={handleDeleteGroup}
                                />
                            ))}
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
}

export default Groups;
