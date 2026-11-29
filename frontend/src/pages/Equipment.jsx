
import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import API from "../services/api";

function Equipment() {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    const role = user.role || "CUSTOMER";

    const isCustomer = role === "CUSTOMER";
    const isOwner = role === "OWNER";

    const [equipment, setEquipment] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editId, setEditId] = useState(null);
    const [message, setMessage] = useState("");

    const [formData, setFormData] = useState({
        name: "",
        category: "",
        rentalPricePerDay: "",
        available: true
    });

    // FETCH EQUIPMENT BASED ON ROLE
    const fetchEquipment = async () => {
        try {
            let response;

            if (isCustomer) {
                response = await API.get("/equipment/available");
            } else if (isOwner) {
                response = await API.get(`/equipment/owner/${user.id}`);
            } else {
                response = await API.get("/equipment");
            }

            setEquipment(response.data);
            setMessage("");
        } catch (error) {
            console.error(error);
            setMessage("Unable to load equipment. Check the backend.");
        }
    };

    useEffect(() => {
        fetchEquipment();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: name === "available" ? value === "true" : value
        });
    };

    // OPEN ADD FORM
    const openAddForm = () => {
        setEditId(null);

        setFormData({
            name: "",
            category: "",
            rentalPricePerDay: "",
            available: true
        });

        setShowForm(true);
    };

    // OPEN EDIT FORM
    const handleEdit = (item) => {
        setEditId(item.id);

        setFormData({
            name: item.name,
            category: item.category,
            rentalPricePerDay: item.rentalPricePerDay,
            available: item.available
        });

        setShowForm(true);
    };

    // ADD OR UPDATE EQUIPMENT
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!user.id) {
            setMessage("Please sign in again.");
            return;
        }

        try {
            const data = {
                ...formData,
                rentalPricePerDay: Number(formData.rentalPricePerDay),
                ownerId: Number(user.id)
            };

            if (editId) {
                await API.put(`/equipment/${editId}`, data);
                setMessage("Equipment updated successfully!");
            } else {
                await API.post("/equipment", data);
                setMessage("Equipment added successfully!");
            }

            setShowForm(false);
            setEditId(null);

            await fetchEquipment();

        } catch (error) {
            console.error(error);
            setMessage("Unable to save equipment. Please check the backend.");
        }
    };

    // DELETE EQUIPMENT
    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this equipment?")) {
            return;
        }

        try {
            await API.delete(`/equipment/${id}`);

            setMessage("Equipment deleted successfully!");

            await fetchEquipment();

        } catch (error) {
            console.error(error);
            setMessage("Unable to delete equipment.");
        }
    };

    return (
        <div className="page-content">

            <div className="page-heading">
                <div>
                    <h1>
                        {isCustomer ? "Available Equipment" : "My Equipment"}
                    </h1>

                    <p>
                        {isCustomer
                            ? "Browse construction equipment available for rental."
                            : "Manage equipment registered under your account."}
                    </p>
                </div>

                {isOwner && (
                    <button className="primary-button" onClick={openAddForm}>
                        <Plus size={17} />
                        {" "}Add Equipment
                    </button>
                )}
            </div>

            {message && (
                <div className="content-panel">
                    {message}
                </div>
            )}

            {/* ADD / EDIT FORM */}
            {isOwner && showForm && (
                <div className="content-panel">

                    <div style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center"
                    }}>
                        <h2>{editId ? "Update Equipment" : "Add New Equipment"}</h2>

                        <button
                            className="secondary-button"
                            onClick={() => setShowForm(false)}
                        >
                            <X size={17} />
                        </button>
                    </div>

                    <form onSubmit={handleSubmit}>

                        <div className="form-group">
                            <label>Equipment Name</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter equipment name"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Category</label>
                            <input
                                type="text"
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                placeholder="Example: Heavy Equipment"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Rental Price Per Day (₹)</label>
                            <input
                                type="number"
                                name="rentalPricePerDay"
                                value={formData.rentalPricePerDay}
                                onChange={handleChange}
                                placeholder="Enter daily rental price"
                                min="0"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Availability</label>
                            <select
                                name="available"
                                value={String(formData.available)}
                                onChange={handleChange}
                            >
                                <option value="true">Available</option>
                                <option value="false">Not Available</option>
                            </select>
                        </div>

                        <button type="submit" className="primary-button">
                            {editId ? "Update Equipment" : "Save Equipment"}
                        </button>

                    </form>
                </div>
            )}

            {/* EQUIPMENT TABLE */}
            <div className="content-panel">

                <h2>Equipment List ({equipment.length})</h2>

                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Equipment Name</th>
                                <th>Category</th>
                                <th>Price / Day</th>
                                <th>Availability</th>
                                {isOwner && <th>Actions</th>}
                            </tr>
                        </thead>

                        <tbody>
                            {equipment.map((item) => (
                                <tr key={item.id}>
                                    <td>{item.id}</td>
                                    <td>{item.name}</td>
                                    <td>{item.category}</td>
                                    <td>₹{item.rentalPricePerDay}</td>

                                    <td>
                                        <span className="status-badge">
                                            {item.available ? "Available" : "Unavailable"}
                                        </span>
                                    </td>

                                    {isOwner && (
                                        <td>
                                            <button
                                                className="secondary-button"
                                                onClick={() => handleEdit(item)}
                                                title="Edit"
                                            >
                                                <Pencil size={15} />
                                            </button>

                                            {" "}

                                            <button
                                                className="secondary-button"
                                                onClick={() => handleDelete(item.id)}
                                                title="Delete"
                                            >
                                                <Trash2 size={15} />
                                            </button>
                                        </td>
                                    )}
                                </tr>
                            ))}

                            {equipment.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={isOwner ? 6 : 5}
                                        style={{ textAlign: "center" }}
                                    >
                                        No equipment records found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

            </div>

        </div>
    );
}

export default Equipment;
