
import { NavLink } from "react-router-dom";

import {
    LayoutDashboard,
    HardHat,
    Users,
    ClipboardList,
    Truck,
    Building2,
    CreditCard,
    Bell
} from "lucide-react";

function Sidebar() {

    const user = JSON.parse(localStorage.getItem("user") || "{}");
    const role = user.role || "CUSTOMER";

    const menus = {
        CUSTOMER: [
            { name: "Equipment", path: "/equipment", icon: HardHat },
            { name: "My Rentals", path: "/rentals", icon: ClipboardList },
            { name: "My Payments", path: "/payments", icon: CreditCard },
            { name: "Notifications", path: "/notifications", icon: Bell }
        ],

        OWNER: [
            { name: "My Equipment", path: "/equipment", icon: HardHat },
            { name: "Rental Requests", path: "/rentals", icon: ClipboardList },
            { name: "Dispatches", path: "/dispatches", icon: Truck },
            { name: "Payments", path: "/payments", icon: CreditCard },
            { name: "Notifications", path: "/notifications", icon: Bell }
        ],

        ADMIN: [
            { name: "Equipment", path: "/equipment", icon: HardHat },
            { name: "Contractors", path: "/contractors", icon: Users },
            { name: "Rentals", path: "/rentals", icon: ClipboardList },
            { name: "Dispatches", path: "/dispatches", icon: Truck },
            { name: "Payments", path: "/payments", icon: CreditCard },
            { name: "Notifications", path: "/notifications", icon: Bell }
        ]
    };

    const menuItems = menus[role] || menus.CUSTOMER;

    const roleNames = {
        CUSTOMER: "Customer",
        OWNER: "Equipment Owner",
        ADMIN: "Administrator"
    };

    const displayName = user.name || user.email || "User";

    return (
        <aside className="sidebar">

            <div className="sidebar-logo">

                <div className="logo-icon">
                    <HardHat size={28} />
                </div>

                <div>
                    <h2>BuildAsset</h2>
                    <span>Management System</span>
                </div>

            </div>

            <div className="sidebar-menu">

                <p className="menu-heading">MAIN MENU</p>

                <NavLink to="/" className="menu-link">
                    <LayoutDashboard size={20} />
                    <span>Dashboard</span>
                </NavLink>

                {menuItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className="menu-link"
                        >
                            <Icon size={20} />
                            <span>{item.name}</span>
                        </NavLink>
                    );
                })}

                <p className="menu-heading">SYSTEM</p>

                <div className="sidebar-footer">
                    <Building2 size={20} />
                    <span>Construction Platform</span>
                </div>

            </div>

            <div className="sidebar-bottom">

                <div className="profile-avatar">
                    {displayName.charAt(0).toUpperCase()}
                </div>

                <div>
                    <strong>{displayName}</strong>
                    <span>{roleNames[role] || role}</span>
                </div>

            </div>

        </aside>
    );
}

export default Sidebar;
