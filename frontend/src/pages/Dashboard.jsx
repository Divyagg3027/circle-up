
import { Link } from "react-router-dom";
import { useCircleUp } from "../context/CircleUpContext";
import "./Dashboard.css";

function Dashboard() {
    const { groups, friends, expenses, events } = useCircleUp();

    const totalExpenses = expenses.reduce(
        (total, expense) => total + Number(expense.amount),
        0
    );

    return (
        <div className="dashboard-container">
            <aside className="sidebar">
                <h2>CircleUp</h2>

                <nav>
                    <p><Link to="/dashboard">Dashboard</Link></p>
                    <p><Link to="/groups">My Groups</Link></p>
                    <p><Link to="/friends">Friends</Link></p>
                    <p><Link to="/expenses">Expenses</Link></p>
                    <p><Link to="/events">Events</Link></p>
                    <p><Link to="/settings">Settings</Link></p>
                    <p><Link to="/login">Logout</Link></p>
                </nav>
            </aside>

            <main className="dashboard-content">
                <header className="dashboard-header">
                    <div>
                        <h1>Welcome to CircleUp!</h1>
                        <p>Manage your friends, groups, expenses and events.</p>
                    </div>
                    <div className="dashboard-profile">D</div>
                </header>

                <section className="dashboard-cards">
                    <div className="dashboard-card">
                        <h3>My Groups</h3>
                        <h2>{groups.length}</h2>
                    </div>

                    <div className="dashboard-card">
                        <h3>My Friends</h3>
                        <h2>{friends.length}</h2>
                    </div>

                    <div className="dashboard-card">
                        <h3>Total Expenses</h3>
                        <h2>₹{totalExpenses.toFixed(2)}</h2>
                    </div>

                    <div className="dashboard-card">
                        <h3>Upcoming Events</h3>
                        <h2>{events.length}</h2>
                    </div>
                </section>

                <section className="quick-actions">
                    <h2>Quick Actions</h2>
                    <div className="action-buttons">
                        <Link to="/groups">+ Create Group</Link>
                        <Link to="/friends">+ Add Friend</Link>
                        <Link to="/expenses">+ Add Expense</Link>
                        <Link to="/events">+ Create Event</Link>
                    </div>
                </section>

                <section className="recent-activity">
                    <h2>My Groups</h2>
                    {groups.length === 0 ? (
                        <p>No groups created yet.</p>
                    ) : (
                        groups.map((group) => (
                            <div className="activity-item" key={group.id}>
                                <h4>{group.name}</h4>
                                <p>{group.description}</p>
                            </div>
                        ))
                    )}
                </section>

                <section className="recent-activity">
                    <h2>My Friends</h2>
                    {friends.length === 0 ? (
                        <p>No friends added yet.</p>
                    ) : (
                        friends.map((friend) => (
                            <div className="activity-item" key={friend.id}>
                                <h4>{friend.name}</h4>
                                <p>{friend.email}</p>
                            </div>
                        ))
                    )}
                </section>

                <section className="recent-activity">
                    <h2>My Expenses</h2>
                    {expenses.length === 0 ? (
                        <p>No expenses added yet.</p>
                    ) : (
                        expenses.map((expense) => (
                            <div className="activity-item" key={expense.id}>
                                <h4>{expense.name}</h4>
                                <p>₹{Number(expense.amount).toFixed(2)}</p>
                            </div>
                        ))
                    )}
                </section>

                <section className="recent-activity">
                    <h2>My Events</h2>
                    {events.length === 0 ? (
                        <p>No events created yet.</p>
                    ) : (
                        events.map((event) => (
                            <div className="activity-item" key={event.id}>
                                <h4>{event.name}</h4>
                                <p>Date: {event.date}</p>
                                <p>Location: {event.location}</p>
                            </div>
                        ))
                    )}
                </section>
            </main>
        </div>
    );
}

export default Dashboard;
