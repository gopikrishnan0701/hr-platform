import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell
} from "recharts";
import Navbar from "../components/Navbar";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAIStats = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch("http://localhost:8080/api/admin/ai-stats", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) throw new Error("Failed to fetch stats");

        const data = await response.json();
        setStats(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load AI Analytics.");
      } finally {
        setLoading(false);
      }
    };

    fetchAIStats();
  }, []);

  const chartData = stats?.scoreDistribution
    ? Object.keys(stats.scoreDistribution).map((key) => ({
        range: key,
        count: stats.scoreDistribution[key],
      }))
    : [];

  if (loading)
    return (
      <div style={styles.centerContainer}>
        <div style={styles.loader}>Loading AI Analytics...</div>
      </div>
    );

  if (error)
    return (
      <>
        <Navbar />
        <div style={styles.centerContainer}>
          <div style={styles.errorText}>{error}</div>
        </div>
      </>
    );

  return (
    <>
      <Navbar />
      <div style={styles.dashboardContainer}>

        {/* Header */}
        <div style={styles.header}>
          <div>
            <h1 style={styles.title}>AI Recruitment Dashboard</h1>
            <p style={styles.subtitle}>Real-time hiring analytics and AI insights</p>
          </div>
          <div style={styles.buttonGroup}>
            <button onClick={() => navigate("/admin/jobs")} style={styles.secondaryBtn}>
              Manage Jobs
            </button>
          </div>
        </div>

        {/* 🧠 AI Intelligence Overview */}
        <div style={styles.aiOverviewGrid}>
          <div style={styles.aiCard}>
            <p style={styles.aiLabel}>Avg Match Score</p>
            <p style={styles.aiValue}>{stats.averageScore}%</p>
          </div>

          <div style={styles.aiCard}>
            <p style={styles.aiLabel}>Top Skill Gap</p>
            <p style={styles.aiValue}>
              {stats.topMissingSkills?.[0]?.skill || "N/A"}
            </p>
          </div>

          <div style={styles.aiCard}>
            <p style={styles.aiLabel}>AI Recommended</p>
            <p style={styles.aiValue}>{stats.shortlistedCount}</p>
          </div>
        </div>

        {/* Summary Cards */}
        <div style={styles.cardGrid}>
          <SummaryCard label="Total Applications" value={stats.totalApplications} color="#4F46E5" bgColor="#EEF2FF" />
          <SummaryCard label="Average AI Score" value={`${stats.averageScore}%`} color="#059669" bgColor="#ECFDF5" />
          <SummaryCard label="Shortlisted" value={stats.shortlistedCount} color="#D97706" bgColor="#FFFBEB" />
          <SummaryCard label="Rejected" value={stats.rejectedCount} color="#DC2626" bgColor="#FEF2F2" />
        </div>

        <div style={styles.chartsSection}>
          {/* Chart */}
          <div style={styles.chartCard}>
            <h3 style={styles.cardTitle}>AI Score Distribution</h3>
            <div style={{ width: "100%", height: "300px" }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                  <XAxis dataKey="range" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell key={index} fill="#6366f1" />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Skill Gaps */}
          <div style={styles.listCard}>
            <h3 style={styles.cardTitle}>Top Missing Skills</h3>
            <div style={styles.skillList}>
              {stats.topMissingSkills?.map((item, i) => (
                <div key={i} style={styles.skillItem}>
                  <span>{item.skill}</span>
                  <span>{item.count} candidates</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const SummaryCard = ({ label, value, color, bgColor }) => (
  <div style={styles.statCard}>
    <div style={{ ...styles.iconBox, backgroundColor: bgColor, color }}>
      <span style={{ fontSize: "24px", fontWeight: "bold" }}>{value}</span>
    </div>
    <span style={styles.statLabel}>{label}</span>
  </div>
);

const styles = {
  centerContainer: { display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" },
  loader: { fontSize: "18px", color: "#4f46e5", fontWeight: "600" },
  errorText: { color: "#dc2626", fontSize: "16px", fontWeight: "600" },
  dashboardContainer: { padding: "30px", maxWidth: "1200px", margin: "0 auto", backgroundColor: "#f8f9fa", fontFamily: "'Inter', sans-serif" },
  header: { display: "flex", justifyContent: "space-between", marginBottom: "30px" },
  title: { fontSize: "28px", fontWeight: "800", color: "#1f2937" },
  subtitle: { color: "#6b7280" },
  buttonGroup: { display: "flex", gap: "10px" },
  secondaryBtn: { padding: "10px 16px", borderRadius: "8px", border: "1px solid #d1d5db", backgroundColor: "white", cursor: "pointer", fontWeight: "600" },

  aiOverviewGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "20px", marginBottom: "30px" },
  aiCard: { background: "linear-gradient(135deg, #eef2ff, #ffffff)", padding: "20px", borderRadius: "16px", border: "1px solid #e5e7eb", boxShadow: "0 8px 20px rgba(0,0,0,0.05)" },
  aiLabel: { fontSize: "14px", color: "#6b7280", fontWeight: 600 },
  aiValue: { fontSize: "26px", fontWeight: 900, color: "#4f46e5" },

  cardGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "24px", marginBottom: "30px" },
  statCard: { backgroundColor: "white", borderRadius: "16px", padding: "24px", boxShadow: "0 4px 6px rgba(0,0,0,0.05)" },
  iconBox: { padding: "10px 16px", borderRadius: "12px", marginBottom: "12px" },
  statLabel: { color: "#6b7280", fontSize: "14px", textTransform: "uppercase" },

  chartsSection: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))", gap: "24px" },
  chartCard: { backgroundColor: "white", borderRadius: "16px", padding: "24px" },
  listCard: { backgroundColor: "white", borderRadius: "16px", padding: "24px" },
  cardTitle: { fontSize: "18px", fontWeight: "700" },
  skillList: { display: "flex", flexDirection: "column", gap: "12px" },
  skillItem: { display: "flex", justifyContent: "space-between", padding: "12px", backgroundColor: "#f9fafb", borderRadius: "8px" }
};

export default AdminDashboard;
