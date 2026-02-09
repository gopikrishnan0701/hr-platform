import { useNavigate } from "react-router-dom";

const RecentApplicationsTable = ({ applications }) => {
  const navigate = useNavigate();

  const statusBadge = (status) => {
    const s = (status || "").toUpperCase();

    let bg = "#e5e7eb";
    let color = "#111";

    if (s === "APPLIED") {
      bg = "#dbeafe";
      color = "#1d4ed8";
    } else if (s === "SHORTLISTED") {
      bg = "#dcfce7";
      color = "#15803d";
    } else if (s === "REJECTED") {
      bg = "#fee2e2";
      color = "#b91c1c";
    }

    return (
      <span
        style={{
          padding: "6px 12px",
          borderRadius: "999px",
          fontSize: "13px",
          fontWeight: 800,
          background: bg,
          color,
          display: "inline-block",
          minWidth: "110px",
          textAlign: "center",
        }}
      >
        {s || "N/A"}
      </span>
    );
  };

  return (
    <div
      style={{
        background: "white",
        padding: "18px",
        borderRadius: "14px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
        marginTop: "24px",
        overflowX: "auto",
      }}
    >
      {/* ✅ Header Row */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "12px",
          gap: "12px",
          flexWrap: "wrap",
        }}
      >
        <h2 style={{ fontSize: "18px", fontWeight: 900, margin: 0 }}>
          Recent Applications (Last 10)
        </h2>

        <button
          onClick={() => navigate("/admin/applications")}
          style={{
            padding: "10px 14px",
            borderRadius: "10px",
            border: "1px solid #ddd",
            background: "#111",
            color: "white",
            cursor: "pointer",
            fontWeight: 700,
          }}
        >
          View All Applications →
        </button>
      </div>

      {applications.length === 0 ? (
        <p style={{ color: "#666", margin: 0 }}>No applications found.</p>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f4f6f8", textAlign: "left" }}>
              <th style={thStyle}>Candidate</th>
              <th style={thStyle}>Job Title</th>
              <th style={thStyle}>Status</th>
              <th style={thStyle}>Applied Date</th>
            </tr>
          </thead>

          <tbody>
            {applications.map((app) => (
              <tr
                key={app.id || app._id}
                style={{
                  borderBottom: "1px solid #eee",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#fafafa")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
              >
                <td style={tdStyle}>{app.candidateEmail || "N/A"}</td>

                <td style={tdStyle}>
                  <span style={{ fontWeight: 700 }}>
                    {app.jobTitle || "N/A"}
                  </span>
                </td>

                <td style={tdStyle}>{statusBadge(app.status)}</td>

                <td style={tdStyle}>
                  {formatDate(app.appliedAt || app.createdAt || app.updatedAt)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

const thStyle = {
  padding: "12px",
  fontSize: "14px",
  color: "#333",
  fontWeight: 900,
};

const tdStyle = {
  padding: "12px",
  fontSize: "14px",
  color: "#111",
};

function formatDate(dateVal) {
  if (!dateVal) return "N/A";
  const d = new Date(dateVal);
  if (isNaN(d.getTime())) return "N/A";
  return d.toLocaleString();
}

export default RecentApplicationsTable;
