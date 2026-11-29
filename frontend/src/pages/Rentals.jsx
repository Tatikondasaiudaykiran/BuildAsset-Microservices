
import { useEffect, useState } from "react";
import API from "../services/api";

function Rentals() {

    const user = JSON.parse(localStorage.getItem("user") || "{}");
    const role = user.role || "CUSTOMER";
    const isCustomer = role === "CUSTOMER";

    const [rentals, setRentals] = useState([]);

    const [formData, setFormData] = useState({
        contractorId: "",
        equipmentId: "",
        startDate: "",
        endDate: "",
        duration: ""
    });

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    // Fetch rentals based on logged-in role
    const fetchRentals = async () => {
        try {
            setLoading(true);

            const response = isCustomer
                ? await API.get(`/rentals/contractor/${user.id}`)
                : await API.get("/rentals");

            setRentals(response.data);
            setMessage("");

        } catch (error) {
            console.error(error);
            setMessage("Unable to load rentals. Please check the API connection.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRentals();
    }, [user.id, role]);

    // Handle form inputs
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Create rental request
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!user.id) {
            setMessage("Please sign in again. Customer information is missing.");
            return;
        }

        if (formData.endDate < formData.startDate) {
            setMessage("End date must be after the start date.");
            return;
        }

        try {
            const contractorId = isCustomer
                ? user.id
                : Number(formData.contractorId);

            await API.post("/rentals", {
                contractorId: Number(contractorId),
                equipmentId: Number(formData.equipmentId),
                startDate: formData.startDate,
                endDate: formData.endDate,
                duration: Number(formData.duration)
            });

            setMessage("Rental request created successfully!");

            setFormData({
                contractorId: "",
                equipmentId: "",
                startDate: "",
                endDate: "",
                duration: ""
            });

            await fetchRentals();

        } catch (error) {
            console.error(error);
            setMessage(
                error.response?.data?.message || "Failed to create rental request."
            );
        }
    };

    // Update rental status
    const updateStatus = async (id, status) => {
        try {
            await API.put(`/rentals/${id}`, { status });

            setMessage(`Rental ${status.toLowerCase()} successfully!`);
            await fetchRentals();

        } catch (error) {
            console.error(error);
            setMessage("Failed to update rental status.");
        }
    };

    // Delete rental
    const deleteRental = async (id) => {

        if (!window.confirm("Are you sure you want to delete this rental?")) {
            return;
        }

        try {
            await API.delete(`/rentals/${id}`);

            setMessage("Rental deleted successfully!");
            await fetchRentals();

        } catch (error) {
            console.error(error);
            setMessage("Failed to delete rental.");
        }
    };

    return (
        <div className="page-container">

            <h2>{isCustomer ? "My Equipment Rentals" : "Rental Management"}</h2>

            <p>
                {isCustomer
                    ? "Request construction equipment and track your rental status."
                    : "Manage equipment rental requests."}
            </p>

            {message && <p>{message}</p>}

            <h3>{isCustomer ? "Request Equipment" : "Add New Rental"}</h3>

            <form onSubmit={handleSubmit}>
                <input
    type="number"
    name="equipmentId"
    placeholder="Equipment ID (Available: 5)"
    value={formData.equipmentId}
    onChange={handleChange}
    required
/>

<input
    type="date"
    name="startDate"
    value={formData.startDate}
    onChange={handleChange}
    required
/>

<input
    type="date"
    name="endDate"
    value={formData.endDate}
    onChange={handleChange}
    required
/>

<input
    type="number"
    name="duration"
    placeholder="Duration in days"
    value={formData.duration}
    onChange={handleChange}
    required
    min="1"
/>

<button type="submit">Submit Rental Request</button>

                {isCustomer ? (

                    <p>
                        Customer ID: <strong>{user.id}</strong>
                    </p>

                ) : (

                    <input
                        type="number"
                        name="contractorId"
                        placeholder="Contractor ID"
                        value={formData.contractorId}
                        onChange={handleChange}
                        required
                    />

                )}

                <input
                    type="number"
                    name="equipmentId"
                    placeholder="Equipment ID (Available: 5)"
                    value={formData.equipmentId}
                    onChange={handleChange}
                    required
                    min="1"
                />

                <input
                    type="date"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleChange}
                    required
                />

                <input
                    type="date"
                    name="endDate"
                    value={formData.endDate}
                    onChange={handleChange}
                    required
                />

                <input
                    type="number"
                    name="duration"
                    placeholder="Duration in days"
                    value={formData.duration}
                    onChange={handleChange}
                    required
                    min="1"
                />

                <button type="submit">
                    {isCustomer ? "Submit Rental Request" : "Create Rental"}
                </button>

            </form>

            <h3>{isCustomer ? "My Rental Requests" : "Rental List"}</h3>

            {loading && <p>Loading rentals...</p>}

            <div className="table-container">

                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Contractor ID</th>
                            <th>Equipment ID</th>
                            <th>Start Date</th>
                            <th>End Date</th>
                            <th>Duration</th>
                            <th>Status</th>

                            {!isCustomer && <th>Actions</th>}
                        </tr>
                    </thead>

                    <tbody>

                        {rentals.length > 0 ? (

                            rentals.map((rental) => (

                                <tr key={rental.id}>
                                    <td>{rental.id}</td>
                                    <td>{rental.contractorId}</td>
                                    <td>{rental.equipmentId}</td>
                                    <td>{rental.startDate}</td>
                                    <td>{rental.endDate}</td>
                                    <td>{rental.duration}</td>
                                    <td>
                                        <span className="status-badge">
                                            {rental.status}
                                        </span>
                                    </td>

                                    {!isCustomer && (
                                        <td>
                                            <button
                                                onClick={() => updateStatus(rental.id, "APPROVED")}
                                            >
                                                Approve
                                            </button>

                                            <button
                                                onClick={() => updateStatus(rental.id, "REJECTED")}
                                            >
                                                Reject
                                            </button>

                                            <button
                                                onClick={() => deleteRental(rental.id)}
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    )}
                                </tr>

                            ))

                        ) : (

                            !loading && (
                                <tr>
                                    <td
                                        colSpan={isCustomer ? "7" : "8"}
                                        style={{ textAlign: "center", padding: "20px" }}
                                    >
                                        No rental requests found.
                                    </td>
                                </tr>
                            )

                        )}

                    </tbody>
                </table>

            </div>

        </div>
    );
}

export default Rentals;
