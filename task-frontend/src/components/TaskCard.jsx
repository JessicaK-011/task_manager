import { useState } from "react";

export default function TaskCard({ task, onDelete, onEdit, onToggle }) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description || "");

  const handleSave = () => {
    onEdit(task._id, title, description);
    setIsEditing(false);
  };

  return (
    <div
      style={{
        background: "#ffffff",
        padding: "24px",
        borderRadius: "16px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
        marginBottom: "20px",
        maxWidth: "700px",
      }}
    >
      {/* STATUS */}
      <span
        style={{
          display: "inline-block",
          padding: "6px 14px",
          borderRadius: "999px",
          fontSize: "14px",
          fontWeight: "500",
          background:
            task.status === "completed" ? "#dcfce7" : "#ede9fe",
          color:
            task.status === "completed" ? "#166534" : "#3730a3",
        }}
      >
        {task.status}
      </span>

      {/* CONTENT */}
      <div style={{ marginTop: "16px" }}>
        {isEditing ? (
          <>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={inputStyle}
            />
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              style={{ ...inputStyle, marginTop: "10px" }}
            />
          </>
        ) : (
          <>
            <h3 style={{ fontSize: "22px", marginBottom: "6px" }}>
              {task.title}
            </h3>
            <p style={{ color: "#6b7280" }}>{task.description}</p>
          </>
        )}
      </div>

      {/* ACTIONS */}
      <div
        style={{
          display: "flex",
          gap: "10px",
          marginTop: "20px",
        }}
      >
        {isEditing ? (
          <>
            <button style={primaryBtn} onClick={handleSave}>
              Save
            </button>
            <button style={secondaryBtn} onClick={() => setIsEditing(false)}>
              Cancel
            </button>
          </>
        ) : (
          <>
           <button
  style={secondaryBtn}
  onClick={() =>
    onToggle(
      task._id,
      task.status === "pending" ? "completed" : "pending"
    )
  }
>
  {task.status === "pending" ? "Complete" : "Undo"}
</button>


            <button style={editBtn} onClick={() => setIsEditing(true)}>
              Edit
            </button>

            <button style={dangerBtn} onClick={() => onDelete(task._id)}>
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
}

/* ---------------- STYLES ---------------- */

const inputStyle = {
  width: "100%",
  padding: "10px 12px",
  borderRadius: "8px",
  border: "1px solid #d1d5db",
  fontSize: "15px",
};

const primaryBtn = {
  padding: "8px 16px",
  borderRadius: "8px",
  background: "#2563eb",
  color: "#fff",
  border: "none",
  cursor: "pointer",
};

const secondaryBtn = {
  padding: "8px 16px",
  borderRadius: "8px",
  background: "#f3f4f6",
  color: "#111827",
  border: "1px solid #e5e7eb",
  cursor: "pointer",
};

const editBtn = {
  ...secondaryBtn,
};

const dangerBtn = {
  padding: "8px 16px",
  borderRadius: "8px",
  background: "#fee2e2",
  color: "#b91c1c",
  border: "1px solid #fecaca",
  cursor: "pointer",
};
