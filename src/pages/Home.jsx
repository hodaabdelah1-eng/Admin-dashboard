  import DashboardWidgets from"../components/DashboardWidget";
  function Home() {
  return (
    <div style={styles.container}>
    <DashboardWidgets/>
      {/* ===== Overview Cards ===== */}
      <div style={styles.cards}>
      </div>
      {/* ===== System Status & Admin Info ===== */}
      <div style={styles.row}>
      </div>
      </div>
  );
}

export default Home;

/* ================= STYLES ================= */

  const styles = {
  container: {
    padding: "20px",
    color: "#FFFFFF",
    background: "linear-gradient(180deg, #6A1B9A, #F7931E)", 
    minHeight: "100vh",
    color: "#fff",
  },

  cards: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "15px",
    marginBottom: "25px",
  },

  card: {
    background: "#FFFFFF",
    padding: "15px",
    borderRadius: "8px",
    border: "none",
    color: "#4A148C",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },

  row: {
    display: "flex",
    gap: "20px",
    marginBottom: "20px",
  },

  box: {
    background: "#FFFFFF",
    padding: "20px",
    borderRadius: "8px",
    border: "none",
    marginBottom: "20px",
    flex: 1,
    color: "#4A148C",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },

  actions: {
    display: "flex",
    gap: "15px",
  },

  button: {
    padding: "8px 15px",
    cursor: "pointer",
    background: "#6A1B9A",
    border: "none",
    color: "#fff",
    borderRadius: "6px",
  },
};
