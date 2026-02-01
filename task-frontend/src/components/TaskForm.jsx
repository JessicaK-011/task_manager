import { useState } from "react";
import api from "../services/api";

export default function TaskForm({ onSuccess }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post("/tasks", { title, description });
    setTitle("");
    setDescription("");
    onSuccess?.();
  };

  const inputStyle = {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    fontSize: "14px",
    outline: "none",
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Title */}
      <div style={{ marginBottom: "16px" }}>
        <label style={{ fontWeight: 500, display: "block", marginBottom: "6px" }}>
          Task Title
        </label>
        <input
          style={inputStyle}
          placeholder="Enter task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>

      {/* Description */}
      <div style={{ marginBottom: "20px" }}>
        <label style={{ fontWeight: 500, display: "block", marginBottom: "6px" }}>
          Description
        </label>
        <textarea
          style={{ ...inputStyle, minHeight: "90px", resize: "none" }}
          placeholder="Describe the task (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      {/* Button */}
      <button
        type="submit"
        style={{
          width: "100%",
          padding: "12px",
          background: "#2563eb",
          color: "#fff",
          border: "none",
          borderRadius: "8px",
          fontWeight: 600,
          cursor: "pointer",
        }}
      >
        Create Task
      </button>
    </form>
  );
}
