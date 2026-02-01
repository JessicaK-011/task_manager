import { useEffect, useState } from "react";
import api from "../services/api";
import DashboardLayout from "../layouts/DashboardLayout";
import StatusBadge from "../components/StatusBadge";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch tasks
  const fetchTasks = async () => {
    try {
      const res = await api.get("/tasks");
      setTasks(res.data);
    } catch (err) {
      console.error("Failed to fetch tasks", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Toggle task status
  const toggleStatus = async (task) => {
    try {
      await api.put(`/tasks/${task._id}`, {
        status: task.status === "pending" ? "completed" : "pending",
      });
      fetchTasks();
    } catch (err) {
      console.error("Failed to update status", err);
    }
  };

  const total = tasks.length;
  const pending = tasks.filter((t) => t.status === "pending").length;
  const completed = tasks.filter((t) => t.status === "completed").length;

  return (
    <DashboardLayout>
      <h1 style={{ fontSize: "28px", marginBottom: "20px" }}>Dashboard</h1>

      {/* Stats */}
      <div style={{ display: "flex", gap: "16px", marginBottom: "30px" }}>
        <StatCard label="Total Tasks" value={total} />
        <StatCard label="Pending" value={pending} />
        <StatCard label="Completed" value={completed} />
      </div>

      {/* Recent Tasks */}
      <h2 style={{ marginBottom: "12px" }}>Recent Tasks</h2>

      {loading && <div>Loading tasks...</div>}

      {!loading && tasks.length === 0 && (
        <div style={{ color: "#777" }}>
          No tasks yet. Create your first task 🚀
        </div>
      )}

      <div>
        {tasks.slice(0, 5).map((task) => (
          <div
            key={task._id}
            style={{
              background: "#fff",
              padding: "16px",
              borderRadius: "12px",
              marginBottom: "12px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              boxShadow: "0 1px 6px rgba(0,0,0,0.06)",
            }}
          >
            <div>
              <div style={{ fontWeight: "600" }}>{task.title}</div>
            </div>

            <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
              <StatusBadge status={task.status} />

              <button
                onClick={() => toggleStatus(task)}
                style={{
                  padding: "6px 12px",
                  borderRadius: "6px",
                  border: "1px solid #e5e7eb",
                  background: "#f9fafb",
                  cursor: "pointer",
                }}
              >
                {task.status === "pending" ? "Complete" : "Undo"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}

function StatCard({ label, value }) {
  return (
    <div
      style={{
        background: "#fff",
        padding: "18px",
        borderRadius: "14px",
        minWidth: "160px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
      }}
    >
      <div style={{ color: "#6b7280", fontSize: "14px" }}>{label}</div>
      <div style={{ fontSize: "26px", fontWeight: "700" }}>{value}</div>
    </div>
  );
}
