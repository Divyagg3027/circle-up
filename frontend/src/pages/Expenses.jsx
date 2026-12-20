
import { useState } from "react";
import { Link } from "react-router-dom";
import { useCircleUp } from "../context/CircleUpContext";

function Expenses() {
    const { expenses, setExpenses, groups } = useCircleUp();

    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState("Food");

    const totalExpenses = expenses.reduce(
        (total, expense) => total + Number(expense.amount),
        0
    );

    function handleAddExpense(e) {
        e.preventDefault();

        if (!title.trim() || !amount || Number(amount) <= 0) {
            alert("Please enter a valid title and amount.");
            return;
        }

        const newExpense = {
            id: Date.now(),
            title: title.trim(),
            amount: Number(amount),
            category: category,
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

    return (
        <div className="min-h-screen bg-green-50 text-gray-900">

            {/* Header */}
            <header className="bg-green-900 px-6 py-5 text-white shadow-md">
                <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
                    <h1 className="text-2xl font-bold">
                        CircleUp
                    </h1>

                    <nav className="flex flex-wrap gap-4 text-sm font-medium">
                        <Link to="/dashboard" className="hover:text-green-300">Dashboard</Link>
                        <Link to="/groups" className="hover:text-green-300">Groups</Link>
                        <Link to="/friends" className="hover:text-green-300">Friends</Link>
                        <Link to="/expenses" className="text-green-300">Expenses</Link>
                        <Link to="/events" className="hover:text-green-300">Events</Link>
                        <Link to="/settings" className="hover:text-green-300">Settings</Link>
                    </nav>
                </div>
            </header>

            <main className="mx-auto max-w-7xl px-6 py-10">

                {/* Page heading */}
                <div className="mb-8">
                    <h2 className="text-3xl font-bold text-green-950">
                        Expense Tracker
                    </h2>
                    <p className="mt-2 text-gray-600">
                        Track and manage your group expenses easily.
                    </p>
                </div>

                {/* Total expenses */}
                <div className="mb-8 rounded-2xl bg-green-800 p-7 text-white shadow-lg">
                    <p className="text-sm font-medium text-green-100">
                        Total Expenses
                    </p>

                    <h3 className="mt-2 text-4xl font-bold">
                        ₹{totalExpenses.toFixed(2)}
                    </h3>

                    <p className="mt-2 text-sm text-green-100">
                        {expenses.length} expense(s) recorded
                    </p>
                </div>

                <div className="grid gap-8 lg:grid-cols-3">

                    {/* Add expense form */}
                    <section className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm lg:col-span-1">
                        <h3 className="mb-5 text-xl font-bold text-green-950">
                            Add New Expense
                        </h3>

                        <form onSubmit={handleAddExpense} className="space-y-4">

                            <div>
                                <label className="mb-1 block text-sm font-semibold text-gray-700">
                                    Expense Title
                                </label>

                                <input
                                    type="text"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    placeholder="e.g. Dinner"
                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                                    required
                                />
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-semibold text-gray-700">
                                    Amount (₹)
                                </label>

                                <input
                                    type="number"
                                    min="0.01"
                                    step="0.01"
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                    placeholder="Enter amount"
                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                                    required
                                />
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-semibold text-gray-700">
                                    Category
                                </label>

                                <select
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-green-600"
                                >
                                    <option>Food</option>
                                    <option>Travel</option>
                                    <option>Shopping</option>
                                    <option>Entertainment</option>
                                    <option>Other</option>
                                </select>
                            </div>

                            <button
                                type="submit"
                                className="w-full rounded-lg bg-green-700 px-5 py-3 font-semibold text-white transition hover:bg-green-800"
                            >
                                + Add Expense
                            </button>
                        </form>
                    </section>

                    {/* Expense list */}
                    <section className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm lg:col-span-2">
                        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                            <h3 className="text-xl font-bold text-green-950">
                                Recent Expenses
                            </h3>

                            <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-800">
                                {expenses.length} Records
                            </span>
                        </div>

                        {expenses.length === 0 ? (
                            <div className="rounded-xl bg-green-50 py-12 text-center">
                                <p className="text-lg font-semibold text-gray-800">
                                    No expenses yet
                                </p>
                                <p className="mt-2 text-sm text-gray-600">
                                    Add your first expense using the form.
                                </p>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {expenses.map((expense) => (
                                    <div
                                        key={expense.id}
                                        className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-gray-200 p-4 transition hover:border-green-300 hover:bg-green-50"
                                    >
                                        <div>
                                            <h4 className="font-bold text-gray-900">
                                                {expense.title}
                                            </h4>

                                            <p className="mt-1 text-sm text-gray-600">
                                                {expense.category || "Other"} • {expense.date || ""}
                                            </p>
                                        </div>

                                        <div className="flex items-center gap-4">
                                            <span className="font-bold text-green-800">
                                                ₹{Number(expense.amount).toFixed(2)}
                                            </span>

                                            <button
                                                onClick={() => handleDeleteExpense(expense.id)}
                                                className="rounded-lg bg-red-100 px-3 py-2 text-sm font-semibold text-red-700 hover:bg-red-200"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>
                </div>

            </main>
        </div>
    );
}

export default Expenses;
