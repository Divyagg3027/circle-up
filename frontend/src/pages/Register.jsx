
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/authApi";

function Register() {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleRegister(e) {
        e.preventDefault();
        setError("");

        if (
            !name.trim() ||
            !email.trim() ||
            !password ||
            !confirmPassword
        ) {
            setError("Please fill in all fields.");
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            setError("Please enter a valid email address.");
            return;
        }

        // Java backend requires at least 8 characters
        if (password.length < 8) {
            setError("Password must contain at least 8 characters.");
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        try {
            setLoading(true);

            // Call Java Registration API
            const response = await registerUser({
                username: name.trim(),
                email: email.trim(),
                password: password,
            });

            alert(response.message || "Registration successful! Please log in.");

            navigate("/login");

        } catch (error) {
            setError(
                error.message || "Registration failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen bg-[#effaf5] lg:flex">

            {/* Left information panel */}
            <section className="relative flex min-h-[300px] flex-col justify-between overflow-hidden bg-[#073b35] px-7 py-8 text-white sm:px-12 lg:min-h-screen lg:w-[43%] lg:px-14">

                <Link
                    to="/login"
                    className="relative z-10 flex items-center gap-3"
                >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-400 text-2xl font-bold text-[#073b35]">
                        ◉
                    </div>

                    <span className="text-2xl font-extrabold tracking-tight">
                        CircleUp
                    </span>
                </Link>

                <div className="relative z-10 my-12">

                    <span className="rounded-full border border-emerald-300/30 bg-emerald-300/10 px-4 py-2 text-xs font-bold tracking-widest text-emerald-200">
                        START YOUR JOURNEY
                    </span>

                    <h1 className="mt-7 text-4xl font-extrabold leading-tight sm:text-5xl">
                        Your circle
                        <span className="block text-emerald-300">
                            starts here.
                        </span>
                    </h1>

                    <p className="mt-6 max-w-md text-sm leading-7 text-emerald-100/80 sm:text-base">
                        Make plans, build memories and stay connected.
                        Everything you need to enjoy life with your
                        favourite people.
                    </p>

                    <div className="mt-10 space-y-5">

                        <div className="flex items-center gap-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                                👥
                            </div>

                            <div>
                                <p className="font-bold">
                                    Build your circle
                                </p>

                                <p className="text-xs text-emerald-100/60">
                                    Keep your favourite people close.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                                💸
                            </div>

                            <div>
                                <p className="font-bold">
                                    Share expenses
                                </p>

                                <p className="text-xs text-emerald-100/60">
                                    Organise shared spending easily.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                                🎊
                            </div>

                            <div>
                                <p className="font-bold">
                                    Create memories
                                </p>

                                <p className="text-xs text-emerald-100/60">
                                    Plan events and enjoy together.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>

                <p className="relative z-10 text-xs text-emerald-200/60">
                    © 2026 CircleUp. Made for your circle.
                </p>

                <div className="pointer-events-none absolute -right-28 -top-24 h-80 w-80 rounded-full border-[45px] border-emerald-300/10" />

                <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-emerald-400/20 blur-3xl" />

            </section>

            {/* Registration form */}
            <section className="flex flex-1 items-center justify-center px-5 py-12 sm:px-10 lg:px-14">

                <div className="w-full max-w-lg">

                    <div className="mb-8">

                        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-3xl">
                            ✨
                        </div>

                        <p className="text-sm font-bold uppercase tracking-widest text-emerald-700">
                            CREATE YOUR ACCOUNT
                        </p>

                        <h2 className="mt-3 text-3xl font-extrabold text-[#073b35] sm:text-4xl">
                            Join your circle
                        </h2>

                        <p className="mt-3 text-sm text-gray-500">
                            Sign up and make every moment more connected.
                        </p>

                    </div>

                    <form
                        onSubmit={handleRegister}
                        className="space-y-4"
                    >

                        {/* Error message */}
                        {error && (
                            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                                {error}
                            </p>
                        )}

                        {/* Full Name */}
                        <div>

                            <label className="mb-2 block text-sm font-bold text-gray-700">
                                Full Name
                            </label>

                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Enter your full name"
                                className="w-full rounded-xl border border-emerald-100 bg-white px-4 py-3.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
                                required
                            />

                        </div>

                        {/* Email */}
                        <div>

                            <label className="mb-2 block text-sm font-bold text-gray-700">
                                Email Address
                            </label>

                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="you@example.com"
                                className="w-full rounded-xl border border-emerald-100 bg-white px-4 py-3.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
                                required
                            />

                        </div>

                        {/* Password */}
                        <div>

                            <label className="mb-2 block text-sm font-bold text-gray-700">
                                Password
                            </label>

                            <input
                                type={showPassword ? "text" : "password"}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Create a password (minimum 8 characters)"
                                className="w-full rounded-xl border border-emerald-100 bg-white px-4 py-3.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
                                required
                            />

                        </div>

                        {/* Confirm Password */}
                        <div>

                            <div className="mb-2 flex items-center justify-between">

                                <label className="text-sm font-bold text-gray-700">
                                    Confirm Password
                                </label>

                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowPassword(!showPassword)
                                    }
                                    className="text-xs font-bold text-emerald-700 hover:text-emerald-900"
                                >
                                    {showPassword
                                        ? "Hide passwords"
                                        : "Show passwords"}
                                </button>

                            </div>

                            <input
                                type={showPassword ? "text" : "password"}
                                value={confirmPassword}
                                onChange={(e) =>
                                    setConfirmPassword(e.target.value)
                                }
                                placeholder="Re-enter your password"
                                className="w-full rounded-xl border border-emerald-100 bg-white px-4 py-3.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
                                required
                            />

                        </div>

                        {/* Submit button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="mt-3 w-full rounded-xl bg-[#087f68] px-5 py-4 font-bold text-white shadow-lg shadow-emerald-200 transition hover:-translate-y-0.5 hover:bg-[#066653] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading
                                ? "Creating Account..."
                                : "Create Account →"}
                        </button>

                    </form>

                    <p className="mt-7 text-center text-sm text-gray-600">

                        Already have an account?{" "}

                        <Link
                            to="/login"
                            className="font-bold text-emerald-700 hover:text-emerald-900"
                        >
                            Sign In
                        </Link>

                    </p>

                    <p className="mt-6 text-center text-xs text-gray-400">
                        © 2026 CircleUp · Connect. Share. Celebrate.
                    </p>

                </div>

            </section>
        </div>
    );
}

export default Register;