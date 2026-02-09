import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../services/api";
import toast from "react-hot-toast";

const CreateJob = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    company: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const jobObject = {
      title: formData.title.trim(),
      description: formData.description.trim(),
      company: formData.company.trim(),
      location: formData.location.trim(),
    };

    if (!jobObject.title || !jobObject.company || !jobObject.location || !jobObject.description) {
      toast.error("All fields are required ❌");
      return;
    }

    try {
      setLoading(true);

      await api.post("/api/admin/jobs", jobObject);

      toast.success("Job created successfully ✅");
      navigate("/admin/jobs");
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to create job ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div style={page}>
        {/* Header */}
        <div style={header}>
          <div>
            <h1 style={title}>Create New Job</h1>
            <p style={subtitle}>Add a new job opening for candidates</p>
          </div>

          <button onClick={() => navigate("/admin/jobs")} style={backBtn}>
            ← Back to Jobs
          </button>
        </div>

        {/* Form Card */}
        <form onSubmit={handleSubmit} style={card}>
          <div style={grid}>
            <Input
              label="Job Title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. Frontend Developer"
            />

            <Input
              label="Company"
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder="e.g. Google"
            />

            <Input
              label="Location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="e.g. Bangalore"
            />
          </div>

          <div style={{ marginTop: "16px" }}>
            <label style={label}>Job Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe job responsibilities, requirements, skills..."
              style={{ ...input, height: "140px" }}
            />
          </div>

          <div style={buttonRow}>
            <button type="submit" disabled={loading} style={primaryBtn}>
              {loading ? "Creating..." : "Create Job"}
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

/* ---------- Reusable Input ---------- */
const Input = ({ label: lbl, name, value, onChange, placeholder }) => (
  <div>
    <label style={label}>{lbl}</label>
    <input
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      style={input}
    />
  </div>
);

/* ---------- Styles ---------- */

const page = {
  padding: "30px",
  maxWidth: "900px",
  margin: "0 auto",
};

const header = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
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
  boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "16px",
};

const label = {
  fontSize: "13px",
  color: "#555",
  fontWeight: 700,
  marginBottom: "6px",
  display: "block",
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
  marginTop: "20px",
};

const primaryBtn = {
  padding: "12px 18px",
  borderRadius: "10px",
  border: "none",
  background: "#111",
  color: "white",
  fontWeight: 800,
  cursor: "pointer",
};

const secondaryBtn = {
  padding: "12px 18px",
  borderRadius: "10px",
  border: "1px solid #ddd",
  background: "#f4f6f8",
  fontWeight: 800,
  cursor: "pointer",
};

const backBtn = {
  padding: "10px 14px",
  borderRadius: "10px",
  border: "1px solid #ddd",
  background: "#f4f6f8",
  cursor: "pointer",
  fontWeight: 800,
};

export default CreateJob;
