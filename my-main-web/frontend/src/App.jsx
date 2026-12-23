
import { useState } from "react";
import "./App.css";

const menuItems = [
  { id: "dashboard", label: "Dashboard", icon: "▦" },
  { id: "create", label: "Create Transaction", icon: "+" },
  { id: "modify", label: "Modify Transaction", icon: "✎" },
  { id: "view", label: "View Transactions", icon: "☷" }
];

const initialForm = {
  customerName: "",
  accountNumber: "",
  amount: "",
  transactionType: "CREDIT",
  description: ""
};

function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [transactions, setTransactions] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [selectedId, setSelectedId] = useState("");
  const [message, setMessage] = useState("");

  const selectedTransaction = transactions.find(
    t => t.id === Number(selectedId)
  );

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const createTransaction = (e) => {
    e.preventDefault();

    const transaction = {
      ...form,
      id: Date.now(),
      amount: Number(form.amount),
      status: "SUCCESS"
    };

    setTransactions(prev => [...prev, transaction]);
    setForm(initialForm);
    setMessage("Transaction created successfully!");
  };

  const loadTransaction = () => {
    if (!selectedTransaction) {
      setMessage("Please select a valid transaction.");
      setForm(null);
      return;
    }

    setForm({
      customerName: selectedTransaction.customerName,
      accountNumber: selectedTransaction.accountNumber,
      amount: selectedTransaction.amount,
      transactionType: selectedTransaction.transactionType,
      description: selectedTransaction.description
    });

    setMessage("");
  };

  const updateTransaction = (e) => {
    e.preventDefault();

    setTransactions(prev =>
      prev.map(t =>
        t.id === Number(selectedId)
          ? { ...t, ...form, amount: Number(form.amount) }
          : t
      )
    );

    setMessage("Transaction updated successfully!");
  };

  const renderFormFields = () => (
    <div className="form-grid">
      <div className="form-group">
        <label>Customer Name *</label>
        <input
          name="customerName"
          value={form.customerName}
          onChange={handleChange}
          placeholder="Enter customer name"
          required
        />
      </div>

      <div className="form-group">
        <label>Account Number *</label>
        <input
          name="accountNumber"
          value={form.accountNumber}
          onChange={handleChange}
          placeholder="Enter account number"
          required
        />
      </div>

      <div className="form-group">
        <label>Amount *</label>
        <input
          type="number"
          name="amount"
          min="0.01"
          step="0.01"
          value={form.amount}
          onChange={handleChange}
          placeholder="Enter amount"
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
  );

  const renderDashboard = () => (
    <>
      <h2>Dashboard</h2>
      <p className="subtitle">Welcome to Transaction Management System.</p>

      <div className="cards">
        <div className="card">
          <span>Total Transactions</span>
          <h1>{transactions.length}</h1>
        </div>

        <div className="card">
          <span>Successful</span>
          <h1 className="green">{transactions.length}</h1>
        </div>

        <div className="card">
          <span>Pending</span>
          <h1 className="orange">0</h1>
        </div>
      </div>

      <div className="welcome-card">
        <h3>Manage Transactions</h3>
        <p>Create, modify and view your transactions.</p>
        <button onClick={() => {
          setForm(initialForm);
          setMessage("");
          setActivePage("create");
        }}>
          + Create Transaction
        </button>
      </div>
    </>
  );

  const renderCreate = () => (
    <>
      <h2>Create Transaction</h2>
      <p className="subtitle">Enter details to create a new transaction.</p>

      <form className="form-card" onSubmit={createTransaction}>
        {renderFormFields()}

        {message && <p className="message">{message}</p>}

        <div className="form-actions">
          <button
            type="button"
            className="secondary-btn"
            onClick={() => {
              setForm(initialForm);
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
    </>
  );

  const renderModify = () => (
    <>
      <h2>Modify Transaction</h2>
      <p className="subtitle">Search and update an existing transaction.</p>

      <div className="search-card">
        <label>Transaction ID</label>

        <div className="search-row">
          <select
            value={selectedId}
            onChange={e => {
              setSelectedId(e.target.value);
              setForm(null);
              setMessage("");
            }}
          >
            <option value="">Select Transaction</option>
            {transactions.map(t => (
              <option key={t.id} value={t.id}>
                {t.id} - {t.customerName}
              </option>
            ))}
          </select>

          <button
            type="button"
            className="primary-btn"
            onClick={loadTransaction}
            disabled={!selectedId}
          >
            Search
          </button>
        </div>
      </div>

      {form && (
        <form className="form-card" onSubmit={updateTransaction}>
          {renderFormFields()}

          <div className="form-actions">
            <button type="submit" className="primary-btn">
              Update Transaction
            </button>
          </div>
        </form>
      )}

      {message && <p className="message">{message}</p>}
    </>
  );

  const renderView = () => (
    <>
      <h2>View Transactions</h2>
      <p className="subtitle">All available transaction records.</p>

      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>Transaction ID</th>
              <th>Customer</th>
              <th>Account Number</th>
              <th>Amount</th>
              <th>Type</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {transactions.map(t => (
              <tr key={t.id}>
                <td>{t.id}</td>
                <td>{t.customerName}</td>
                <td>{t.accountNumber}</td>
                <td>{t.amount.toFixed(2)}</td>
                <td>{t.transactionType}</td>
                <td>
                  <span className="success-badge">{t.status}</span>
                </td>
              </tr>
            ))}

            {transactions.length === 0 && (
              <tr>
                <td colSpan="6" className="empty-state">
                  No transactions available. Create your first transaction.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );

  const renderPage = () => {
    switch (activePage) {
      case "create":
        return renderCreate();
      case "modify":
        return renderModify();
      case "view":
        return renderView();
      default:
        return renderDashboard();
    }
  };

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <h2 className="brand">◆ Transaction Hub</h2>
        <p className="menu-title">WORKSPACE</p>

        {menuItems.map(item => (
          <button
            key={item.id}
            className={`menu-item ${activePage === item.id ? "active" : ""}`}
            onClick={() => {
              setActivePage(item.id);
              setMessage("");
              if (item.id === "create") setForm(initialForm);
              if (item.id === "modify") {
                setForm(null);
                setSelectedId("");
              }
            }}
          >
            <span>{item.icon}</span>
            {item.label}
          </button>
        ))}

        <div className="user">
          <div className="avatar">SK</div>
          <div>
            <strong>Admin User</strong>
            <small>Administrator</small>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="header">
          <span>
            Workspace / <strong>
              {menuItems.find(x => x.id === activePage)?.label}
            </strong>
          </span>
          <span className="online">● System Online</span>
        </header>

        <section className="page-content">
          {renderPage()}
        </section>
      </main>
    </div>
  );
}

export default App;
