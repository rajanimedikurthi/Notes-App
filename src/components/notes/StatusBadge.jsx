const StatusBadge = ({ status = "pending", onClick }) => {
  const baseStyle =
    "px-3 py-1 text-xs font-medium rounded-full capitalize transition";

  const statusStyles = {
    completed: "bg-green-100 text-green-700",
    pending: "bg-yellow-100 text-yellow-700",
    archived: "bg-gray-100 text-gray-600",
  };

  return (
    <span
      onClick={onClick}
      className={`${baseStyle} ${
        statusStyles[status] || statusStyles.pending
      } ${onClick ? "cursor-pointer hover:opacity-80" : ""}`}
    >
      {status}
    </span>
  );
};

export default StatusBadge;
