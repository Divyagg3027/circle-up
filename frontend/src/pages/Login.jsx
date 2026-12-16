
import { useState } from "react";
import "./Login.css";
import { Link, useNavigate } from "react-router-dom";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    function handleLogin() {
        if (email === "" || password === "") {
            alert("Please fill all the fields");
        } else {
            alert("Login details entered successfully!");
            navigate("/dashboard");
        }
    }

    return (
        <div className="login-container">
            <h1>Welcome to CircleUp!</h1>
            <p>Connect with your friends.</p>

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

            <button onClick={handleLogin}>
                Login
            </button>

            <p>
                Don't have an account?
                <Link to="/register"> Sign up</Link>
            </p>
        </div>
    );
}

export default Login;

