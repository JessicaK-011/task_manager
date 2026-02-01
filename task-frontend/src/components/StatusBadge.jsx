export default function StatusBadge({ status }) {
  const colors = {
    pending: "#ede9fe",
    completed: "#dcfce7",
  };

  return (
    <span
      style={{
        background: colors[status],
        padding: "4px 10px",
        borderRadius: "999px",
        fontSize: "12px",
      }}
    >
      {status}
    </span>
  );
}
