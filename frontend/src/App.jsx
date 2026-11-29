
import { useState } from "react";
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import Equipment from "./pages/Equipment";
import Contractors from "./pages/Contractors";
import Rentals from "./pages/Rentals";
import Dispatches from "./pages/Dispatches";
import Payments from "./pages/Payments";
import Notifications from "./pages/Notifications";

import Signin from "./pages/Signin";
import Signup from "./pages/Signup";

import "./App.css";

function App() {

    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem("user");

        return savedUser ? JSON.parse(savedUser) : null;
    });

    const handleLogin = (loggedInUser) => {
        setUser(loggedInUser);
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
    };

    return (
        <BrowserRouter>
            <Routes>

                {/* Public Pages */}
                <Route
                    path="/signin"
                    element={
                        user
                            ? <Navigate to="/" />
                            : <Signin onLogin={handleLogin} />
                    }
                />

                <Route
                    path="/signup"
                    element={
                        user
                            ? <Navigate to="/" />
                            : <Signup />
                    }
                />

                {/* Protected Application */}
                <Route
                    path="/*"
                    element={
                        user ? (
                            <div className="app-layout">

                                <Sidebar />

                                <div className="main-content">

                                    <Navbar onLogout={handleLogout} />

                                    <Routes>
                                        <Route path="/" element={<Dashboard />} />
                                        <Route path="/equipment" element={<Equipment />} />
                                        <Route path="/contractors" element={<Contractors />} />
                                        <Route path="/rentals" element={<Rentals />} />
                                        <Route path="/dispatches" element={<Dispatches />} />
                                        <Route path="/payments" element={<Payments />} />
                                        <Route path="/notifications" element={<Notifications />} />
                                    </Routes>

                                </div>
                            </div>
                        ) : (
                            <Navigate to="/signin" replace />
                        )
                    }
                />

            </Routes>
        </BrowserRouter>
    );
}

export default App;
