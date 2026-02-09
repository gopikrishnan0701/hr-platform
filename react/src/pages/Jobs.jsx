import { useEffect, useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../services/api";
import { getJobs } from "../services/jobService";

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [appliedJobIds, setAppliedJobIds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const loadJobs = async () => {
      try {
        const jobsRes = await getJobs();
        const list = Array.isArray(jobsRes) ? jobsRes : jobsRes?.data;
        setJobs(list || []);
      } catch (e) {
        console.log("Jobs load failed", e);
      } finally {
        setLoading(false);
      }
    };
    loadJobs();
  }, []);

  useEffect(() => {
    api.get("/api/applications/applied-job-ids")
      .then(res => setAppliedJobIds(res.data || []))
      .catch(() => {});
  }, []);

  const filteredJobs = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return jobs;
    return jobs.filter((j) => (j.title || "").toLowerCase().includes(q));
  }, [jobs, search]);

  const handleApply = async (jobId) => {
    try {
      await api.post(`/api/applications/apply/${jobId}`);
      setAppliedJobIds((prev) => [...new Set([...prev, jobId])]);
    } catch (err) {
      if (err.response?.status === 409) {
        setAppliedJobIds((prev) => [...new Set([...prev, jobId])]);
      } else {
        alert("Apply failed");
      }
    }
  };

  return (
    <div style={styles.page}>
      <Navbar />

      <div style={styles.container}>
        <div style={styles.header}>
          <div>
            <h1 style={styles.title}>Find Your Next Job</h1>
            <p style={styles.subtitle}>Explore opportunities and apply instantly</p>
          </div>

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search job titles..."
            style={styles.search}
          />
        </div>

        {loading ? (
          <p style={styles.info}>Loading jobs...</p>
        ) : filteredJobs.length === 0 ? (
          <p style={styles.info}>No jobs found.</p>
        ) : (
          <div style={styles.grid}>
            {filteredJobs.map((job) => {
              const isApplied = appliedJobIds.includes(job.id);

              return (
                <div key={job.id} style={styles.card}>
                  <div style={styles.cardTop}>
                    <div>
                      <h3 style={styles.jobTitle}>{job.title}</h3>
                      <p style={styles.company}>
                        {job.company || "Company"} • {job.location || "Location"}
                      </p>
                    </div>

                    <span style={styles.badge}>{job.type || "Full-time"}</span>
                  </div>

                  {job.description && (
                    <p style={styles.desc}>
                      {job.description.length > 140
                        ? job.description.slice(0, 140) + "..."
                        : job.description}
                    </p>
                  )}

                  <button
                    disabled={isApplied}
                    onClick={() => handleApply(job.id)}
                    style={{
                      ...styles.applyBtn,
                      background: isApplied ? "#9ca3af" : "#4f46e5",
                      cursor: isApplied ? "not-allowed" : "pointer",
                    }}
                  >
                    {isApplied ? "Applied" : "Apply Now"}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Jobs;

const styles = {
  page: { background: "#f9fafb", minHeight: "100vh" },
  container: { maxWidth: 1100, margin: "0 auto", padding: "2rem 1rem" },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-end",
    flexWrap: "wrap",
    gap: 16,
    marginBottom: 32,
  },
  title: { fontSize: "1.9rem", fontWeight: 800, color: "#111827", marginBottom: 6 },
  subtitle: { color: "#6b7280" },
  search: {
    padding: "12px 16px",
    borderRadius: 12,
    border: "1px solid #e5e7eb",
    minWidth: 260,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
    gap: "1.5rem",
  },
  card: {
    background: "white",
    borderRadius: 16,
    padding: "1.5rem",
    border: "1px solid #e5e7eb",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  },
  cardTop: { display: "flex", justifyContent: "space-between", gap: 12 },
  jobTitle: { margin: 0, fontSize: "1.1rem", fontWeight: 700, color: "#111827" },
  company: { marginTop: 4, color: "#6b7280", fontSize: 14 },
  badge: {
    background: "#eef2ff",
    color: "#4338ca",
    padding: "6px 12px",
    borderRadius: 999,
    fontSize: 12,
    fontWeight: 600,
    height: "fit-content",
  },
  desc: { marginTop: 14, color: "#4b5563", fontSize: 14, lineHeight: 1.6 },
  applyBtn: {
    marginTop: 18,
    padding: "12px",
    borderRadius: 12,
    border: "none",
    color: "white",
    fontWeight: 700,
    fontSize: 14,
  },
  info: { color: "#6b7280" },
};
