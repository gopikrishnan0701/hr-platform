import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

const StatCard = ({ title, value }) => (
  <div className="stat-card" style={styles.card}>
    <p style={styles.cardTitle}>{title}</p>
    <p style={styles.cardValue}>{value}</p>
  </div>
);

const Dashboard = () => {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    totalApplications: 0,
    applied: 0,
    shortlisted: 0,
    rejected: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/api/admin/stats")
      .then((res) => {
        setStats(res.data);
      })
      .catch((err) => {
        console.log("Failed to load admin stats", err);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Navbar />
      <div className="container" style={styles.container}>
        <div style={styles.headerRow}>
          <div>
            <h2 style={styles.heading}>Admin Dashboard</h2>
            <p style={styles.subtext}>Manage job postings and applications</p>
          </div>

          <div style={styles.btnRow}>
            <button style={styles.primaryBtn} onClick={() => navigate("/create-job")}>
              + Create Job
            </button>
            <button style={styles.secondaryBtn} onClick={() => navigate("/admin/applications")}>
              View Applications
            </button>
          </div>
        </div>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <div style={styles.grid}>
            <StatCard title="Total Applications" value={stats.totalApplications} />
            <StatCard title="Pending (Applied)" value={stats.applied} />
            <StatCard title="Shortlisted" value={stats.shortlisted} />
            <StatCard title="Rejected" value={stats.rejected} />
          </div>
        )}
      </div>
    </>
  );
};

export default Dashboard;

const styles = {
  container: { padding: "18px 0" },
  headerRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: "12px",
    flexWrap: "wrap",
    marginBottom: "16px",
  },
  heading: { margin: 0 },
  subtext: { margin: "6px 0 0 0", opacity: 0.75 },
  btnRow: { display: "flex", gap: "10px", flexWrap: "wrap" },
  primaryBtn: {
    background: "#111827",
    color: "white",
    border: "none",
    borderRadius: "10px",
    padding: "10px 14px",
    cursor: "pointer",
  },
  secondaryBtn: {
    background: "#f3f4f6",
    border: "1px solid #e5e7eb",
    borderRadius: "10px",
    padding: "10px 14px",
    cursor: "pointer",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "14px",
  },
  card: {
    borderRadius: "16px",
    padding: "16px",
    background: "white",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
  },
  cardTitle: { margin: 0, opacity: 0.7, fontWeight: 600 },
  cardValue: { margin: "8px 0 0 0", fontSize: 30, fontWeight: 800 },
};
