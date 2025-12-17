
  
import { Link } from "react-router-dom";
import { useState } from "react";

function Sidebar() {
  const [hovered, setHovered] = useState(null);

  return (
    <div style={styles.sidebar}>

      {/* عنوان */}
      <h2 style={styles.title}>Admin Panel</h2>

      <Link
        to="/dashboard"
        onMouseEnter={() => setHovered("dashboard")}
        onMouseLeave={() => setHovered(null)}
        style={{
          ...styles.link,
          color: hovered === "dashboard" ? "#FFFFFF" : "#000",
        }}
      >
        Overview
      </Link>

      <Link
        to="/users"
        onMouseEnter={() => setHovered("users")}
        onMouseLeave={() => setHovered(null)}
        style={{
          ...styles.link,
          color: hovered === "users" ? "#FFFFFF" : "#000",
        }}
      >
        Users
      </Link>

      <Link
        to="/transactions"
        onMouseEnter={() => setHovered("transactions")}
        onMouseLeave={() => setHovered(null)}
        style={{
          ...styles.link,
          color: hovered === "transactions" ? "#FFFFFF" : "#000",
        }}
      >
        Transactions
      </Link>
<Link
  to="/PendingRequests"
  onMouseEnter={() => setHovered("Pending")}
  onMouseLeave={() => setHovered(null)}
  style={{
    ...styles.link,
    color: hovered === "pending" ? "#FFFFFF" : "#000",
  }}
>
  PendingRequests
</Link>

      <Link
        to="/BankLink"
        onMouseEnter={() => setHovered("Bank")}
        onMouseLeave={() => setHovered(null)}
        style={{
          ...styles.link,
          color: hovered === "bank" ? "#FFFFFF" : "#000",
        }}
      >
        BankLink
      </Link>

<Link
        to="/Wallet"
        onMouseEnter={() => setHovered("Wallet")}
        onMouseLeave={() => setHovered(null)}
        style={{
          ...styles.link,
          color: hovered === "bank" ? "#FFFFFF" : "#000",
        }}
      >
         Wallet
      </Link>







      <Link
        to="/notifications"
        onMouseEnter={() => setHovered("notifications")}
        onMouseLeave={() => setHovered(null)}
        style={{
          ...styles.link,
          color: hovered === "notifications" ? "#FFFFFF" : "#000",
        }}
      >
        Notifications
      </Link>

      <Link
        to="/settings"
        onMouseEnter={() => setHovered("settings")}
        onMouseLeave={() => setHovered(null)}
        style={{
          ...styles.link,
          color: hovered === "settings" ? "#FFFFFF" : "#000",
        }}
      >
        Settings
      </Link>

    </div>
  );
}

export default Sidebar;

/* ================= STYLES ================= */

const styles = {
  sidebar: {
    width: "230px",
    background:  "linear-gradient(180deg, #6A1B9A, #F7931E)", 
    color: "#FFFFFF",
    minHeight: "100vh",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },
  title: {
    marginBottom: "25px",
    fontSize: "20px",
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  link: {
    textDecoration: "none",
    padding: "10px 12px",
    borderRadius: "6px",
    fontSize: "15px",
    transition: "0.3s",
  },
};
