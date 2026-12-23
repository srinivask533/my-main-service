import { useState } from "react";
import {
  getTransaction,
  updateTransaction
} from "../services/transactionService";

export default function ModifyTransaction() {
  const [id, setId] = useState("");
  const [form, setForm] = useState(null);
  const [message, setMessage] = useState("");

  const searchTransaction = async () => {
    try {
      const data = await getTransaction(id);

      setForm({
        customerName: data.customerName,
        accountNumber: data.accountNumber,
        amount: data.amount,
        transactionType: data.transactionType,
        description: data.description || ""
      });

      setMessage("");
    } catch {
      setForm(null);
      setMessage("Transaction not found.");
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      await updateTransaction(id, {
        ...form,
        amount: Number(form.amount)
      });

      setMessage("Transaction updated successfully!");
    } catch {
      setMessage("Unable to update transaction.");
    }
  };

  return (
    <div>
      <h2>Modify Transaction</h2>
      <p className="subtitle">
        Search and update an existing transaction.
      </p>

      <div className="search-card">
        <label>Transaction ID</label>

        <div className="search-row">
          <input
            value={id}
            onChange={(e) => setId(e.target.value)}
            placeholder="Enter transaction ID"
          />

          <button
            className="primary-btn"
            onClick={searchTransaction}
            disabled={!id.trim()}
          >
            Search
          </button>
        </div>
      </div>

      {form && (
        <form className="form-card" onSubmit={handleUpdate}>
          <div className="form-grid">
            {Object.keys(form).map((key) => (
              <div className="form-group" key={key}>
                <label>{key.replace(/([A-Z])/g, " $1")}</label>

                {key === "transactionType" ? (
                  <select
                    value={form[key]}
                    onChange={(e) =>
                      setForm({ ...form, [key]: e.target.value })
                    }
                  >
                    <option value="CREDIT">Credit</option>
                    <option value="DEBIT">Debit</option>
                  </select>
                ) : (
                  <input
                    type={key === "amount" ? "number" : "text"}
                    value={form[key]}
                    onChange={(e) =>
                      setForm({ ...form, [key]: e.target.value })
                    }
                    required={key !== "description"}
                    min={key === "amount" ? "0.01" : undefined}
                  />
                )}
              </div>
            ))}
          </div>

          <button className="primary-btn" type="submit">
            Update Transaction
          </button>
        </form>
      )}

      {message && <p className="message">{message}</p>}
    </div>
  );
}