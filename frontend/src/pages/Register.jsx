import { useState } from "react";

function Register() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    function handleRegister(e) {

        e.preventDefault();

        if (name === "" || email === "") {
            alert("Please fill all fields");
        } else {
            alert("Registration successful!");
        }
    }

    return (
        <div>
            <h1>Register</h1>

            <form onSubmit={handleRegister}>

                <input
                    type="text"
                    placeholder="Enter name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    type="email"
                    placeholder="Enter email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <button type="submit">
                    Create Account
                </button>

            </form>
        </div>
    );
}

export default Register;