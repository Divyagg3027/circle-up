
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Settings() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    const navigate = useNavigate();

    function handleSave() {
        if (name.trim() === "" || email.trim() === "") {
            alert("Please fill all the fields");
        } else {
            alert("Profile details saved successfully!");
        }
    }

    return (
        <div>
            <button onClick={() => navigate("/dashboard")}>
                Back to Dashboard
            </button>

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
