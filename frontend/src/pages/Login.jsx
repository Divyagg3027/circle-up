
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/authApi";

function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");

    async function handleLogin(e) {
        e.preventDefault();
        setError("");

        if (!email.trim() || !password.trim()) {
            setError("Please enter your email and password.");
            return;
        }

        try {
            const response = await loginUser({
                email: email.trim(),
                password: password,
            });

            if (!response.token) {
                throw new Error("Authentication token was not received.");
            }

            localStorage.setItem("token", response.token);
            localStorage.setItem("username", response.username);
            localStorage.setItem("email", response.email);

            navigate("/dashboard");

        } catch (error) {
            setError(error.message || "Login failed. Please try again.");
        }
    }
        /*
       function handleLogin(e) {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
        setError("Please enter your email and password.");
        return;
    }

    // Temporary demo login
    localStorage.removeItem("token");
    localStorage.setItem("demoMode", "true");
    localStorage.setItem("username", email.split("@")[0]);
    localStorage.setItem("email", email.trim());

    navigate("/dashboard");
}
    */

    return (
        <div className="min-h-screen bg-[#f5f2ff] md:flex">

            {/* Left showcase panel */}
            <section className="relative flex min-h-[340px] flex-col justify-between overflow-hidden bg-[#21113f] px-7 py-8 text-white sm:px-12 md:min-h-screen md:w-1/2 lg:px-16">

                <Link to="/login" className="relative z-10 flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500 text-2xl font-bold">
                        ◉
                    </span>
                    <span className="text-2xl font-extrabold tracking-tight">
                        CircleUp
                    </span>
                </Link>

                <div className="relative z-10 my-12 max-w-lg">
                    <span className="rounded-full border border-violet-300/30 bg-violet-400/10 px-4 py-2 text-xs font-bold tracking-widest text-violet-200">
                        YOUR PEOPLE. YOUR WORLD.
                    </span>

                    <h1 className="mt-7 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
                        Life feels better
                        <span className="block text-violet-400">
                            together.
                        </span>
                    </h1>

                    <p className="mt-6 max-w-md text-sm leading-7 text-violet-200 sm:text-base">
                        Bring your friends closer, organise groups,
                        share expenses and plan unforgettable experiences
                        in one beautiful place.
                    </p>

                    <div className="mt-10 grid max-w-md grid-cols-3 gap-3">
                        <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur">
                            <div className="text-2xl">👥</div>
                            <p className="mt-3 text-xs font-bold">Friends</p>
                        </div>

                        <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur">
                            <div className="text-2xl">🎉</div>
                            <p className="mt-3 text-xs font-bold">Events</p>
                        </div>

                        <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur">
                            <div className="text-2xl">💳</div>
                            <p className="mt-3 text-xs font-bold">Expenses</p>
                        </div>
                    </div>
                </div>

                <p className="relative z-10 text-xs text-violet-300">
                    © 2026 CircleUp · Connect. Share. Celebrate.
                </p>

                <div className="pointer-events-none absolute -right-28 top-20 h-80 w-80 rounded-full border-[45px] border-violet-400/10" />
                <div className="pointer-events-none absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-violet-600/20 blur-3xl" />
            </section>

            {/* Right login panel */}
            <section className="flex flex-1 items-center justify-center px-5 py-12 sm:px-10 lg:px-16">

                <div className="w-full max-w-md">

                    <div className="mb-9 text-center md:text-left">
                        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-3xl md:mx-0">
                            👋
                        </div>

                        <p className="text-sm font-bold uppercase tracking-widest text-violet-600">
                            WELCOME BACK
                        </p>

                        <h2 className="mt-3 text-3xl font-extrabold text-[#21113f] sm:text-4xl">
                            Sign in to CircleUp
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-gray-500">
                            Your circle is waiting. Continue where you left off.
                        </p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-5">

                        <div>
                            <label className="mb-2 block text-sm font-bold text-gray-700">
                                Email Address
                            </label>

                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="you@example.com"
                                className="w-full rounded-xl border border-violet-100 bg-white px-4 py-4 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                                required
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-bold text-gray-700">
                                Password
                            </label>

                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter your password"
                                    className="w-full rounded-xl border border-violet-100 bg-white px-4 py-4 pr-20 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                                    required
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-violet-700 hover:text-violet-900"
                                >
                                    {showPassword ? "Hide" : "Show"}
                                </button>
                            </div>
                        </div>

                        {error && (
                            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                                {error}
                            </p>
                        )}

                        <button
                            type="submit"
                            className="w-full rounded-xl bg-gradient-to-r from-violet-700 to-purple-600 px-5 py-4 font-bold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-0.5 hover:from-violet-800 hover:to-purple-700"
                        >
                            Sign In →
                        </button>
                    </form>

                    <div className="my-7 flex items-center gap-4">
                        <div className="h-px flex-1 bg-violet-100" />
                        <span className="text-xs font-medium text-gray-400">
                            NEW TO CIRCLEUP?
                        </span>
                        <div className="h-px flex-1 bg-violet-100" />
                    </div>

                    <Link
                        to="/register"
                        className="block w-full rounded-xl border border-violet-200 bg-white px-5 py-4 text-center text-sm font-bold text-violet-800 transition hover:bg-violet-50"
                    >
                        Create an Account
                    </Link>

                    <p className="mt-8 text-center text-xs leading-5 text-gray-400">
                        By continuing, you agree to use CircleUp responsibly
                        and respectfully.
                    </p>
                </div>
            </section>
        </div>
    );
}

export default Login;