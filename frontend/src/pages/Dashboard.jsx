
import "./Dashboard.css";
import { Link } from "react-router-dom";
function Dashboard() {
    return (
        <div className="dashboard-container">

            <aside className="sidebar">
                <h2>CircleUp</h2>

                <nav>
                    <p> <Link to="/dashboard">Dashboard</Link></p>
                  <p> <Link to="/groups">My Groups</Link></p>
                  <p>  <Link to="/friends">Friends</Link>   </p>                 
                    <p><Link to="/expenses">Expenses</Link></p>
                    <p><Link to="/events">Events</Link></p>
                    <p><Link to="/settings">Settings</Link></p>
                </nav>
            </aside>

            <main className="dashboard-content">

                <h1>Welcome to CircleUp!</h1>
                <p>Connect, share and enjoy with your friends.</p>

                <div className="dashboard-cards">

                    <div className="dashboard-card">
                        <h3>My Groups</h3>
                        <p>Explore your groups</p>
                    </div>

                    <div className="dashboard-card">
                        <h3>Friends</h3>
                        <p>Stay connected</p>
                    </div>

                    <div className="dashboard-card">
                        <h3>Expenses</h3>
                        <p>Manage shared expenses</p>
                    </div>

                    <div className="dashboard-card">
                        <h3>Events</h3>
                        <p>Plan your next meetup</p>
                    </div>

                </div>

            </main>

        </div>
    );
}

export default Dashboard;
