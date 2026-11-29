
import { useEffect, useState } from "react";
import API from "../services/api";

function Contractors() {
    const [contractors, setContractors] = useState([]);
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: ""
    });
    const [editingId, setEditingId] = useState(null);
    const [message, setMessage] = useState("");

    // Fetch contractors
    const fetchContractors = async () => {
        try {
            const response = await API.get("/contractors");
            setContractors(response.data);
            setMessage("");
        } catch (error) {
            console.error(error);
            setMessage("Unable to load contractors. Check your API connection and JWT token.");
        }
    };

    useEffect(() => {
        fetchContractors();
    }, []);

    // Handle input changes
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    // Add or update contractor
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (editingId) {
                const updateData = {
                    name: form.name,
                    email: form.email
                };

                await API.put(`/contractors/${editingId}`, updateData);
                setMessage("Contractor updated successfully!");
            } else {
                await API.post("/contractors", form);
                setMessage("Contractor added successfully!");
            }

            setForm({ name: "", email: "", password: "" });
            setEditingId(null);
            fetchContractors();

        } catch (error) {
            console.error(error);
            setMessage("Operation failed. Check the backend response.");
        }
    };

    // Edit contractor
    const handleEdit = (contractor) => {
        setForm({
            name: contractor.name || "",
            email: contractor.email || "",
            password: ""
        });

        setEditingId(contractor.id);
        setMessage("");
    };

    // Delete contractor
    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this contractor?")) {
            return;
        }

        try {
            await API.delete(`/contractors/${id}`);
            setMessage("Contractor deleted successfully!");
            fetchContractors();
        } catch (error) {
            console.error(error);
            setMessage("Unable to delete contractor.");
        }
    };

    return (
        <div className="page-container">
            <h2>Contractor Management</h2>
            <p>Manage construction equipment contractors.</p>

            {message && <p>{message}</p>}

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="name"
                    placeholder="Contractor Name"
                    value={form.name}
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={form.email}
                    onChange={handleChange}
                    required
                />

                {!editingId && (
                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={form.password}
                        onChange={handleChange}
                        required
                    />
                )}

                <button type="submit">
                    {editingId ? "Update Contractor" : "Add Contractor"}
                </button>

                {editingId && (
                    <button
                        type="button"
                        onClick={() => {
                            setEditingId(null);
                            setForm({ name: "", email: "", password: "" });
                        }}
                    >
                        Cancel
                    </button>
                )}
            </form>

            <h3>Contractor List</h3>

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {contractors.map((contractor) => (
                        <tr key={contractor.id}>
                            <td>{contractor.id}</td>
                            <td>{contractor.name}</td>
                            <td>{contractor.email}</td>
                            <td>
                                <button onClick={() => handleEdit(contractor)}>
                                    Edit
                                </button>

                                <button onClick={() => handleDelete(contractor.id)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Contractors;
