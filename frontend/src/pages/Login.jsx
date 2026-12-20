
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    function handleLogin(e) {
        e.preventDefault();

        if (!email.trim() || !password) {
            alert("Please enter your email and password.");
            return;
        }

        alert("Login successful!");

        navigate("/dashboard");
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-950 via-purple-900 to-violet-800 px-5 py-10">

            <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">

                {/* Header */}
                <div className="bg-indigo-950 px-8 py-8 text-center text-white">
                    <h1 className="text-3xl font-bold">
                        CircleUp
                    </h1>

                    <p className="mt-2 text-sm text-indigo-200">
                        Connect. Share. Celebrate.
                    </p>
                </div>

                {/* Login form */}
                <div className="px-8 py-9">

                    <h2 className="text-2xl font-bold text-gray-900">
                        Welcome Back!
                    </h2>

                    <p className="mt-2 text-sm text-gray-600">
                        Login to continue to your CircleUp account.
                    </p>

                    <form onSubmit={handleLogin} className="mt-7 space-y-5">

                        <div>
                            <label className="mb-1 block text-sm font-semibold text-gray-700">
                                Email Address
                            </label>

                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
                                required
                            />
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-semibold text-gray-700">
                                Password
                            </label>

                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter your password"
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full rounded-lg bg-indigo-700 px-5 py-3 font-semibold text-white shadow-md transition hover:bg-indigo-800"
                        >
                            Login
                        </button>

                    </form>

                    <p className="mt-6 text-center text-sm text-gray-600">
                        Don't have an account?{" "}
                        <Link
                            to="/register"
                            className="font-bold text-indigo-700 hover:text-indigo-900"
                        >
                            Register
                        </Link>
                    </p>

                </div>
            </div>
        </div>
    );
}

export default Login;
