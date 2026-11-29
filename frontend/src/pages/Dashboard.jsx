
import { useEffect, useState } from "react";

import {
    HardHat,
    Users,
    ClipboardList,
    Truck,
    Clock,
    CreditCard,
    Bell,
    CheckCircle
} from "lucide-react";

import API from "../services/api";

function Dashboard() {

    const user = JSON.parse(localStorage.getItem("user") || "{}");
    const role = user.role || "CUSTOMER";

    const [rentals, setRentals] = useState([]);
    const [payments, setPayments] = useState([]);
    const [notifications, setNotifications] = useState([]);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Fetch actual data for the logged-in customer
    useEffect(() => {

        if (role !== "CUSTOMER" || !user.id) {
            return;
        }

        let isMounted = true;

        const fetchCustomerData = async () => {

            setLoading(true);
            setError("");

            try {

                const results = await Promise.allSettled([
                    API.get(`/rentals/contractor/${user.id}`),
                    API.get(`/payments/contractor/${user.id}`),
                    API.get(`/notifications/contractor/${user.id}`)
                ]);

                if (!isMounted) return;

                const [rentalResult, paymentResult, notificationResult] = results;

                if (rentalResult.status === "fulfilled") {
                    setRentals(Array.isArray(rentalResult.value.data)
                        ? rentalResult.value.data : []);
                }

                if (paymentResult.status === "fulfilled") {
                    setPayments(Array.isArray(paymentResult.value.data)
                        ? paymentResult.value.data : []);
                }

                if (notificationResult.status === "fulfilled") {
                    setNotifications(Array.isArray(notificationResult.value.data)
                        ? notificationResult.value.data : []);
                }

                const failedRequests = results.filter(
                    result => result.status === "rejected"
                );

                if (failedRequests.length > 0) {
                    setError(
                        "Some dashboard information could not be loaded. Please check your backend services."
                    );
                }

            } catch (err) {

                if (isMounted) {
                    setError("Unable to load dashboard information.");
                }

            } finally {

                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchCustomerData();

        return () => {
            isMounted = false;
        };

    }, [role, user.id]);

    const approvedRentals = rentals.filter(
        rental => rental.status?.toUpperCase() === "APPROVED"
    );

    const dashboardConfig = {

        CUSTOMER: {
            title: "Customer Dashboard",
            description: "Manage your equipment rentals and payments.",
            statistics: [
                {
                    title: "My Rentals",
                    value: rentals.length,
                    description: "Total rental requests",
                    icon: ClipboardList
                },
                {
                    title: "Approved Rentals",
                    value: approvedRentals.length,
                    description: "Approved requests",
                    icon: CheckCircle
                },
                {
                    title: "My Payments",
                    value: payments.length,
                    description: "Payment records",
                    icon: CreditCard
                },
                {
                    title: "Notifications",
                    value: notifications.length,
                    description: "Your notifications",
                    icon: Bell
                }
            ]
        },

        OWNER: {
            title: "Owner Dashboard",
            description: "Manage your equipment and rental requests.",
            statistics: [
                { title: "My Equipment", value: "0", description: "Registered equipment", icon: HardHat },
                { title: "Rental Requests", value: "0", description: "Requests received", icon: ClipboardList },
                { title: "Approved Rentals", value: "0", description: "Approved requests", icon: CheckCircle },
                { title: "Payments", value: "0", description: "Payment records", icon: CreditCard }
            ]
        },

        ADMIN: {
            title: "Admin Dashboard",
            description: "Monitor your construction rental operations.",
            statistics: [
                { title: "Total Equipment", value: "120", description: "Equipment registered", icon: HardHat },
                { title: "Total Contractors", value: "48", description: "Registered contractors", icon: Users },
                { title: "Active Rentals", value: "32", description: "Currently rented", icon: ClipboardList },
                { title: "Total Dispatches", value: "76", description: "Dispatch records", icon: Truck }
            ]
        }
    };

    const dashboard = dashboardConfig[role] || dashboardConfig.CUSTOMER;

    const formatDate = (date) => {

        if (!date) return "-";

        const parts = date.split("-");

        if (parts.length !== 3) return date;

        return `${parts[2]}-${parts[1]}-${parts[0]}`;
    };

    return (
        <div className="page-content">

            <div className="page-heading">
                <div>
                    <h1>{dashboard.title}</h1>
                    <p>{dashboard.description}</p>
                </div>
            </div>

            {loading && (
                <p>Loading your dashboard information...</p>
            )}

            {error && (
                <p style={{ color: "#dc2626", marginBottom: "15px" }}>
                    {error}
                </p>
            )}

            <div className="stats-grid">

                {dashboard.statistics.map((item, index) => {

                    const Icon = item.icon;

                    return (
                        <div className="stat-card" key={index}>

                            <div style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center"
                            }}>

                                <h3>{item.title}</h3>

                                <div style={{
                                    background: "#eff6ff",
                                    color: "#2563eb",
                                    padding: "10px",
                                    borderRadius: "9px"
                                }}>
                                    <Icon size={21} />
                                </div>

                            </div>

                            <h2>{item.value}</h2>
                            <p>{item.description}</p>

                        </div>
                    );
                })}

            </div>

            <div className="content-panel">

                <div style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "20px"
                }}>

                    <h2>
                        {role === "ADMIN"
                            ? "Recent Rental Activities"
                            : role === "OWNER"
                                ? "Recent Rental Requests"
                                : "My Recent Rentals"}
                    </h2>

                </div>

                <div className="table-container">

                    <table>

                        <thead>
                            <tr>
                                <th>Rental ID</th>
                                <th>Contractor</th>
                                <th>Equipment</th>
                                <th>Start Date</th>
                                <th>Status</th>
                            </tr>
                        </thead>

                        <tbody>

                            {role === "CUSTOMER" && rentals.length > 0 ? (

                                rentals.map((rental) => (

                                    <tr key={rental.id}>

                                        <td>{rental.id}</td>
                                        <td>{user.name || user.email}</td>
                                        <td>Equipment #{rental.equipmentId}</td>
                                        <td>{formatDate(rental.startDate)}</td>

                                        <td>
                                            <span className="status-badge">
                                                {rental.status}
                                            </span>
                                        </td>

                                    </tr>

                                ))

                            ) : (

                                <tr>
                                    <td colSpan="5" style={{
                                        textAlign: "center",
                                        padding: "25px"
                                    }}>
                                        {loading
                                            ? "Loading rentals..."
                                            : role === "CUSTOMER"
                                                ? "No rental records found for your account."
                                                : "No live rental data connected yet."}
                                    </td>
                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

            <div className="content-panel">

                <h2>System Overview</h2>

                <div style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    color: "#64748b"
                }}>

                    <Clock size={20} />

                    <p style={{ fontSize: "13px" }}>
                        Welcome to BuildAsset. Manage your construction
                        equipment rental activities from one platform.
                    </p>

                </div>

            </div>

        </div>
    );
}

export default Dashboard;
