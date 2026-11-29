
import { useEffect, useState } from "react";
import API from "../services/api";

function Notifications() {

    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [form, setForm] = useState({
        contractorId: "",
        recipient: "",
        message: "",
        type: "RENTAL"
    });

    const fetchNotifications = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await API.get("/notifications");

            setNotifications(response.data);

        } catch (err) {
            console.error("Error fetching notifications:", err);
            setError("Unable to load notifications.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchNotifications();
    }, []);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await API.post("/notifications", {
                contractorId: Number(form.contractorId),
                recipient: form.recipient,
                message: form.message,
                type: form.type
            });

            alert("Notification created successfully!");

            setForm({
                contractorId: "",
                recipient: "",
                message: "",
                type: "RENTAL"
            });

            fetchNotifications();

        } catch (err) {
            console.error("Error creating notification:", err);
            alert("Unable to create notification.");
        }
    };

    const markAsRead = async (id) => {
        try {
            await API.put(`/notifications/${id}/read`);

            alert("Notification marked as READ!");

            fetchNotifications();

        } catch (err) {
            console.error("Error updating notification:", err);
            alert("Unable to update notification.");
        }
    };

    const deleteNotification = async (id) => {

        if (!window.confirm("Delete this notification?")) {
            return;
        }

        try {
            await API.delete(`/notifications/${id}`);

            alert("Notification deleted successfully!");

            fetchNotifications();

        } catch (err) {
            console.error("Error deleting notification:", err);
            alert("Unable to delete notification.");
        }
    };

    return (
        <div className="page-content">

            <h1>Notification Management</h1>

            <p>Manage contractor notifications here.</p>

            <h2>Create Notification</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="number"
                    name="contractorId"
                    placeholder="Contractor ID"
                    value={form.contractorId}
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="recipient"
                    placeholder="Recipient Email"
                    value={form.recipient}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="message"
                    placeholder="Notification Message"
                    value={form.message}
                    onChange={handleChange}
                    required
                />

                <select
                    name="type"
                    value={form.type}
                    onChange={handleChange}
                >
                    <option value="RENTAL">RENTAL</option>
                    <option value="PAYMENT">PAYMENT</option>
                    <option value="DISPATCH">DISPATCH</option>
                    <option value="GENERAL">GENERAL</option>
                </select>

                <button type="submit">
                    Create Notification
                </button>

            </form>

            <hr />

            <h2>Notification Records</h2>

            <button onClick={fetchNotifications}>
                Refresh Notifications
            </button>

            {loading && <p>Loading notifications...</p>}

            {error && <p>{error}</p>}

            {!loading && !error && (

                <table>

                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Contractor ID</th>
                            <th>Recipient</th>
                            <th>Message</th>
                            <th>Type</th>
                            <th>Status</th>
                            <th>Created At</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {notifications.length === 0 ? (

                            <tr>
                                <td colSpan="8">
                                    No notifications found.
                                </td>
                            </tr>

                        ) : (

                            notifications.map((notification) => (

                                <tr key={notification.id}>

                                    <td>{notification.id}</td>

                                    <td>{notification.contractorId}</td>

                                    <td>{notification.recipient}</td>

                                    <td>{notification.message}</td>

                                    <td>{notification.type}</td>

                                    <td>{notification.status}</td>

                                    <td>{notification.createdAt}</td>

                                    <td>

                                        {notification.status !== "READ" && (
                                            <button
                                                onClick={() => markAsRead(notification.id)}
                                            >
                                                Mark Read
                                            </button>
                                        )}

                                        <button
                                            onClick={() => deleteNotification(notification.id)}
                                        >
                                            Delete
                                        </button>

                                    </td>

                                </tr>

                            ))

                        )}

                    </tbody>

                </table>

            )}

        </div>
    );
}

export default Notifications;
