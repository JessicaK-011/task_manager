import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const { pathname } = useLocation();

  const linkStyle = (path) => ({
    padding: "12px 16px",
    display: "block",
    textDecoration: "none",
    color: pathname === path ? "#2563eb" : "#374151",
    background: pathname === path ? "#eef2ff" : "transparent",
    borderRadius: "8px",
    marginBottom: "8px",
    fontWeight: pathname === path ? "600" : "500",
  });

  return (
    <aside
      style={{
        width: "260px",
        padding: "24px",
        background: "#ffffff",
        borderRight: "1px solid #e5e7eb",
        minHeight: "100vh",
      }}
    >
      <h2 style={{ fontSize: "20px", marginBottom: "24px" }}>
        Task Manager
      </h2>

      <nav>
        <Link to="/dashboard" style={linkStyle("/dashboard")}>
          Dashboard
        </Link>

        <Link to="/tasks" style={linkStyle("/tasks")}>
          Manage Tasks
        </Link>

        <Link to="/create-task" style={linkStyle("/create-task")}>
          Create Task
        </Link>
      </nav>
    </aside>
  );
}
