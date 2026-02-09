const StatCard = ({ title, value }) => {
  return (
    <div
      style={{
        background: "white",
        padding: "22px",
        borderRadius: "14px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
        minWidth: "230px",
        textAlign: "center",
      }}
    >
      <h3 style={{ fontSize: "14px", color: "#666", marginBottom: "10px" }}>
        {title}
      </h3>
      <h2 style={{ fontSize: "34px", margin: 0, fontWeight: 700 }}>
        {value}
      </h2>
    </div>
  );
};

export default StatCard;
