import { useEffect, useState } from "react";
import { getTransactions } from "../services/transactionService";

export default function ViewTransactions() {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    getTransactions()
      .then(setTransactions)
      .catch(() => console.error("Unable to fetch transactions"));
  }, []);

  return (
    <div>
      <h2>View Transactions</h2>
      <p className="subtitle">All available transaction records.</p>

      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Customer</th>
              <th>Account</th>
              <th>Amount</th>
              <th>Type</th>
            </tr>
          </thead>

          <tbody>
            {transactions.map((t) => (
              <tr key={t.id}>
                <td>{t.id}</td>
                <td>{t.customerName}</td>
                <td>{t.accountNumber}</td>
                <td>{t.amount}</td>
                <td>{t.transactionType}</td>
              </tr>
            ))}

            {transactions.length === 0 && (
              <tr>
                <td colSpan="5">No transactions available.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}