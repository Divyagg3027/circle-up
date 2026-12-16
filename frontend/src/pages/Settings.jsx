
import { useState } from "react";

function Settings() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    function handleSave() {
        if (name === "" || email === "") {
            alert("Please fill all the fields");
        } else {
            alert("Profile details saved successfully!");
        }
    }

    return (
        <div>
            <h1>Account Settings</h1>
            <p>Manage your CircleUp profile.</p>

            <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <button onClick={handleSave}>
                Save Changes
            </button>
        </div>
    );
}

export default Settings;
