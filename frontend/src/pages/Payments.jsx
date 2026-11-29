
import { useEffect, useState } from "react";
import api from "../services/api";

function Payments() {
    const [payments, setPayments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [form, setForm] = useState({
        rentalId: "",
        contractorId: "",
        amount: "",
        paymentMethod: "UPI"
    });

    const fetchPayments = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/payments");
            setPayments(response.data);
        } catch (err) {
            console.error("Error fetching payments:", err);
            setError("Unable to load payments.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPayments();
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
            await api.post("/payments", {
                rentalId: Number(form.rentalId),
                contractorId: Number(form.contractorId),
                amount: Number(form.amount),
                paymentMethod: form.paymentMethod
            });

            alert("Payment record created successfully!");

            setForm({
                rentalId: "",
                contractorId: "",
                amount: "",
                paymentMethod: "UPI"
            });

            fetchPayments();
        } catch (err) {
            console.error("Error creating payment:", err);
            alert("Unable to create payment record.");
        }
    };

    const updateStatus = async (id) => {
        try {
            await api.put(
                `/payments/${id}/status?status=SUCCESS`
            );

            alert("Payment status updated!");

            fetchPayments();
        } catch (err) {
            console.error("Error updating payment:", err);
            alert("Unable to update payment status.");
        }
    };

    const deletePayment = async (id) => {
        if (!window.confirm("Are you sure you want to delete this payment?")) {
            return;
        }

        try {
            await api.delete(`/payments/${id}`);

            alert("Payment deleted successfully!");

            fetchPayments();
        } catch (err) {
            console.error("Error deleting payment:", err);
            alert("Unable to delete payment.");
        }
    };

    return (
        <div className="page-content">

            <h1>Payment Management</h1>
            <p>View and manage contractor payment records.</p>

            <h2>Add New Payment</h2>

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
                    name="contractorId"
                    placeholder="Contractor ID"
                    value={form.contractorId}
                    onChange={handleChange}
                    required
                />

                <input
                    type="number"
                    name="amount"
                    placeholder="Amount"
                    value={form.amount}
                    onChange={handleChange}
                    min="0.01"
                    step="0.01"
                    required
                />

                <select
                    name="paymentMethod"
                    value={form.paymentMethod}
                    onChange={handleChange}
                >
                    <option value="UPI">UPI</option>
                    <option value="CARD">CARD</option>
                    <option value="CASH">CASH</option>
                    <option value="NETBANKING">NETBANKING</option>
                </select>

                <button type="submit">Create Payment</button>
            </form>

            <hr />

            <h2>Payment Records</h2>

            <button onClick={fetchPayments}>
                Refresh Payments
            </button>

            {loading && <p>Loading payments...</p>}

            {error && <p>{error}</p>}

            {!loading && !error && (
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Rental ID</th>
                            <th>Contractor ID</th>
                            <th>Amount</th>
                            <th>Method</th>
                            <th>Status</th>
                            <th>Payment Date</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {payments.length === 0 ? (
                            <tr>
                                <td colSpan="8">No payments found.</td>
                            </tr>
                        ) : (
                            payments.map((payment) => (
                                <tr key={payment.id}>
                                    <td>{payment.id}</td>
                                    <td>{payment.rentalId}</td>
                                    <td>{payment.contractorId}</td>
                                    <td>₹{payment.amount}</td>
                                    <td>{payment.paymentMethod}</td>
                                    <td>{payment.status}</td>
                                    <td>{payment.paymentDate}</td>

                                    <td>
                                        {payment.status !== "SUCCESS" && (
                                            <button
                                                onClick={() => updateStatus(payment.id)}
                                            >
                                                Mark Success
                                            </button>
                                        )}

                                        <button
                                            onClick={() => deletePayment(payment.id)}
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

export default Payments;
