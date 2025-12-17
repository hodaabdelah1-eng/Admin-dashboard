   import { useNavigate } from "react-router-dom";

function DashboardWidgets() {
  const navigate = useNavigate();

  const widgets = [
    // ===== Clickable widgets (بتتنقل) =====
    {
      title: "Wallet",
      message: "View wallet details",
      path: "/Wallet", // صححت المسار ليتوافق مع App.jsx
    },
    {
      title: "Bank",
      message: "Manage bank accounts",
      path: "/BankLink", // صححت المسار ليتوافق مع App.jsx
    },
    {
      title: "Pending Requests",
      message: "View pending approvals",
      path: "/PendingRequests", // صححت المسار ليتوافق مع App.jsx
    },
    {
      title: "Users",
      message: "Click to view user details",
      path: "/users",
    },
    {
      title: "Transactions",
      message: "Click to view transaction details",
      path: "/transactions",
    },
  ];

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
      {widgets.map((w, index) => {
        const isClickable = Boolean(w.path);

        return (
          <div
            key={index}
            onClick={() => isClickable && navigate(w.path)}
            style={{
              cursor: isClickable ? "pointer" : "default",
              padding: "20px",
              background: "#ffffff",
              color: "#000",
              flex: "1 1 220px",
              borderRadius: "10px",
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              minHeight: "120px",
              boxShadow: isClickable
                ? "0 6px 15px rgba(0,0,0,0.15)"
                : "0 2px 6px rgba(0,0,0,0.08)",
              transition: "transform 0.25s ease, box-shadow 0.25s ease",
            }}
            onMouseEnter={(e) => {
              if (isClickable) {
                e.currentTarget.style.transform = "scale(1.05)";
                e.currentTarget.style.boxShadow =
                  "0 10px 25px rgba(0,0,0,0.2)";
              }
            }}
            onMouseLeave={(e) => {
              if (isClickable) {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow =
                  "0 6px 15px rgba(0,0,0,0.15)";
              }
            }}
          >
            <h3 style={{ margin: 0, marginBottom: "10px" }}>{w.title}</h3>
            <span style={{ fontSize: "14px", lineHeight: "1.4" }}>
              {w.message}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export default DashboardWidgets;
