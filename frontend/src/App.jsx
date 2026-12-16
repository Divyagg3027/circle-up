
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Groups from "./pages/Groups";
import Friends from "./pages/Friends";
import Expenses from "./pages/Expenses";
import Events from "./pages/Events";
import Settings from "./pages/Settings";
function App() {
    return (
        <BrowserRouter>

            <nav>
                <Link to="/login">Login</Link>
                {" | "}
                <Link to="/register">Register</Link>
            </nav>

            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/groups" element={<Groups />} />
                <Route path="/friends" element={<Friends />} />
                <Route path="/expenses" element={<Expenses />} />
                <Route path="/events" element={<Events />} />
                <Route path="/settings" element={<Settings />} />
            </Routes>

        </BrowserRouter>
    );
}

export default App;
