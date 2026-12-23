export default function Dashboard({ onNavigate }) {
  return (
    <div>
      <h2>Dashboard</h2>
      <p className="subtitle">
        Welcome to Transaction Management System.
      </p>

      <div className="stats-grid">
        <div className="stat-card">
          <span>Total Transactions</span>
          <h2>125</h2>
        </div>

        <div className="stat-card">
          <span>Successful</span>
          <h2 className="success-text">112</h2>
        </div>

        <div className="stat-card">
          <span>Pending</span>
          <h2 className="warning-text">13</h2>
        </div>
      </div>

      <div className="welcome-card">
        <h3>Manage your transactions</h3>
        <p>
          Create new transactions, modify existing records
          and monitor transaction details.
        </p>

        <button
          className="primary-btn"
          onClick={() => onNavigate("create")}
        >
          + Create Transaction
        </button>
      </div>
    </div>
  );
}