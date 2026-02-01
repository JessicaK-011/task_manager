import Sidebar from "../components/Sidebar";

export default function DashboardLayout({ children }) {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />
      <main
        style={{
          flex: 1,
          background: "#f5f6fa",
          padding: "24px",
        }}
      >
        {children}
      </main>
    </div>
  );
}
