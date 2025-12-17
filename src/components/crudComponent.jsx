import { useState } from "react";

function CRUDComponent({ title, initialData, fields }) {
  const [items, setItems] = useState(initialData);
  const [form, setForm] = useState({});
  const [isEditing, setIsEditing] = useState(false);

  // التعامل مع الفورم
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAdd = () => {
    if (!fields.every(f => form[f])) return; // تحقق من كل الحقول
    const newItem = { ...form, id: items.length + 1 };
    setItems([...items, newItem]);
    setForm({});
  };

  const handleEdit = (item) => {
    setIsEditing(true);
    setForm(item);
  };

  const handleUpdate = () => {
    setItems(items.map(i => (i.id === form.id ? form : i)));
    setIsEditing(false);
    setForm({});
  };

  const handleDelete = (id) => {
    setItems(items.filter(i => i.id !== id));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>{title}</h2>

      {/* Form ديناميكي */}
      <div style={{ margin: "20px 0" }}>
        {fields.map(f => (
          <input
            key={f}
            name={f}
            placeholder={f.charAt(0).toUpperCase() + f.slice(1)}
            value={form[f] || ""}
            onChange={handleChange}
            style={{ marginRight: "10px", padding: "5px" }}
          />
        ))}

        {isEditing ? (
          <button onClick={handleUpdate} style={{ padding: "5px 10px", cursor: "pointer" }}>Update</button>
        ) : (
          <button onClick={handleAdd} style={{ padding: "5px 10px", cursor: "pointer" }}>Add</button>
        )}
      </div>

      {/* Table ديناميكي */}
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#f4f4f4" }}>
            <th style={{ border: "1px solid #ddd", padding: "8px" }}>ID</th>
            {fields.map(f => (
              <th key={f} style={{ border: "1px solid #ddd", padding: "8px" }}>
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </th>
            ))}
            <th style={{ border: "1px solid #ddd", padding: "8px" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map(item => (
            <tr key={item.id}>
              <td style={{ border: "1px solid #ddd", padding: "8px" }}>{item.id}</td>
              {fields.map(f => (
                <td key={f} style={{ border: "1px solid #ddd", padding: "8px" }}>{item[f]}</td>
              ))}
              <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                <button onClick={() => handleEdit(item)} style={{ marginRight: "5px", cursor: "pointer" }}>Edit</button>
                <button onClick={() => handleDelete(item.id)} style={{ cursor: "pointer" }}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CRUDComponent;
