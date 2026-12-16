
import { useState } from "react";

function Expenses() {
    const [expenseName, setExpenseName] = useState("");
    const [amount, setAmount] = useState("");

    const [expenses, setExpenses] = useState([]);

    function handleAddExpense() {
        if (expenseName === "" || amount === "") {
            alert("Please fill all the fields");
        } else if (Number(amount) <= 0) {
            alert("Enter a valid amount");
        } else {
            const newExpense = {
                name: expenseName,
                amount: Number(amount)
            };

            setExpenses([...expenses, newExpense]);

            setExpenseName("");
            setAmount("");
        }
    }

    return (
        <div>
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

            {expenses.map((expense, index) => (
                <div key={index}>
                    <h3>{expense.name}</h3>
                    <p>Amount: ₹{expense.amount}</p>
                </div>
            ))}
        </div>
    );
}

export default Expenses;
