
 function Settings() {
  const handleSave = () => {
    alert("Settings saved!");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Settings</h2>
      <p>هنا يمكن للأدمن تعديل إعدادات الحساب أو النظام.</p>

      <div style={{ marginTop: "20px" }}>
        <label>
          Username:
          <input
            type="text"
            placeholder="Admin"
            style={{ marginLeft: "10px", padding: "5px", borderRadius: "5px", border: "1px solid #ccc" }}
          />
        </label>
      </div>

      <div style={{ marginTop: "10px" }}>
        <label>
          Password:
          <input
            type="password"
            placeholder="******"
            style={{ marginLeft: "10px", padding: "5px", borderRadius: "5px", border: "1px solid #ccc" }}
          />
        </label>
      </div>

      <button
        onClick={handleSave}
        style={{
          marginTop: "15px",
          padding: "8px 15px",
          cursor: "pointer",
          backgroundColor: "#4CAF50", // أخضر
          color: "#fff",
          border: "none",
          borderRadius: "5px",
          transition: "0.3s",
        }}
        onMouseEnter={e => e.currentTarget.style.opacity = "0.8"}
        onMouseLeave={e => e.currentTarget.style.opacity = "1"}
      >
        Save Changes
      </button>
    </div>
  );
}

export default Settings;
