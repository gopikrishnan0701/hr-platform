import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";

import Navbar from "../components/Navbar";
import { getApplicationById, updateApplicationStatus } from "../services/adminService";

const AdminApplicationDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [app, setApp] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      setLoading(true);
      const data = await getApplicationById(id);
      setApp(data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load application ❌");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [id]);

  const badge = (status) => {
    const s = (status || "").toUpperCase();
    let bg = "#e5e7eb";
    let color = "#111";

    if (s === "APPLIED") {
      bg = "#dbeafe"; color = "#1d4ed8";
    } else if (s === "SHORTLISTED") {
      bg = "#dcfce7"; color = "#15803d";
    } else if (s === "REJECTED") {
      bg = "#fee2e2"; color = "#b91c1c";
    }

    return (
      <span style={{
        padding: "7px 14px",
        borderRadius: "999px",
        fontSize: "13px",
        fontWeight: 900,
        background: bg,
        color,
      }}>
        {s}
      </span>
    );
  };

  const formatDate = (val) => {
    if (!val) return "N/A";
    const d = new Date(val);
    if (isNaN(d.getTime())) return "N/A";
    return d.toLocaleString();
  };

  const updateStatus = async (newStatus) => {
    try {
      await updateApplicationStatus(app.id || app._id, newStatus);
      toast.success("Status updated ✅");
      load();
    } catch (err) {
      console.error(err);
      toast.error("Failed to update status ❌");
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div style={{ padding: "30px" }}>Loading application...</div>
      </>
    );
  }

  if (!app) {
    return (
      <>
        <Navbar />
        <div style={{ padding: "30px" }}>Application not found.</div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div style={{ padding: "30px", maxWidth: "900px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", flexWrap: "wrap" }}>
          <div>
            <h1 style={{ fontSize: "28px", fontWeight: 950, marginBottom: "6px" }}>
              Application Details
            </h1>
            <p style={{ margin: 0, color: "#666" }}>
              View and manage candidate application
            </p>
          </div>

          <button
            onClick={() => navigate("/admin/applications")}
            style={{
              padding: "10px 14px",
              borderRadius: "10px",
              border: "1px solid #ddd",
              background: "#111",
              color: "white",
              cursor: "pointer",
              fontWeight: 800,
              height: "42px"
            }}
          >
            ← Back
          </button>
        </div>

        {/* Main Card */}
        <div style={{
          marginTop: "18px",
          background: "white",
          padding: "20px",
          borderRadius: "16px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
        }}>
          {/* Top row */}
          <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "12px" }}>
            <div>
              <div style={{ fontSize: "13px", color: "#666", fontWeight: 800 }}>Candidate</div>
              <div style={{ fontSize: "18px", fontWeight: 900 }}>
                {app.applicantEmail || "N/A"}
              </div>
            </div>

            <div>
              <div style={{ fontSize: "13px", color: "#666", fontWeight: 800 }}>Status</div>
              <div style={{ marginTop: "4px" }}>{badge(app.status)}</div>
            </div>
          </div>

          <hr style={{ margin: "18px 0", border: "none", borderTop: "1px solid #eee" }} />

          {/* Details Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
            <Info label="Job ID" value={app.jobId || "N/A"} />
            <Info label="Job Title (Snapshot)" value={app.jobTitleSnapshot || "N/A"} />
            <Info label="Company (Snapshot)" value={app.companySnapshot || "N/A"} />
            <Info label="Location (Snapshot)" value={app.locationSnapshot || "N/A"} />
            <Info label="Applied At" value={formatDate(app.appliedAt)} />
            <Info label="Updated At" value={formatDate(app.updatedAt)} />
          </div>

          {/* Action */}
          <div style={{ marginTop: "18px", display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <button
              onClick={() => updateStatus("SHORTLISTED")}
              style={btn("#15803d")}
            >
              Shortlist
            </button>

            <button
              onClick={() => updateStatus("REJECTED")}
              style={btn("#b91c1c")}
            >
              Reject
            </button>

            <button
              onClick={() => updateStatus("APPLIED")}
              style={btn("#1d4ed8")}
            >
              Mark Applied
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

const Info = ({ label, value }) => (
  <div style={{ background: "#f8fafc", padding: "12px", borderRadius: "12px" }}>
    <div style={{ fontSize: "12px", color: "#666", fontWeight: 900 }}>{label}</div>
    <div style={{ fontSize: "14px", fontWeight: 800, marginTop: "6px" }}>{value}</div>
  </div>
);

const btn = (bg) => ({
  padding: "10px 14px",
  borderRadius: "10px",
  border: "none",
  background: bg,
  color: "white",
  cursor: "pointer",
  fontWeight: 900,
});

export default AdminApplicationDetails;
