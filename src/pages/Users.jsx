      
           import { useState } from "react";

function Users() {
  const [users, setUsers] = useState([]);
  const [newUser, setNewUser] = useState({ name: "", amount: "" });
  const [showForm, setShowForm] = useState(false);

  const handleView = (id) => alert(`View user ID: ${id}`);
  const handleEdit = (id) => alert(`Edit user ID: ${id}`);
  const handleDelete = (id) => setUsers(users.filter(u => u.id !== id));

  const handleAddUser = () => {
    if (!newUser.name || !newUser.amount) return alert("Enter all fields!");
    const id = users.length + 1;
    setUsers([...users, { id, ...newUser }]);
    setNewUser({ name: "", amount: "" });
    setShowForm(false);
  };

  const handleCancel = () => {
    setNewUser({ name: "", amount: "" });
    setShowForm(false);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Users</h1>

      {/* ===== جدول Users ===== */}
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
          {users.length === 0 ? (
            <tr>
              <td colSpan="4" style={styles.emptyMessage}>
                No users available
              </td>
            </tr>
          ) : (
            users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.amount}</td>
                <td>
                  <button
                    style={{ ...styles.actionButton, backgroundColor: "#4CAF50" }}
                    onMouseEnter={e => e.currentTarget.style.opacity = "0.8"}
                    onMouseLeave={e => e.currentTarget.style.opacity = "1"}
                    onClick={() => handleEdit(user.id)}
                  >
                    Edit
                  </button>
                  <button
                    style={{ ...styles.actionButton, backgroundColor: "#f44336" }}
                    onMouseEnter={e => e.currentTarget.style.opacity = "0.8"}
                    onMouseLeave={e => e.currentTarget.style.opacity = "1"}
                    onClick={() => handleDelete(user.id)}
                  >
                    Delete
                  </button>
                  <button
                    style={{ ...styles.actionButton, backgroundColor: "#2196F3" }}
                    onMouseEnter={e => e.currentTarget.style.opacity = "0.8"}
                    onMouseLeave={e => e.currentTarget.style.opacity = "1"}
                    onClick={() => handleView(user.id)}
                  >
                    View
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* ===== زر Add New User ===== */}
      <button
        style={styles.addButton}
        onClick={() => setShowForm(!showForm)}
        onMouseEnter={e => e.currentTarget.style.opacity = "0.8"}
        onMouseLeave={e => e.currentTarget.style.opacity = "1"}
      >
        {showForm ? "Cancel" : "Add New User"}
      </button>

      {/* ===== نموذج إضافة User يظهر فقط عند الضغط ===== */}
      {showForm && (
        <div style={styles.form}>
          <input
            type="text"
            placeholder="User"
            value={newUser.name}
            onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
            style={styles.input}
          />
          <input
            type="number"
            placeholder="Amount"
            value={newUser.amount}
            onChange={(e) => setNewUser({ ...newUser, amount: e.target.value })}
            style={styles.input}
          />
          <div style={{ display: "flex", gap: "10px" }}>
            <button
              style={{ ...styles.actionButton, backgroundColor: "#4CAF50" }}
              onMouseEnter={e => e.currentTarget.style.opacity = "0.8"}
              onMouseLeave={e => e.currentTarget.style.opacity = "1"}
              onClick={handleAddUser}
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

export default Users;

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
  title: {
    textAlign: "center",
    marginBottom: "20px",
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
    marginBottom: "10px",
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
    fontSize: "16px",
    padding: "20px 0",
  },
};
