import TaskForm from "../components/TaskForm";
import DashboardLayout from "../layouts/DashboardLayout";

export default function CreateTask() {
  return (
    <DashboardLayout>
      <div style={{ padding: "32px" }}>
        <h1 style={{ fontSize: "28px", marginBottom: "24px" }}>
          Create Task
        </h1>

        <div
          style={{
            background: "#ffffff",
            padding: "32px",
            borderRadius: "16px",
            maxWidth: "720px",
            boxShadow: "0 10px 20px rgba(0,0,0,0.06)",
          }}
        >
          <TaskForm />
        </div>
      </div>
    </DashboardLayout>
  );
}
