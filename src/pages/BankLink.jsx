  
      import { useState } from "react";

function BankLink() {
  const [banks, setBanks] = useState([]);
  const [showForm, setShowForm] = useState(false); // حالة ظهور النموذج
  const [formData, setFormData] = useState({
    bankName: "",
    accountNumber: "",
    status: "",
  });

  // تحديث الفورم
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // حفظ البيانات
  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`New Bank:
Bank Name: ${formData.bankName}
Account Number: ${formData.accountNumber}
Status: ${formData.status}`);

    setFormData({ bankName: "", accountNumber: "", status: "" });
    setShowForm(false);
  };

  const handleEdit = (id) => {
    alert(`Edit bank ID: ${id}`);
  };

  const handleDelete = (id) => {
    alert(`Delete bank ID: ${id}`);
  };

  return (
    <div style={styles.container}>
      <h1>Bank & Wallet</h1>

      {/* جدول الحسابات */}
      <table style={styles.table}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Bank Name</th>
            <th>Account Number</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {banks.length === 0 ? (
            <tr>
              <td colSpan="5">
                <div style={styles.emptyMessage}>
                  No bank accounts available
                </div>
              </td>
            </tr>
          ) : (
            banks.map((bank) => (
              <tr key={bank.id}>
                <td>{bank.id}</td>
                <td>{bank.bankName}</td>
                <td>{bank.accountNumber}</td>
                <td>{bank.status}</td>
                <td>
                  <button
                    style={{ ...styles.actionButton, backgroundColor: "#4CAF50" }}
                    onMouseEnter={e => e.currentTarget.style.opacity = "0.8"}
                    onMouseLeave={e => e.currentTarget.style.opacity = "1"}
                    onClick={() => handleEdit(bank.id)}
                  >
                    Edit
                  </button>
                  <button
                    style={{ ...styles.actionButton, backgroundColor: "#f44336" }}
                    onMouseEnter={e => e.currentTarget.style.opacity = "0.8"}
                    onMouseLeave={e => e.currentTarget.style.opacity = "1"}
                    onClick={() => handleDelete(bank.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* زر Add New Bank */}
      <div style={styles.addButtonContainer}>
        <button
          style={styles.addButton}
          onClick={() => setShowForm(true)}
          onMouseEnter={e => e.currentTarget.style.opacity = "0.8"}
          onMouseLeave={e => e.currentTarget.style.opacity = "1"}
        >
          Add New Bank
        </button>
      </div>

      {/* نموذج الإضافة (Modal) */}
      {showForm && (
        <div style={modalStyles.overlay}>
          <div style={modalStyles.modal}>
            <h2>Add New Bank</h2>
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <input
                name="bankName"
                placeholder="Bank Name"
                value={formData.bankName}
                onChange={handleChange}
                required
                style={modalStyles.input}
              />
              <input
                name="accountNumber"
                placeholder="Account Number"
                value={formData.accountNumber}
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

              {/* أزرار Save و Cancel مع ألوان تفاعلية */}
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

export default BankLink;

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
