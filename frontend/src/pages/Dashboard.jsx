
import { Link } from "react-router-dom";
import { useCircleUp } from "../context/CircleUpContext";

function Dashboard() {
    const {
        groups,
        friends,
        expenses,
        events
    } = useCircleUp();

    const totalExpenses = expenses.reduce(
        (total, expense) => total + Number(expense.amount),
        0
    );

    return (
        <div className="min-h-screen bg-slate-100 text-slate-800">

            {/* Header */}
            <header className="flex flex-col gap-4 bg-slate-900 px-8 py-6 text-white sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-3xl font-bold">
                        CircleUp
                    </h1>
                    <p className="mt-1 text-sm text-slate-300">
                        Connect, share and manage together.
                    </p>
                </div>

                <div className="rounded-xl bg-slate-800 px-5 py-3">
                    <p className="text-sm text-slate-300">
                        Welcome back!
                    </p>
                    <p className="font-semibold">
                        Your Dashboard
                    </p>
                </div>
            </header>

            {/* Main Content */}
            <main className="mx-auto max-w-7xl px-5 py-8">

                {/* Summary Cards */}
                <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <p className="text-sm font-medium text-slate-500">
                            Total Groups
                        </p>
                        <h2 className="mt-3 text-3xl font-bold text-indigo-600">
                            {groups.length}
                        </h2>
                    </div>

                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <p className="text-sm font-medium text-slate-500">
                            Total Friends
                        </p>
                        <h2 className="mt-3 text-3xl font-bold text-blue-600">
                            {friends.length}
                        </h2>
                    </div>

                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <p className="text-sm font-medium text-slate-500">
                            Total Expenses
                        </p>
                        <h2 className="mt-3 text-3xl font-bold text-green-600">
                            ₹{totalExpenses.toFixed(2)}
                        </h2>
                    </div>

                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <p className="text-sm font-medium text-slate-500">
                            Total Events
                        </p>
                        <h2 className="mt-3 text-3xl font-bold text-orange-600">
                            {events.length}
                        </h2>
                    </div>

                </section>

                {/* Quick Actions */}
                <section className="mt-10">
                    <h2 className="mb-5 text-2xl font-bold text-slate-900">
                        Quick Actions
                    </h2>

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">

                        <Link to="/groups"
                            className="rounded-xl bg-indigo-600 p-5 text-center font-semibold text-white shadow transition hover:bg-indigo-700">
                            Groups
                        </Link>

                        <Link to="/friends"
                            className="rounded-xl bg-blue-600 p-5 text-center font-semibold text-white shadow transition hover:bg-blue-700">
                            Friends
                        </Link>

                        <Link to="/expenses"
                            className="rounded-xl bg-green-600 p-5 text-center font-semibold text-white shadow transition hover:bg-green-700">
                            Expenses
                        </Link>

                        <Link to="/events"
                            className="rounded-xl bg-orange-600 p-5 text-center font-semibold text-white shadow transition hover:bg-orange-700">
                            Events
                        </Link>

                        <Link to="/settings"
                            className="rounded-xl bg-slate-700 p-5 text-center font-semibold text-white shadow transition hover:bg-slate-800">
                            Settings
                        </Link>

                    </div>
                </section>

                {/* Recent Activity */}
                <section className="mt-10">
                    <h2 className="mb-5 text-2xl font-bold text-slate-900">
                        Recent Activity
                    </h2>

                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

                        {/* Groups */}
                        <div className="rounded-2xl bg-white p-6 shadow-sm">
                            <h3 className="mb-4 text-xl font-bold text-indigo-700">
                                Your Groups
                            </h3>

                            {groups.length === 0 ? (
                                <p className="text-slate-500">
                                    No groups available.
                                </p>
                            ) : (
                                groups.map((group) => (
                                    <div key={group.id}
                                        className="mb-3 rounded-lg bg-indigo-50 p-4">
                                        <p className="font-semibold text-slate-800">
                                            {group.name}
                                        </p>
                                        <p className="text-sm text-slate-600">
                                            {group.description}
                                        </p>
                                    </div>
                                ))
                            )}
                        </div>

                        {/* Friends */}
                        <div className="rounded-2xl bg-white p-6 shadow-sm">
                            <h3 className="mb-4 text-xl font-bold text-blue-700">
                                Your Friends
                            </h3>

                            {friends.length === 0 ? (
                                <p className="text-slate-500">
                                    No friends added.
                                </p>
                            ) : (
                                friends.map((friend) => (
                                    <div key={friend.id}
                                        className="mb-3 rounded-lg bg-blue-50 p-4">
                                        <p className="font-semibold text-slate-800">
                                            {friend.name}
                                        </p>
                                        <p className="text-sm text-slate-600">
                                            {friend.email}
                                        </p>
                                    </div>
                                ))
                            )}
                        </div>

                        {/* Expenses */}
                        <div className="rounded-2xl bg-white p-6 shadow-sm">
                            <h3 className="mb-4 text-xl font-bold text-green-700">
                                Your Expenses
                            </h3>

                            {expenses.length === 0 ? (
                                <p className="text-slate-500">
                                    No expenses added.
                                </p>
                            ) : (
                                expenses.map((expense) => (
                                    <div key={expense.id}
                                        className="mb-3 rounded-lg bg-green-50 p-4">
                                        <p className="font-semibold text-slate-800">
                                            {expense.name}
                                        </p>
                                        <p className="text-sm text-slate-600">
                                            ₹{Number(expense.amount).toFixed(2)}
                                        </p>
                                    </div>
                                ))
                            )}
                        </div>

                        {/* Events */}
                        <div className="rounded-2xl bg-white p-6 shadow-sm">
                            <h3 className="mb-4 text-xl font-bold text-orange-700">
                                Your Events
                            </h3>

                            {events.length === 0 ? (
                                <p className="text-slate-500">
                                    No events created.
                                </p>
                            ) : (
                                events.map((event) => (
                                    <div key={event.id}
                                        className="mb-3 rounded-lg bg-orange-50 p-4">
                                        <p className="font-semibold text-slate-800">
                                            {event.name}
                                        </p>
                                        <p className="text-sm text-slate-600">
                                            {event.date}
                                        </p>
                                        <p className="text-sm text-slate-600">
                                            {event.location}
                                        </p>
                                    </div>
                                ))
                            )}
                        </div>

                    </div>
                </section>

            </main>
        </div>
    );
}

export default Dashboard;
