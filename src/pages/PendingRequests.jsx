 
   import { useState } from "react";

function PendingRequests() {
  // حالة إظهار نموذج الإضافة
  const [showForm, setShowForm] = useState(false);

  // حالة النموذج نفسه
  const [formData, setFormData] = useState({
    requestType: "",
    date: "",
    status: "",
  });

  // دالة تحديث البيانات في الفورم
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // دالة حفظ الطلب
  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`New Pending Request:
Type: ${formData.requestType}
Date: ${formData.date}
Status: ${formData.status}`);
    // بعد الحفظ إغلاق النموذج وإعادة تعيين البيانات
    setShowForm(false);
    setFormData({ requestType: "", date: "", status: "" });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Pending Requests</h1>

      {/* جدول فارغ */}
      <table style={{ width: "100%", marginTop: "20px", borderCollapse: "collapse", border: "1px solid #ddd" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Request Type</th>
            <th>Date</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td colSpan="5" style={{ textAlign: "center", padding: "30px", color: "#888" }}>
              No pending requests available
            </td>
          </tr>
        </tbody>
      </table>

      {/* زر Add Request تحت الجدول */}
      <div style={{ marginTop: "20px" }}>
        <button
          onClick={() => setShowForm(!showForm)}
          style={{
            padding: "8px 15px",
            cursor: "pointer",
            backgroundColor: "#007bff",
            color: "#fff",
            border: "none",
            borderRadius: "4px",
            transition: "0.3s",
          }}
          onMouseEnter={e => e.currentTarget.style.opacity = "0.8"}
          onMouseLeave={e => e.currentTarget.style.opacity = "1"}
        >
          {showForm ? "Hide Form" : "Add Request"}
        </button>
      </div>

      {/* نموذج الإضافة تحت الزر */}
      {showForm && (
        <form onSubmit={handleSubmit} style={{ marginTop: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
          <input
            name="requestType"
            placeholder="Request Type"
            value={formData.requestType}
            onChange={handleChange}
            required
            style={{
              padding: "8px",
              borderRadius: "4px",
              border: "1px solid #ccc",
            }}
          />
          <input
            name="date"
            type="date"
            value={formData.date}
            onChange={handleChange}
            required
            style={{
              padding: "8px",
              borderRadius: "4px",
              border: "1px solid #ccc",
            }}
          />
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            required
            style={{
              padding: "8px",
              borderRadius: "4px",
              border: "1px solid #ccc",
            }}
          >
            <option value="">Select Status</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
          </select>

          {/* أزرار Save و Cancel مع ألوان تفاعلية */}
          <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
            <button
              type="submit"
              style={{
                padding: "8px 15px",
                cursor: "pointer",
                backgroundColor: "#4CAF50",
                color: "#fff",
                border: "none",
                borderRadius: "4px",
                transition: "0.3s",
              }}
              onMouseEnter={e => e.currentTarget.style.opacity = "0.8"}
              onMouseLeave={e => e.currentTarget.style.opacity = "1"}
            >
              Save
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              style={{
                padding: "8px 15px",
                cursor: "pointer",
                backgroundColor: "#f44336",
                color: "#fff",
                border: "none",
                borderRadius: "4px",
                transition: "0.3s",
              }}
              onMouseEnter={e => e.currentTarget.style.opacity = "0.8"}
              onMouseLeave={e => e.currentTarget.style.opacity = "1"}
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default PendingRequests;
