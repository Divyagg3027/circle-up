
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Groups() {
    const [groupName, setGroupName] = useState("");
    const [description, setDescription] = useState("");
    const [groups, setGroups] = useState([]);

    const navigate = useNavigate();

    function handleCreateGroup() {
        if (groupName.trim() === "" || description.trim() === "") {
            alert("Please fill all the fields");
        } else {
            const newGroup = {
                id: Date.now(),
                name: groupName.trim(),
                description: description.trim()
            };

            setGroups([...groups, newGroup]);

            setGroupName("");
            setDescription("");
        }
    }

    function handleDeleteGroup(id) {
        const updatedGroups = groups.filter(
            (group) => group.id !== id
        );

        setGroups(updatedGroups);
    }

    return (
        <div>
            <button onClick={() => navigate("/dashboard")}>
                Back to Dashboard
            </button>

            <h1>My Groups</h1>

            <input
                type="text"
                placeholder="Group Name"
                value={groupName}
                onChange={(e) => setGroupName(e.target.value)}
            />

            <input
                type="text"
                placeholder="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
            />

            <button onClick={handleCreateGroup}>
                Create Group
            </button>

            <h2>My Group List</h2>

            {groups.length === 0 ? (
                <p>No groups created yet.</p>
            ) : (
                groups.map((group) => (
                    <div key={group.id}>
                        <h3>{group.name}</h3>
                        <p>{group.description}</p>

                        <button
                            onClick={() => handleDeleteGroup(group.id)}
                        >
                            Delete
                        </button>
                    </div>
                ))
            )}
        </div>
    );
}

export default Groups;
