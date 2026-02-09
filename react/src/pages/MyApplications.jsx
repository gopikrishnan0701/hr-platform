import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../services/api";

const badgeStyle = (status) => {
  switch (status) {
    case "SHORTLISTED":
      return { background: "#d1fae5", color: "#065f46" };
    case "REJECTED":
      return { background: "#fee2e2", color: "#7f1d1d" };
    default:
      return { background: "#fef3c7", color: "#92400e" };
  }
};

const formatDate = (iso) => {
  if (!iso) return "-";
  try {
    return new Date(iso).toLocaleDateString() + " " + new Date(iso).toLocaleTimeString();
  } catch {
    return "-";
  }
};

const MyApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    api
      .get("/api/applications/my")
      .then((res) => setApplications(res.data || []))
      .catch(() => setErr("Failed to load applications"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={styles.page}>
      <Navbar />

      <div style={styles.container}>
        <div style={styles.header}>
          <h1 style={styles.title}>My Applications</h1>
          <p style={styles.subtitle}>Track the progress of jobs you’ve applied for</p>
        </div>

        {loading && <p style={styles.infoText}>Loading applications...</p>}
        {err && <p style={styles.errorText}>{err}</p>}
        {!loading && !err && applications.length === 0 && (
          <p style={styles.infoText}>You haven’t applied for any jobs yet.</p>
        )}

        <div style={styles.grid}>
          {applications.map((app) => (
            <div key={app.id} style={styles.card}>
              <div style={styles.cardHeader}>
                <div>
                  <p style={styles.label}>Position</p>
                  <h3 style={styles.jobTitle}>{app.jobTitleSnapshot || "Job Title"}</h3>
                  <p style={styles.company}>
                    {app.companySnapshot || "Company"} • {app.locationSnapshot || "Location"}
                  </p>
                </div>

                <span style={{ ...styles.badge, ...badgeStyle(app.status) }}>
                  {app.status}
                </span>
              </div>

              <div style={styles.metaRow}>
                <span><b>Email:</b> {app.applicantEmail}</span>
                <span><b>Applied:</b> {formatDate(app.appliedAt)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MyApplications;

const styles = {
  page: {
    background: "#f9fafb",
    minHeight: "100vh",
  },
  container: {
    maxWidth: 1100,
    margin: "0 auto",
    padding: "2rem 1rem",
  },
  header: {
    marginBottom: "2rem",
  },
  title: {
    fontSize: "1.8rem",
    fontWeight: 800,
    color: "#111827",
    marginBottom: 6,
  },
  subtitle: {
    color: "#6b7280",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "1.5rem",
  },
  card: {
    background: "white",
    borderRadius: 16,
    padding: "1.5rem",
    border: "1px solid #e5e7eb",
    boxShadow: "0 4px 12px rgba(0,0,0,0.04)",
  },
  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    gap: 12,
  },
  label: {
    fontSize: 12,
    textTransform: "uppercase",
    fontWeight: 600,
    color: "#9ca3af",
    marginBottom: 4,
  },
  jobTitle: {
    margin: 0,
    fontSize: "1.1rem",
    fontWeight: 700,
    color: "#111827",
  },
  company: {
    marginTop: 4,
    color: "#6b7280",
    fontSize: 14,
  },
  badge: {
    padding: "6px 12px",
    borderRadius: 999,
    fontSize: 12,
    fontWeight: 700,
    height: "fit-content",
  },
  metaRow: {
    marginTop: 14,
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 10,
    fontSize: 14,
    color: "#6b7280",
  },
  infoText: { color: "#6b7280" },
  errorText: { color: "#dc2626" },
};
