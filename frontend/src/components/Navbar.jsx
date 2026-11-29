
import {
    Search,
    Bell,
    ChevronDown,
    LogOut
} from "lucide-react";

function Navbar({ onLogout }) {

    const user = JSON.parse(localStorage.getItem("user") || "{}");

    const role = user.role || "USER";

    const displayRole = {
        CUSTOMER: "Customer",
        OWNER: "Equipment Owner",
        ADMIN: "Administrator"
    };

    const displayName = user.name || user.email || "User";

    return (
        <header className="navbar">

            <div className="navbar-left">
                <div>
                    <h2>Overview</h2>
                    <p>Welcome back! Here's what's happening today.</p>
                </div>
            </div>

            <div className="navbar-right">

                <div className="navbar-search">
                    <Search size={18} />
                    <input
                        type="text"
                        placeholder="Search anything..."
                    />
                </div>

                <button className="notification-button">
                    <Bell size={21} />
                    <span className="notification-dot"></span>
                </button>

                <div className="navbar-profile">
                    <div className="profile-avatar">
                        {displayName.charAt(0).toUpperCase()}
                    </div>

                    <div className="profile-details">
                        <strong>{displayName}</strong>
                        <span>{displayRole[role] || role}</span>
                    </div>

                    <ChevronDown size={17} />
                </div>

                <button
                    className="logout-button"
                    onClick={onLogout}
                    title="Logout"
                >
                    <LogOut size={18} />
                    Logout
                </button>

            </div>

        </header>
    );
}

export default Navbar;
