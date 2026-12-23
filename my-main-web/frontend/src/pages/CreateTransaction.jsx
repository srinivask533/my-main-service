import { useState } from "react";
import { saveTransaction } from "../services/transactionService";

export default function CreateTransaction() {
  const [form, setForm] = useState({
    customerName: "",
    accountNumber: "",
    amount: "",
    transactionType: "CREDIT",
    description: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const result = await saveTransaction({
        ...form,
        amount: Number(form.amount)
      });

      setMessage(`Transaction saved successfully! ID: ${result.id}`);

      setForm({
        customerName: "",
        accountNumber: "",
        amount: "",
        transactionType: "CREDIT",
        description: ""
      });
    } catch (error) {
      setMessage("Unable to save transaction. Check backend API.");
    }
  };

  return (
    <div>
      <h2>Create Transaction</h2>
      <p className="subtitle">
        Enter details to create a new transaction.
      </p>

      <form className="form-card" onSubmit={handleSubmit}>
        <div className="form-grid">

          <div className="form-group">
            <label>Customer Name</label>
            <input
              name="customerName"
              value={form.customerName}
              onChange={handleChange}
              placeholder="Enter customer name"
              required
            />
          </div>

          <div className="form-group">
            <label>Account Number</label>
            <input
              name="accountNumber"
              value={form.accountNumber}
              onChange={handleChange}
              placeholder="Enter account number"
              required
            />
          </div>

          <div className="form-group">
            <label>Amount</label>
            <input
              type="number"
              name="amount"
              value={form.amount}
              onChange={handleChange}
              placeholder="Enter amount"
              min="0.01"
              step="0.01"
              required
            />
          </div>

          <div className="form-group">
            <label>Transaction Type</label>
            <select
              name="transactionType"
              value={form.transactionType}
              onChange={handleChange}
            >
              <option value="CREDIT">Credit</option>
              <option value="DEBIT">Debit</option>
            </select>
          </div>

          <div className="form-group full-width">
            <label>Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Enter transaction description"
              rows="3"
            />
          </div>

        </div>

        {message && <p className="message">{message}</p>}

        <div className="form-actions">
          <button
            type="button"
            className="secondary-btn"
            onClick={() => {
              setForm({
                customerName: "",
                accountNumber: "",
                amount: "",
                transactionType: "CREDIT",
                description: ""
              });
              setMessage("");
            }}
          >
            Reset
          </button>

          <button type="submit" className="primary-btn">
            Save Transaction
          </button>
        </div>
      </form>
    </div>
  );
}