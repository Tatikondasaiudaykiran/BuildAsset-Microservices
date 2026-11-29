
import { useEffect, useState } from "react";
import API from "../services/api";

function Dispatches() {
    const [dispatches, setDispatches] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [editingId, setEditingId] = useState(null);

    const emptyForm = {
        rentalId: "",
        equipmentId: "",
        sourceLocation: "",
        destinationLocation: "",
        dispatchDate: "",
        status: "PENDING"
    };

    const [form, setForm] = useState(emptyForm);

    const fetchDispatches = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await API.get("/dispatches");
            setDispatches(response.data);
        } catch (err) {
            console.error("Error fetching dispatches:", err);
            setError(
                err.response?.data?.message ||
                "Unable to load dispatch records."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDispatches();
    }, []);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const dispatchData = {
            rentalId: Number(form.rentalId),
            equipmentId: Number(form.equipmentId),
            sourceLocation: form.sourceLocation,
            destinationLocation: form.destinationLocation,
            dispatchDate: form.dispatchDate,
            status: form.status
        };

        try {
            if (editingId) {
                await API.put(`/dispatches/${editingId}`, dispatchData);
                alert("Dispatch updated successfully!");
            } else {
                await API.post("/dispatches", dispatchData);
                alert("Dispatch created successfully!");
            }

            setForm(emptyForm);
            setEditingId(null);
            fetchDispatches();

        } catch (err) {
            console.error("Error saving dispatch:", err);
            alert(
                err.response?.data?.message ||
                "Unable to save dispatch."
            );
        }
    };

    const handleEdit = (dispatch) => {
        setEditingId(dispatch.id);

        setForm({
            rentalId: dispatch.rentalId,
            equipmentId: dispatch.equipmentId,
            sourceLocation: dispatch.sourceLocation,
            destinationLocation: dispatch.destinationLocation,
            dispatchDate: dispatch.dispatchDate,
            status: dispatch.status
        });

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    const cancelEdit = () => {
        setEditingId(null);
        setForm(emptyForm);
    };

    const deleteDispatch = async (id) => {
        if (!window.confirm("Are you sure you want to delete this dispatch?")) {
            return;
        }

        try {
            await API.delete(`/dispatches/${id}`);
            alert("Dispatch deleted successfully!");
            fetchDispatches();
        } catch (err) {
            console.error("Error deleting dispatch:", err);
            alert("Unable to delete dispatch.");
        }
    };

    return (
        <div className="page-content">

            <h1>Dispatch Management</h1>
            <p>Manage construction equipment dispatch records.</p>

            <h2>{editingId ? "Update Dispatch" : "Create New Dispatch"}</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="number"
                    name="rentalId"
                    placeholder="Rental ID"
                    value={form.rentalId}
                    onChange={handleChange}
                    required
                />

                <input
                    type="number"
                    name="equipmentId"
                    placeholder="Equipment ID"
                    value={form.equipmentId}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="sourceLocation"
                    placeholder="Source Location"
                    value={form.sourceLocation}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="destinationLocation"
                    placeholder="Destination Location"
                    value={form.destinationLocation}
                    onChange={handleChange}
                    required
                />

                <label>Dispatch Date</label>
                <input
                    type="date"
                    name="dispatchDate"
                    value={form.dispatchDate}
                    onChange={handleChange}
                    required
                />

                <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                >
                    <option value="PENDING">PENDING</option>
                    <option value="IN_TRANSIT">IN_TRANSIT</option>
                    <option value="DELIVERED">DELIVERED</option>
                    <option value="CANCELLED">CANCELLED</option>
                </select>

                <button type="submit">
                    {editingId ? "Update Dispatch" : "Create Dispatch"}
                </button>

                {editingId && (
                    <button type="button" onClick={cancelEdit}>
                        Cancel
                    </button>
                )}

            </form>

            <hr />

            <h2>Dispatch Records</h2>

            <button onClick={fetchDispatches}>
                Refresh Dispatches
            </button>

            {loading && <p>Loading dispatch records...</p>}

            {error && <p>{error}</p>}

            {!loading && !error && (
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Rental ID</th>
                            <th>Equipment ID</th>
                            <th>Source</th>
                            <th>Destination</th>
                            <th>Dispatch Date</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {dispatches.length === 0 ? (
                            <tr>
                                <td colSpan="8">No dispatch records found.</td>
                            </tr>
                        ) : (
                            dispatches.map((dispatch) => (
                                <tr key={dispatch.id}>
                                    <td>{dispatch.id}</td>
                                    <td>{dispatch.rentalId}</td>
                                    <td>{dispatch.equipmentId}</td>
                                    <td>{dispatch.sourceLocation}</td>
                                    <td>{dispatch.destinationLocation}</td>
                                    <td>{dispatch.dispatchDate}</td>
                                    <td>{dispatch.status}</td>
                                    <td>
                                        <button onClick={() => handleEdit(dispatch)}>
                                            Edit
                                        </button>

                                        <button onClick={() => deleteDispatch(dispatch.id)}>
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

export default Dispatches;
