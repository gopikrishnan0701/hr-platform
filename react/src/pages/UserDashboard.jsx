import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

const Card = ({ title, value }) => (
  <div className="stat-card" style={styles.card}>
    <p style={styles.cardTitle}>{title}</p>
    <p style={styles.cardValue}>{value}</p>
  </div>
);

const UserDashboard = () => {
  const navigate = useNavigate();

  const [totalApplied, setTotalApplied] = useState(0);
  const [shortlisted, setShortlisted] = useState(0);
  const [rejected, setRejected] = useState(0);
  const [pending, setPending] = useState(0);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/api/applications/my")
      .then((res) => {
        const apps = res.data || [];

        const s = apps.filter((a) => a.status === "SHORTLISTED").length;
        const r = apps.filter((a) => a.status === "REJECTED").length;
        const p = apps.filter((a) => a.status !== "SHORTLISTED" && a.status !== "REJECTED").length;

        setTotalApplied(apps.length);
        setShortlisted(s);
        setRejected(r);
        setPending(p);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Navbar />
      <div className="container" style={{ padding: "18px 0" }}>
        <div style={styles.headerRow}>
          <div>
            <h2 style={{ margin: 0 }}>Candidate Dashboard</h2>
            <p style={{ margin: "6px 0 0 0", opacity: 0.75 }}>
              Quick summary of your applications.
            </p>
          </div>

          <button style={styles.primaryBtn} onClick={() => navigate("/jobs")}>
            View Jobs
          </button>
        </div>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <div style={styles.grid}>
            <Card title="Applied Jobs" value={totalApplied} />
            <Card title="Shortlisted" value={shortlisted} />
            <Card title="Rejected" value={rejected} />
            <Card title="Pending" value={pending} />
          </div>
        )}
      </div>
    </>
  );
};

export default UserDashboard;

const styles = {
  headerRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 16,
  },
  primaryBtn: {
    background: "#111827",
    color: "white",
    border: "none",
    borderRadius: 12,
    padding: "10px 14px",
    cursor: "pointer",
    fontWeight: 800,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: 14,
  },
  card: {
    borderRadius: 16,
    padding: 16,
    background: "white",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
  },
  cardTitle: { margin: 0, opacity: 0.7, fontWeight: 700 },
  cardValue: { margin: "8px 0 0 0", fontSize: 30, fontWeight: 900 },
};
