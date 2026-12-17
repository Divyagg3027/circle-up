
import "./Dashboard.css";
import { Link } from "react-router-dom";

function Dashboard() {
    return (
        <div className="dashboard-container">
            <aside className="sidebar">
                <h2>CircleUp</h2>

                <nav className="sidebar-nav">
                    <Link to="/dashboard">Dashboard</Link>
                    <Link to="/groups">My Groups</Link>
                    <Link to="/friends">Friends</Link>
                    <Link to="/expenses">Expenses</Link>
                    <Link to="/events">Events</Link>
                    <Link to="/settings">Settings</Link>
                </nav>
            </aside>

            <main className="dashboard-content">
                <div className="dashboard-header">
                    <h1>Welcome to CircleUp!</h1>
                    <p>Connect, share and enjoy with your friends.</p>
                </div>

                <div className="dashboard-cards">
                    <div className="dashboard-card">
                        <h3>My Groups</h3>
                        <p>Create groups and connect with your friends.</p>
                        <Link to="/groups">Explore Groups</Link>
                    </div>

                    <div className="dashboard-card">
                        <h3>Friends</h3>
                        <p>Stay connected with your friends.</p>
                        <Link to="/friends">View Friends</Link>
                    </div>

                    <div className="dashboard-card">
                        <h3>Expenses</h3>
                        <p>Manage and track shared expenses.</p>
                        <Link to="/expenses">Manage Expenses</Link>
                    </div>

                    <div className="dashboard-card">
                        <h3>Events</h3>
                        <p>Plan your next meetup with friends.</p>
                        <Link to="/events">View Events</Link>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default Dashboard;
