 import { useState } from "react";

function Wallet() {
  const [wallets, setWallets] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    walletName: "",
    balance: "",
    status: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`New Wallet:
Name: ${formData.walletName}
Balance: ${formData.balance}
Status: ${formData.status}`);
    setFormData({ walletName: "", balance: "", status: "" });
    setShowForm(false);
  };

  const handleEdit = (id) => {
    alert(`Edit wallet ID: ${id}`);
  };

  const handleDelete = (id) => {
    alert(`Delete wallet ID: ${id}`);
  };

  return (
    <div style={styles.container}>
      <h1>Wallets</h1>

      <table style={styles.table}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Wallet Name</th>
            <th>Balance</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {wallets.length === 0 ? (
            <tr>
              <td colSpan="5" style={styles.emptyMessage}>
                No wallets available
              </td>
            </tr>
          ) : (
            wallets.map((wallet) => (
              <tr key={wallet.id}>
                <td>{wallet.id}</td>
                <td>{wallet.walletName}</td>
                <td>{wallet.balance}</td>
                <td>{wallet.status}</td>
                <td>
                  <button
                    style={{ ...styles.actionButton, backgroundColor: "#4CAF50" }}
                    onMouseEnter={e => e.currentTarget.style.opacity = "0.8"}
                    onMouseLeave={e => e.currentTarget.style.opacity = "1"}
                    onClick={() => handleEdit(wallet.id)}
                  >
                    Edit
                  </button>
                  <button
                    style={{ ...styles.actionButton, backgroundColor: "#f44336" }}
                    onMouseEnter={e => e.currentTarget.style.opacity = "0.8"}
                    onMouseLeave={e => e.currentTarget.style.opacity = "1"}
                    onClick={() => handleDelete(wallet.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <div style={styles.addButtonContainer}>
        <button
          style={styles.addButton}
          onClick={() => setShowForm(true)}
          onMouseEnter={e => e.currentTarget.style.opacity = "0.8"}
          onMouseLeave={e => e.currentTarget.style.opacity = "1"}
        >
          Add Wallet
        </button>
      </div>

      {showForm && (
        <div style={modalStyles.overlay}>
          <div style={modalStyles.modal}>
            <h2>Add New Wallet</h2>
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <input
                name="walletName"
                placeholder="Wallet Name"
                value={formData.walletName}
                onChange={handleChange}
                required
                style={modalStyles.input}
              />
              <input
                name="balance"
                type="number"
                placeholder="Balance"
                value={formData.balance}
                onChange={handleChange}
                required
                style={modalStyles.input}
              />
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                required
                style={modalStyles.input}
              >
                <option value="">Select Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>

              <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
                <button
                  type="submit"
                  style={{ ...styles.actionButton, backgroundColor: "#4CAF50" }}
                  onMouseEnter={e => e.currentTarget.style.opacity = "0.8"}
                  onMouseLeave={e => e.currentTarget.style.opacity = "1"}
                >
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  style={{ ...styles.actionButton, backgroundColor: "#f44336" }}
                  onMouseEnter={e => e.currentTarget.style.opacity = "0.8"}
                  onMouseLeave={e => e.currentTarget.style.opacity = "1"}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Wallet;

/* ================= STYLES ================= */
const styles = {
  container: { padding: "20px" },
  table: { width: "100%", borderCollapse: "collapse" },
  emptyMessage: { textAlign: "center", padding: "40px 0", fontStyle: "italic", color: "#888" },
  addButtonContainer: { marginTop: "20px", textAlign: "center" },
  addButton: {
    padding: "8px 15px",
    cursor: "pointer",
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    transition: "0.3s",
  },
  actionButton: {
    padding: "5px 10px",
    cursor: "pointer",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    transition: "0.3s",
  },
};

const modalStyles = {
  overlay: {
    position: "fixed",
    top: 0, left: 0,
    width: "100vw", height: "100vh",
    backgroundColor: "rgba(0,0,0,0.4)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  modal: {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "8px",
    minWidth: "300px",
  },
  input: {
    padding: "8px",
    borderRadius: "4px",
    border: "1px solid #ccc",
  },
};
