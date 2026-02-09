import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { getMyApplications } from "../services/applicationService";

const CandidateDashboard = () => {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    total: 0,
    applied: 0,
    shortlisted: 0,
    rejected: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const data = (await getMyApplications()) || [];

      const normalizedStatus = (status) =>
        status?.toUpperCase?.() || "";

      const newStats = {
        total: data.length,
        applied: data.filter((app) =>
          ["APPLIED", "PENDING"].includes(normalizedStatus(app.status))
        ).length,
        shortlisted: data.filter(
          (app) => normalizedStatus(app.status) === "SHORTLISTED"
        ).length,
        rejected: data.filter(
          (app) => normalizedStatus(app.status) === "REJECTED"
        ).length,
      };

      setStats(newStats);
    } catch (err) {
      setError("Unable to load application data.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div style={{ padding: "2rem", textAlign: "center", color: "#6b7280" }}>
          Loading dashboard...
        </div>
      </>
    );
  }

  return (
    <div className="dashboard-container">
      <Navbar />

      <style>{`
        .dashboard-container {
          background-color: #f9fafb;
          min-height: 100vh;
          font-family: 'Inter', sans-serif;
        }

        .content-wrapper {
          max-width: 1200px;
          margin: 0 auto;
          padding: 2rem;
        }

        .header-section {
          margin-bottom: 2rem;
        }

        .page-title {
          font-size: 1.875rem;
          font-weight: 700;
          color: #111827;
          margin-bottom: 0.5rem;
        }

        .page-subtitle {
          color: #6b7280;
          font-size: 1rem;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .stat-card {
          background: white;
          padding: 1.5rem;
          border-radius: 8px;
          box-shadow: 0 1px 3px rgba(0,0,0,0.1);
          border: 1px solid #e5e7eb;
        }

        .stat-label {
          color: #6b7280;
          font-size: 0.875rem;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 0.5rem;
        }

        .stat-value {
          font-size: 2.25rem;
          font-weight: 700;
          color: #1f2937;
        }

        .action-card {
          background: white;
          padding: 2rem;
          border-radius: 8px;
          border: 1px solid #e5e7eb;
          text-align: center;
          max-width: 600px;
          margin: 0 auto;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
        }

        .action-title {
          font-size: 1.25rem;
          font-weight: 600;
          margin-bottom: 1rem;
          color: #111827;
        }

        .btn-primary {
          background-color: #2563eb;
          color: white;
          padding: 0.75rem 1.5rem;
          border-radius: 6px;
          font-weight: 500;
          border: none;
          cursor: pointer;
          font-size: 1rem;
        }

        .btn-primary:hover {
          background-color: #1d4ed8;
        }
      `}</style>

      <div className="content-wrapper">
        <div className="header-section">
          <h1 className="page-title">Your Application Dashboard</h1>
          <p className="page-subtitle">
            Track your job applications and next steps
          </p>
        </div>

        {error && (
          <div style={{ color: "red", marginBottom: "1rem" }}>{error}</div>
        )}

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-label">Total Applications</div>
            <div className="stat-value">{stats.total}</div>
          </div>

          <div className="stat-card">
            <div className="stat-label" style={{ color: "#d97706" }}>
              Pending
            </div>
            <div className="stat-value">{stats.applied}</div>
          </div>

          <div className="stat-card">
            <div className="stat-label" style={{ color: "#059669" }}>
              Shortlisted
            </div>
            <div className="stat-value">{stats.shortlisted}</div>
          </div>

          <div className="stat-card">
            <div className="stat-label" style={{ color: "#dc2626" }}>
              Rejected
            </div>
            <div className="stat-value">{stats.rejected}</div>
          </div>
        </div>

        <div className="action-card">
          {stats.total === 0 ? (
            <>
              <h3 className="action-title">
                You haven’t applied to any jobs yet.
              </h3>
              <button
                className="btn-primary"
                onClick={() => navigate("/jobs")}
              >
                Browse Jobs
              </button>
            </>
          ) : (
            <>
              <h3 className="action-title">
                Track the progress of your applications.
              </h3>
              <button
                className="btn-primary"
                onClick={() => navigate("/applications")}
              >
                View Applications
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CandidateDashboard;
