
import { useState } from "react";
import { Link } from "react-router-dom";
import { useCircleUp } from "../context/CircleUpContext";

function Expenses() {
    const { expenses, setExpenses } = useCircleUp();

    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState("Food");
    const [search, setSearch] = useState("");

    const totalExpenses = expenses.reduce(
        (total, expense) => total + Number(expense.amount || 0),
        0
    );

    function handleAddExpense(e) {
        e.preventDefault();

        if (!title.trim() || !amount || Number(amount) <= 0) {
            alert("Enter a valid expense name and positive amount.");
            return;
        }

        const newExpense = {
            id: Date.now(),
            title: title.trim(),
            amount: Number(amount),
            category,
            date: new Date().toLocaleDateString()
        };

        setExpenses((previousExpenses) => [
            ...previousExpenses,
            newExpense
        ]);

        setTitle("");
        setAmount("");
        setCategory("Food");
    }

    function handleDeleteExpense(id) {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this expense?"
        );

        if (confirmDelete) {
            setExpenses((previousExpenses) =>
                previousExpenses.filter((expense) => expense.id !== id)
            );
        }
    }

    const filteredExpenses = expenses.filter((expense) =>
        `${expense.title} ${expense.category}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    const categories = [
        { name: "Food", icon: "🍔", color: "bg-orange-100" },
        { name: "Travel", icon: "✈️", color: "bg-blue-100" },
        { name: "Shopping", icon: "🛍️", color: "bg-pink-100" },
        { name: "Entertainment", icon: "🎬", color: "bg-purple-100" },
        { name: "Other", icon: "📌", color: "bg-gray-100" }
    ];

    const categoryTotals = categories.map((item) => ({
        ...item,
        total: expenses
            .filter((expense) => expense.category === item.name)
            .reduce((sum, expense) => sum + Number(expense.amount || 0), 0)
    }));

    return (
        <div className="min-h-screen bg-[#f0f7f4] text-gray-800 md:flex">

            {/* Sidebar */}
            <aside className="flex w-full flex-col bg-[#102d27] px-5 py-6 text-white md:sticky md:top-0 md:h-screen md:w-64 md:shrink-0">

                <Link to="/dashboard" className="mb-9 flex items-center gap-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400 text-xl text-emerald-950">
                        ◉
                    </span>
                    <span className="text-2xl font-extrabold">
                        CircleUp
                    </span>
                </Link>

                <p className="mb-3 text-xs font-bold uppercase tracking-widest text-emerald-300">
                    Workspace
                </p>

                <nav className="grid grid-cols-3 gap-2 md:flex md:flex-col">
                    {[
                        { name: "Home", icon: "🏠", link: "/dashboard" },
                        { name: "My Groups", icon: "👥", link: "/groups" },
                        { name: "Events", icon: "📅", link: "/events" },
                        { name: "Friends", icon: "🤝", link: "/friends" },
                        { name: "Expenses", icon: "💳", link: "/expenses" },
                        { name: "Settings", icon: "⚙️", link: "/settings" }
                    ].map((item) => (
                        <Link
                            key={item.name}
                            to={item.link}
                            className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                                item.name === "Expenses"
                                    ? "bg-emerald-400 text-emerald-950"
                                    : "text-gray-300 hover:bg-white/10 hover:text-white"
                            }`}
                        >
                            <span>{item.icon}</span>
                            {item.name}
                        </Link>
                    ))}
                </nav>

                <div className="mt-auto hidden rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-5 md:block">
                    <div className="text-3xl">🌱</div>
                    <h3 className="mt-3 font-bold text-emerald-300">
                        Spend Smarter
                    </h3>
                    <p className="mt-2 text-xs leading-5 text-gray-300">
                        Keep track of shared spending and make every contribution count.
                    </p>
                </div>
            </aside>

            {/* Main content */}
            <main className="min-w-0 flex-1 px-5 py-6 sm:px-8 lg:px-10">

                {/* Top bar */}
                <div className="mb-8 flex flex-wrap items-center justify-between gap-4">

                    <input
                        type="search"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search expenses or categories..."
                        className="w-full max-w-xl rounded-full border border-emerald-100 bg-white px-5 py-3 text-sm text-gray-800 shadow-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                    />

                    <Link
                        to="/settings"
                        className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-200 font-bold text-emerald-900"
                    >
                        D
                    </Link>
                </div>

                {/* Heading */}
                <section className="mb-8">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
                        MONEY MANAGEMENT
                    </p>

                    <h1 className="mt-2 text-3xl font-extrabold text-[#102d27]">
                        Expenses & Budget
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        Track your spending and manage shared expenses.
                    </p>
                </section>

                {/* Total spending banner */}
                <section className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-[#102d27] to-emerald-800 p-7 text-white shadow-lg sm:p-9">

                    <div className="relative z-10">
                        <p className="text-sm font-medium text-emerald-200">
                            TOTAL RECORDED EXPENSES
                        </p>

                        <h2 className="mt-3 text-4xl font-extrabold sm:text-5xl">
                            ₹{totalExpenses.toFixed(2)}
                        </h2>

                        <p className="mt-3 text-sm text-emerald-100">
                            You have recorded {expenses.length} expenses in CircleUp.
                        </p>
                    </div>

                    <div className="pointer-events-none absolute -right-10 -top-16 h-64 w-64 rounded-full border-[35px] border-white/10" />

                    <div className="absolute bottom-4 right-10 hidden text-7xl sm:block">
                        💰
                    </div>
                </section>

                {/* Summary cards */}
                <section className="mb-9 grid grid-cols-2 gap-4 xl:grid-cols-3">

                    <div className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
                        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-xl">
                            💸
                        </div>
                        <p className="text-sm text-gray-500">Total Spending</p>
                        <h3 className="mt-2 text-2xl font-extrabold text-[#102d27]">
                            ₹{totalExpenses.toFixed(2)}
                        </h3>
                    </div>

                    <div className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
                        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-xl">
                            🧾
                        </div>
                        <p className="text-sm text-gray-500">Transactions</p>
                        <h3 className="mt-2 text-2xl font-extrabold text-[#102d27]">
                            {expenses.length}
                        </h3>
                    </div>

                    <div className="col-span-2 rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm xl:col-span-1">
                        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-purple-100 text-xl">
                            📊
                        </div>
                        <p className="text-sm text-gray-500">Categories Used</p>
                        <h3 className="mt-2 text-2xl font-extrabold text-[#102d27]">
                            {new Set(expenses.map((expense) => expense.category)).size}
                        </h3>
                    </div>
                </section>

                <div className="grid items-start gap-8 xl:grid-cols-3">

                    {/* Add expense form */}
                    <section className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">

                        <div className="mb-6 flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-2xl">
                                ➕
                            </div>

                            <div>
                                <h2 className="font-extrabold text-[#102d27]">
                                    Add Expense
                                </h2>
                                <p className="text-xs text-gray-500">
                                    Record a new transaction
                                </p>
                            </div>
                        </div>

                        <form onSubmit={handleAddExpense} className="space-y-5">

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Expense Name
                                </label>

                                <input
                                    type="text"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    placeholder="e.g. Dinner with friends"
                                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                                    required
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Amount (₹)
                                </label>

                                <input
                                    type="number"
                                    min="0.01"
                                    step="0.01"
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                    placeholder="Enter amount"
                                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                                    required
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Category
                                </label>

                                <select
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                                >
                                    {categories.map((item) => (
                                        <option key={item.name} value={item.name}>
                                            {item.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <button
                                type="submit"
                                className="w-full rounded-xl bg-emerald-700 px-5 py-3 font-bold text-white shadow-sm transition hover:bg-emerald-800"
                            >
                                + Save Expense
                            </button>
                        </form>

                        <div className="mt-6 rounded-xl bg-emerald-50 p-4">
                            <p className="text-sm font-bold text-emerald-900">
                                💡 Smart Spending
                            </p>
                            <p className="mt-1 text-xs leading-5 text-gray-600">
                                Record your expenses regularly to keep your group spending organised.
                            </p>
                        </div>
                    </section>

                    {/* Category overview */}
                    <section className="xl:col-span-2">

                        <div className="mb-5">
                            <h2 className="text-xl font-extrabold text-[#102d27]">
                                Spending by Category
                            </h2>
                            <p className="mt-1 text-sm text-gray-500">
                                See where your money goes.
                            </p>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-2">
                            {categoryTotals.map((item) => (
                                <div
                                    key={item.name}
                                    className="flex items-center gap-4 rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm"
                                >
                                    <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-2xl ${item.color}`}>
                                        {item.icon}
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <p className="font-bold text-gray-800">
                                            {item.name}
                                        </p>
                                        <p className="mt-1 text-sm font-semibold text-emerald-700">
                                            ₹{item.total.toFixed(2)}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* Expense history */}
                <section className="mt-9 rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">

                    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h2 className="text-xl font-extrabold text-[#102d27]">
                                Recent Transactions
                            </h2>
                            <p className="mt-1 text-sm text-gray-500">
                                Your recorded expense history.
                            </p>
                        </div>

                        <span className="rounded-full bg-emerald-100 px-4 py-2 text-xs font-bold text-emerald-800">
                            {filteredExpenses.length} Records
                        </span>
                    </div>

                    {filteredExpenses.length === 0 ? (
                        <div className="rounded-xl border border-dashed border-emerald-200 py-12 text-center">
                            <div className="text-5xl">🧾</div>

                            <h3 className="mt-4 font-bold text-gray-800">
                                {search ? "No matching expenses" : "No expenses recorded"}
                            </h3>

                            <p className="mt-2 text-sm text-gray-500">
                                {search
                                    ? "Try searching for another expense."
                                    : "Add your first expense to see it here."}
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {filteredExpenses.map((expense) => (
                                <div
                                    key={expense.id}
                                    className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-gray-100 p-4 transition hover:bg-emerald-50/50"
                                >
                                    <div className="flex min-w-0 items-center gap-4">
                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-xl">
                                            {categories.find((item) => item.name === expense.category)?.icon || "📌"}
                                        </div>

                                        <div className="min-w-0">
                                            <h3 className="truncate font-bold text-gray-900">
                                                {expense.title}
                                            </h3>

                                            <p className="mt-1 text-xs text-gray-500">
                                                {expense.category || "Other"} • {expense.date || ""}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <p className="font-extrabold text-[#102d27]">
                                            ₹{Number(expense.amount).toFixed(2)}
                                        </p>

                                        <button
                                            type="button"
                                            onClick={() => handleDeleteExpense(expense.id)}
                                            className="rounded-lg bg-red-50 px-3 py-2 text-xs font-bold text-red-600 hover:bg-red-100"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                <footer className="py-8 text-center text-xs text-gray-400">
                    © 2026 CircleUp. Manage money together.
                </footer>

            </main>
        </div>
    );
}

export default Expenses;
