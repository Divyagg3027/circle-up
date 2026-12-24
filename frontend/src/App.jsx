
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Groups from "./pages/Groups";
import Friends from "./pages/Friends";
import Expenses from "./pages/Expenses";
import Events from "./pages/Events";
import Settings from "./pages/Settings";
import Admin from "./pages/Admin";
import Map from "./pages/Map";
import Gallery from "./pages/Gallery";
import Calls from "./pages/Calls";

import { CircleUpProvider } from "./context/CircleUpContext";

function App() {
    return (
        <CircleUpProvider>
            <BrowserRouter>
                <Routes>
                    <Route
                        path="/"
                        element={<Navigate to="/login" replace />}
                    />

                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/groups" element={<Groups />} />
                    <Route path="/friends" element={<Friends />} />
                    <Route path="/expenses" element={<Expenses />} />
                    <Route path="/events" element={<Events />} />
                    <Route path="/settings" element={<Settings />} />
                    <Route path="/admin" element={<Admin />} />
                    <Route path="/map" element={<Map />} />
                    <Route path="/gallery" element={<Gallery />} />
                    <Route path="/calls" element={<Calls />} />
                    <Route
                        path="*"
                        element={<h1>404 - Page Not Found</h1>}
                    />
                </Routes>
            </BrowserRouter>
        </CircleUpProvider>
    );
}

export default App;
