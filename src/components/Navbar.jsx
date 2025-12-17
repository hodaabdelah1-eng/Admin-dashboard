  import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const [showMenu, setShowMenu] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div style={styles.navbar}>
      
      {/* اسم النظام */}
      <div style={styles.logo}>
        Admin Dashboard
      </div>

      {/* الجزء اليمين */}
      <div style={styles.rightSection}>

        {/* Search */}
        <input
          type="text"
          placeholder="Search..."
          style={styles.search}
        />

        {/* Notifications */}
        <div style={styles.notification}>
          🔔
          <span style={styles.badge}>3</span>
        </div>

        {/* Admin Profile */}
        <div style={styles.profile} onClick={() => setShowMenu(!showMenu)}>
          👤 Admin ▾

          {showMenu && (
            <div style={styles.dropdown}>
              <div style={styles.dropdownItem}>Profile</div>
              <div style={styles.dropdownItem} onClick={() => navigate("/settings")}>
                Settings
              </div>
              <div style={styles.dropdownItem} onClick={handleLogout}>
                Logout
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default Navbar;

/* ================== STYLES ================== */

const styles = {
  navbar: {
    height: "60px",
    background: "#ffffff",
    borderBottom: "1px solid #ddd",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 20px",
  },
  logo: {
    fontWeight: "bold",
    fontSize: "18px",
  },
  rightSection: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
    position: "relative",
  },
  search: {
    padding: "6px 10px",
    border: "1px solid #ccc",
    borderRadius: "5px",
  },
  notification: {
    position: "relative",
    fontSize: "18px",
    cursor: "pointer",
  },
  badge: {
    position: "absolute",
    top: "-5px",
    right: "-8px",
    background: "red",
    color: "white",
    borderRadius: "50%",
    fontSize: "10px",
    padding: "2px 5px",
  },
  profile: {
    cursor: "pointer",
    position: "relative",
  },
  dropdown: {
    position: "absolute",
    top: "30px",
    right: "0",
    background: "#fff",
    border: "1px solid #ddd",
    borderRadius: "5px",
    width: "150px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    zIndex: 100,
  },
  dropdownItem: {
    padding: "10px",
    cursor: "pointer",
    borderBottom: "1px solid #eee",
  },
};
