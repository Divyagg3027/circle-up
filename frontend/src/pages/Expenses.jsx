
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Expenses() {
    const [expenseName, setExpenseName] = useState("");
    const [amount, setAmount] = useState("");
    const [expenses, setExpenses] = useState([]);

    const navigate = useNavigate();

    function handleAddExpense() {
        if (expenseName.trim() === "" || amount === "") {
            alert("Please fill all the fields");
        } else if (Number(amount) <= 0) {
            alert("Enter a valid amount");
        } else {
            const newExpense = {
                id: Date.now(),
                name: expenseName.trim(),
                amount: Number(amount)
            };

            setExpenses([...expenses, newExpense]);

            setExpenseName("");
            setAmount("");
        }
    }

    function handleDeleteExpense(id) {
        const updatedExpenses = expenses.filter(
            (expense) => expense.id !== id
        );

        setExpenses(updatedExpenses);
    }

    return (
        <div>
            <button onClick={() => navigate("/dashboard")}>
                Back to Dashboard
            </button>

            <h1>Shared Expenses</h1>
            <p>Manage your group expenses.</p>

            <input
                type="text"
                placeholder="Expense name"
                value={expenseName}
                onChange={(e) => setExpenseName(e.target.value)}
            />

            <input
                type="number"
                placeholder="Amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
            />

            <button onClick={handleAddExpense}>
                Add Expense
            </button>

            <h2>Expense List</h2>

            {expenses.length === 0 ? (
                <p>No expenses added yet.</p>
            ) : (
                expenses.map((expense) => (
                    <div key={expense.id}>
                        <h3>{expense.name}</h3>

                        <p>Amount: ₹{expense.amount}</p>

                        <button
                            onClick={() => handleDeleteExpense(expense.id)}
                        >
                            Delete
                        </button>
                    </div>
                ))
            )}
        </div>
    );
}

export default Expenses;
