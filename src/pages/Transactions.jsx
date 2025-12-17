         import { useState } from "react";

function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [newTx, setNewTx] = useState({ user: "", amount: "" });
  const [showForm, setShowForm] = useState(false);

  const handleView = (id) => alert(`View transaction ID: ${id}`);
  const handleEdit = (id) => alert(`Edit transaction ID: ${id}`);
  const handleDelete = (id) => setTransactions(transactions.filter(tx => tx.id !== id));

  const handleAddTransaction = () => {
    if (!newTx.user || !newTx.amount) return alert("Enter all fields!");
    const id = transactions.length + 1;
    setTransactions([...transactions, { id, ...newTx }]);
    setNewTx({ user: "", amount: "" });
    setShowForm(false);
  };

  const handleCancel = () => {
    setNewTx({ user: "", amount: "" });
    setShowForm(false);
  };

  return (
    <div style={styles.container}>
      <h1>Transactions</h1>

      {/* ===== جدول Transactions ===== */}
      <table style={styles.table}>
        <thead>
          <tr>
            <th>ID</th>
            <th>User</th>
            <th>Amount</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {transactions.length === 0 ? (
            <tr>
              <td colSpan="4" style={styles.emptyMessage}>
                No transactions available
              </td>
            </tr>
          ) : (
            transactions.map((tx) => (
              <tr key={tx.id}>
                <td>{tx.id}</td>
                <td>{tx.user}</td>
                <td>{tx.amount}</td>
                <td>
                  <button
                    style={{ ...styles.actionButton, backgroundColor: "#4CAF50" }}
                    onMouseEnter={e => e.currentTarget.style.opacity = "0.8"}
                    onMouseLeave={e => e.currentTarget.style.opacity = "1"}
                    onClick={() => handleEdit(tx.id)}
                  >
                    Edit
                  </button>
                  <button
                    style={{ ...styles.actionButton, backgroundColor: "#f44336" }}
                    onMouseEnter={e => e.currentTarget.style.opacity = "0.8"}
                    onMouseLeave={e => e.currentTarget.style.opacity = "1"}
                    onClick={() => handleDelete(tx.id)}
                  >
                    Delete
                  </button>
                  <button
                    style={{ ...styles.actionButton, backgroundColor: "#2196F3" }}
                    onMouseEnter={e => e.currentTarget.style.opacity = "0.8"}
                    onMouseLeave={e => e.currentTarget.style.opacity = "1"}
                    onClick={() => handleView(tx.id)}
                  >
                    View
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* ===== زر Add Transaction ===== */}
      <button
        style={styles.addButton}
        onClick={() => setShowForm(!showForm)}
        onMouseEnter={e => e.currentTarget.style.opacity = "0.8"}
        onMouseLeave={e => e.currentTarget.style.opacity = "1"}
      >
        {showForm ? "Cancel" : "Add Transaction"}
      </button>

      {/* ===== نموذج إضافة Transaction يظهر فقط عند الضغط ===== */}
      {showForm && (
        <div style={styles.form}>
          <input
            type="text"
            placeholder="User"
            value={newTx.user}
            onChange={(e) => setNewTx({ ...newTx, user: e.target.value })}
            style={styles.input}
          />
          <input
            type="number"
            placeholder="Amount"
            value={newTx.amount}
            onChange={(e) => setNewTx({ ...newTx, amount: e.target.value })}
            style={styles.input}
          />
          <div style={{ display: "flex", gap: "10px" }}>
            <button
              style={{ ...styles.actionButton, backgroundColor: "#4CAF50" }}
              onMouseEnter={e => e.currentTarget.style.opacity = "0.8"}
              onMouseLeave={e => e.currentTarget.style.opacity = "1"}
              onClick={handleAddTransaction}
            >
              Save
            </button>
            <button
              style={{ ...styles.actionButton, backgroundColor: "#f44336" }}
              onMouseEnter={e => e.currentTarget.style.opacity = "0.8"}
              onMouseLeave={e => e.currentTarget.style.opacity = "1"}
              onClick={handleCancel}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Transactions;

const styles = {
  container: {
    padding: "20px",
    minHeight: "100vh",
    background: "#ffffff",
    color: "#000",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  table: {
    width: "80%",
    borderCollapse: "collapse",
    marginBottom: "15px",
  },
  actionButton: {
    marginRight: "5px",
    padding: "5px 10px",
    cursor: "pointer",
    border: "none",
    borderRadius: "5px",
    color: "#fff",
    transition: "0.3s",
  },
  addButton: {
    padding: "8px 15px",
    background: "#2196F3",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    marginTop: "10px",
    transition: "0.3s",
  },
  form: {
    marginTop: "10px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    width: "80%",
  },
  input: {
    padding: "5px 10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    flex: 1,
  },
  emptyMessage: {
    textAlign: "center",
    fontStyle: "italic",
    color: "#888",
    fontSize: "18px",
    padding: "15px 0",
  },
};
