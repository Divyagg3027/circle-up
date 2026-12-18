
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCircleUp } from "../context/CircleUpContext";
import "./Expenses.css";

function Expenses() {
    const [expenseName, setExpenseName] = useState("");
    const [amount, setAmount] = useState("");

    const { expenses, setExpenses } = useCircleUp();
    const navigate = useNavigate();

    function handleAddExpense(e) {
        e.preventDefault();

        const numericAmount = Number(amount);

        if (
            !expenseName.trim() ||
            !amount ||
            !Number.isFinite(numericAmount) ||
            numericAmount <= 0
        ) {
            alert("Enter a valid expense name and amount");
            return;
        }

        const newExpense = {
            id: Date.now(),
            name: expenseName.trim(),
            amount: numericAmount
        };

        setExpenses((previousExpenses) => [
            ...previousExpenses,
            newExpense
        ]);

        setExpenseName("");
        setAmount("");
    }

    function handleDeleteExpense(id) {
        setExpenses((previousExpenses) =>
            previousExpenses.filter((expense) => expense.id !== id)
        );
    }

    const total = expenses.reduce(
        (sum, expense) => sum + Number(expense.amount),
        0
    );

    return (
        <div className="expenses-page">
            <aside className="expenses-sidebar">
                <h2>CircleUp</h2>
                <nav>
                    <button onClick={() => navigate("/dashboard")}>Dashboard</button>
                    <button onClick={() => navigate("/groups")}>Groups</button>
                    <button onClick={() => navigate("/friends")}>Friends</button>
                    <button onClick={() => navigate("/expenses")}>Expenses</button>
                    <button onClick={() => navigate("/events")}>Events</button>
                    <button onClick={() => navigate("/settings")}>Settings</button>
                </nav>
            </aside>

            <main className="expenses-content">
                <h1>Manage Expenses</h1>
                <p>Track your shared expenses easily.</p>

                <form className="expense-form" onSubmit={handleAddExpense}>
                    <input
                        type="text"
                        placeholder="Expense name"
                        value={expenseName}
                        onChange={(e) => setExpenseName(e.target.value)}
                        required
                    />

                    <input
                        type="number"
                        placeholder="Amount in ₹"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        min="0.01"
                        step="0.01"
                        required
                    />

                    <button type="submit">Add Expense</button>
                </form>

                <h2>Total Expenses: ₹{total.toFixed(2)}</h2>
                <h2>Your Expenses</h2>

                {expenses.length === 0 ? (
                    <p>No expenses added yet.</p>
                ) : (
                    expenses.map((expense) => (
                        <div className="expense-card" key={expense.id}>
                            <div>
                                <h3>{expense.name}</h3>
                                <p>₹{Number(expense.amount).toFixed(2)}</p>
                            </div>

                            <button
                                onClick={() => handleDeleteExpense(expense.id)}
                            >
                                Delete
                            </button>
                        </div>
                    ))
                )}
            </main>
        </div>
    );
}

export default Expenses;
