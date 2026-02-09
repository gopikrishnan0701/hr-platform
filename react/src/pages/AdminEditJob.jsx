import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import toast from "react-hot-toast";
import { getJobById, updateJob } from "../services/adminService";

const AdminEditJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [job, setJob] = useState({
    title: "",
    company: "",
    location: "",
    description: "",
    status: "OPEN",
  });

  useEffect(() => {
    const loadJob = async () => {
      try {
        const data = await getJobById(id);
        setJob(data);
      } catch (err) {
        toast.error("Failed to load job ❌");
      } finally {
        setLoading(false);
      }
    };
    loadJob();
  }, [id]);

  const handleChange = (e) => {
    setJob({ ...job, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      await updateJob(id, job);
      toast.success("Job updated successfully ✅");
      navigate("/admin/jobs");
    } catch (err) {
      toast.error("Update failed ❌");
    } finally {
      setSaving(false);
    }
  };

  if (loading)
    return (
      <>
        <Navbar />
        <div style={loadingBox}>Loading job data...</div>
      </>
    );

  return (
    <>
      <Navbar />

      <div style={container}>
        {/* Header */}
        <div style={headerRow}>
          <div>
            <h1 style={title}>Edit Job</h1>
            <p style={subtitle}>Update job information and hiring status</p>
          </div>

          <button onClick={() => navigate("/admin/jobs")} style={backBtn}>
            ← Back to Jobs
          </button>
        </div>

        {/* Form Card */}
        <form onSubmit={handleSubmit} style={card}>
          <div style={grid}>
            <FormField label="Job Title">
              <input
                name="title"
                value={job.title}
                onChange={handleChange}
                style={input}
                required
              />
            </FormField>

            <FormField label="Company">
              <input
                name="company"
                value={job.company}
                onChange={handleChange}
                style={input}
                required
              />
            </FormField>

            <FormField label="Location">
              <input
                name="location"
                value={job.location}
                onChange={handleChange}
                style={input}
                required
              />
            </FormField>

            <FormField label="Status">
              <select
                name="status"
                value={job.status}
                onChange={handleChange}
                style={input}
              >
                <option value="OPEN">OPEN</option>
                <option value="CLOSED">CLOSED</option>
              </select>
            </FormField>
          </div>

          <FormField label="Job Description">
            <textarea
              name="description"
              value={job.description}
              onChange={handleChange}
              style={{ ...input, height: "140px", resize: "vertical" }}
              required
            />
          </FormField>

          {/* Buttons */}
          <div style={buttonRow}>
            <button type="submit" style={primaryBtn} disabled={saving}>
              {saving ? "Saving..." : "Update Job"}
            </button>

            <button
              type="button"
              onClick={() => navigate("/admin/jobs")}
              style={secondaryBtn}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

const FormField = ({ label, children }) => (
  <div style={{ marginBottom: "18px" }}>
    <label style={labelStyle}>{label}</label>
    {children}
  </div>
);

/* ---------------- STYLES ---------------- */

const container = {
  padding: "30px",
  maxWidth: "900px",
  margin: "0 auto",
};

const loadingBox = {
  padding: "40px",
  textAlign: "center",
  color: "#555",
};

const headerRow = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  flexWrap: "wrap",
  gap: "12px",
  marginBottom: "20px",
};

const title = { fontSize: "28px", fontWeight: 900, marginBottom: "4px" };
const subtitle = { margin: 0, color: "#666" };

const card = {
  background: "white",
  padding: "28px",
  borderRadius: "16px",
  boxShadow: "0 4px 14px rgba(0,0,0,0.06)",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
  gap: "20px",
};

const labelStyle = {
  display: "block",
  fontSize: "13px",
  fontWeight: 700,
  marginBottom: "6px",
  color: "#444",
};

const input = {
  width: "100%",
  padding: "12px",
  borderRadius: "10px",
  border: "1px solid #ddd",
  fontSize: "14px",
};

const buttonRow = {
  display: "flex",
  gap: "12px",
  marginTop: "10px",
  flexWrap: "wrap",
};

const primaryBtn = {
  padding: "12px 20px",
  borderRadius: "10px",
  border: "none",
  background: "#111",
  color: "white",
  fontWeight: 800,
  cursor: "pointer",
};

const secondaryBtn = {
  padding: "12px 20px",
  borderRadius: "10px",
  border: "1px solid #ddd",
  background: "#f4f6f8",
  fontWeight: 700,
  cursor: "pointer",
};

const backBtn = {
  padding: "10px 16px",
  borderRadius: "10px",
  border: "1px solid #ddd",
  background: "#f4f6f8",
  cursor: "pointer",
  fontWeight: 700,
};

export default AdminEditJob;
