  import { useState } from "react";

function Notifications() {
  // قائمة التنبيهات حالياً فاضية
  const [notifications, setNotifications] = useState([]);

  const handleMarkAllRead = () => {
    alert("Mark all notifications as read");
  };

  const handleMarkRead = (id) => {
    alert(`Mark notification ${id} as read`);
  };

  const handleDelete = (id) => {
    alert(`Delete notification ${id}`);
  };

  return (
    <div style={styles.container}>
      <h1>Notifications</h1>

      {/* جدول التنبيهات */}
      <table style={styles.table}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Type</th>
            <th>Message</th>
            <th>Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {notifications.length === 0 ? (
            <tr>
              <td colSpan="6">
                <div style={styles.emptyMessage}>
                  No notifications available
                </div>
              </td>
            </tr>
          ) : (
            notifications.map((notif) => (
              <tr key={notif.id}>
                <td>{notif.id}</td>
                <td>{notif.type}</td>
                <td>{notif.message}</td>
                <td>{notif.date}</td>
                <td>{notif.status}</td>
                <td>
                  <button style={styles.button} onClick={() => handleMarkRead(notif.id)}>Mark as read</button>
                  <button style={styles.button} onClick={() => handleDelete(notif.id)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* زر Mark all as read أسفل الجدول */}
      <div style={{ marginTop: "15px" }}>
        <button style={styles.markAllButton} onClick={handleMarkAllRead}>
          Mark all as read
        </button>
      </div>
    </div>
  );
}

export default Notifications;

/* ================= STYLES ================= */

const styles = {
  container: {
    padding: "20px",
  },
  markAllButton: {
    padding: "8px 15px",
    cursor: "pointer",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    border: "1px solid #ccc",
  },
  emptyMessage: {
    textAlign: "center",
    padding: "40px 0",
    fontStyle: "italic",
    color: "#888",
  },
  button: {
    marginRight: "5px",
    padding: "5px 10px",
    cursor: "pointer",
  },
};
