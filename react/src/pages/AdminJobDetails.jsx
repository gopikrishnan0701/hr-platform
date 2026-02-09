import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import Navbar from "../components/Navbar";
import { getAdminJobById } from "../services/adminService";

const AdminJobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadJob = async () => {
    try {
      setLoading(true);
      const data = await getAdminJobById(id);
      setJob(data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load job ❌");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadJob();
  }, [id]);

  const badge = (status) => {
    const s = (status || "").toUpperCase();
    const isOpen = s === "OPEN";

    return (
      <span
        style={{
          padding: "7px 16px",
          borderRadius: "999px",
          fontSize: "13px",
          fontWeight: 800,
          background: isOpen ? "#dcfce7" : "#fee2e2",
          color: isOpen ? "#15803d" : "#b91c1c",
        }}
      >
        {s || "N/A"}
      </span>
    );
  };

  if (loading)
    return (
      <>
        <Navbar />
        <div style={loadingBox}>Loading job details...</div>
      </>
    );

  if (!job)
    return (
      <>
        <Navbar />
        <div style={loadingBox}>Job not found.</div>
      </>
    );

  return (
    <>
      <Navbar />

      <div style={container}>
        {/* Header */}
        <div style={headerRow}>
          <div>
            <h1 style={title}>Job Details</h1>
            <p style={subtitle}>Complete job information overview</p>
          </div>

          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <button onClick={() => navigate("/admin/jobs")} style={backBtn}>
              ← Back
            </button>

            <button
              onClick={() => navigate(`/admin/jobs/${job.id}/edit`)}
              style={editBtn}
            >
              Edit Job
            </button>
          </div>
        </div>

        {/* Main Info Card */}
        <div style={card}>
          {/* Top Section */}
          <div style={topRow}>
            <div>
              <div style={label}>Job Title</div>
              <div style={value}>{job.title}</div>
            </div>

            <div>
              <div style={label}>Status</div>
              <div style={{ marginTop: "8px" }}>{badge(job.status)}</div>
            </div>
          </div>

          <hr style={hr} />

          {/* Metadata Grid */}
          <div style={grid}>
            <Info label="Company" value={job.company} />
            <Info label="Location" value={job.location} />
            <Info label="Job ID" value={job.id} />
            {job.createdAt && (
              <Info
                label="Created At"
                value={new Date(job.createdAt).toLocaleString()}
              />
            )}
          </div>

          <hr style={hr} />

          {/* Description */}
          <div>
            <div style={label}>Job Description</div>
            <p style={description}>{job.description || "No description provided."}</p>
          </div>
        </div>
      </div>
    </>
  );
};

const Info = ({ label, value }) => (
  <div style={infoBox}>
    <div style={infoLabel}>{label}</div>
    <div style={infoValue}>{value || "N/A"}</div>
  </div>
);

/* ---------------- STYLES ---------------- */

const container = {
  padding: "30px",
  maxWidth: "1000px",
  margin: "0 auto",
};

const loadingBox = {
  padding: "30px",
  textAlign: "center",
  color: "#555",
};

const headerRow = {
  display: "flex",
  justifyContent: "space-between",
  flexWrap: "wrap",
  gap: "12px",
  marginBottom: "20px",
};

const title = { fontSize: "28px", fontWeight: 900, marginBottom: "4px" };
const subtitle = { margin: 0, color: "#666" };

const card = {
  background: "white",
  padding: "24px",
  borderRadius: "16px",
  boxShadow: "0 4px 14px rgba(0,0,0,0.06)",
};

const topRow = {
  display: "flex",
  justifyContent: "space-between",
  flexWrap: "wrap",
  gap: "16px",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
  gap: "14px",
};

const infoBox = {
  background: "#f8fafc",
  padding: "14px",
  borderRadius: "12px",
};

const infoLabel = { fontSize: "12px", color: "#666", fontWeight: 700 };
const infoValue = { fontSize: "14px", fontWeight: 700, marginTop: "6px" };

const label = { fontSize: "13px", color: "#666", fontWeight: 700 };
const value = { fontSize: "22px", fontWeight: 900, marginTop: "6px" };

const description = {
  marginTop: "12px",
  color: "#333",
  lineHeight: 1.7,
  whiteSpace: "pre-wrap",
};

const hr = { margin: "22px 0", border: "none", borderTop: "1px solid #eee" };

const backBtn = {
  padding: "10px 14px",
  borderRadius: "10px",
  border: "1px solid #ddd",
  background: "#f4f6f8",
  cursor: "pointer",
  fontWeight: 700,
};

const editBtn = {
  padding: "10px 16px",
  borderRadius: "10px",
  border: "none",
  background: "#111",
  color: "white",
  cursor: "pointer",
  fontWeight: 800,
};

export default AdminJobDetails;
