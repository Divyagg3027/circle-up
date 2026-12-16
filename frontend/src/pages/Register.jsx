
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Register.css";

function Register() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const navigate = useNavigate();

    function handleRegister() {

        if (!name || !email || !password || !confirmPassword) {
            alert("Please fill all the fields");
        }
        else if (password !== confirmPassword) {
            alert("Passwords do not match");
        }
        else {
            alert("Account created successfully!");
            navigate("/login");
        }
    }

    return (
        <div className="register-container">

            <h1>Join CircleUp!</h1>
            <p>Create your account and connect with friends.</p>

            <input
                type="text"
                placeholder="Name:"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <input
                type="email"
                placeholder="Email:"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <input
                type="password"
                placeholder="Password:"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            <input
                type="password"
                placeholder="Confirm Password:"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
            />

            <button onClick={handleRegister}>
                Create Account
            </button>

            <p>
                Already have an account?
                <Link to="/login"> Login</Link>
            </p>

        </div>
    );
}

export default Register;
