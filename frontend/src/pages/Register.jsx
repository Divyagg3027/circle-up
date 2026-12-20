
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register() {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    function handleRegister(e) {
        e.preventDefault();

        if (!name.trim() || !email.trim() || !password || !confirmPassword) {
            alert("Please fill in all fields.");
            return;
        }

        if (password.length < 6) {
            alert("Password must contain at least 6 characters.");
            return;
        }

        if (password !== confirmPassword) {
            alert("Passwords do not match.");
            return;
        }

        alert("Registration successful! Please login.");

        navigate("/login");
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-emerald-100 via-teal-50 to-green-100 px-5 py-10">

            <div className="w-full max-w-md overflow-hidden rounded-2xl border border-emerald-100 bg-white shadow-xl">

                {/* Heading */}
                <div className="bg-teal-800 px-8 py-8 text-center text-white">
                    <h1 className="text-3xl font-bold">
                        CircleUp
                    </h1>

                    <p className="mt-2 text-sm text-teal-100">
                        Connect. Share. Celebrate.
                    </p>
                </div>

                {/* Registration form */}
                <div className="px-8 py-8">

                    <h2 className="text-2xl font-bold text-gray-900">
                        Create Account
                    </h2>

                    <p className="mt-2 text-sm text-gray-600">
                        Join CircleUp and connect with your friends.
                    </p>

                    <form onSubmit={handleRegister} className="mt-7 space-y-5">

                        <div>
                            <label className="mb-1 block text-sm font-semibold text-gray-700">
                                Full Name
                            </label>

                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Enter your full name"
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                                required
                            />
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-semibold text-gray-700">
                                Email Address
                            </label>

                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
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
                                placeholder="Create a password"
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                                required
                            />
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-semibold text-gray-700">
                                Confirm Password
                            </label>

                            <input
                                type="password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                placeholder="Re-enter your password"
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full rounded-lg bg-teal-700 px-5 py-3 font-semibold text-white shadow-md transition hover:bg-teal-800"
                        >
                            Create Account
                        </button>

                    </form>

                    <p className="mt-6 text-center text-sm text-gray-600">
                        Already have an account?{" "}
                        <Link
                            to="/login"
                            className="font-bold text-teal-700 hover:text-teal-900"
                        >
                            Login
                        </Link>
                    </p>

                </div>
            </div>
        </div>
    );
}

export default Register;
