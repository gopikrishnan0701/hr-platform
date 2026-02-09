import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import Navbar from "../components/Navbar";
import {
  deleteAdminJob,
  getAdminJobs,
  updateAdminJobStatus, // ✅ FIXED NAME
} from "../services/adminJobService";

const AdminJobs = () => {
  const navigate = useNavigate();

  const [pageData, setPageData] = useState(null);
  const [loading, setLoading] = useState(true);

  const [statusFilter, setStatusFilter] = useState("ALL");
  const [search, setSearch] = useState("");

  const [page, setPage] = useState(0);
  const size = 10;

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);

  const loadJobs = async () => {
    try {
      setLoading(true);
      const data = await getAdminJobs(statusFilter, page, size);
      setPageData(data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load jobs ❌");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadJobs();
  }, [statusFilter, page]);

  const jobs = pageData?.content || [];
  const totalPages = pageData?.totalPages || 0;

  const filteredJobs = useMemo(() => {
    if (!search.trim()) return jobs;
    const q = search.toLowerCase();
    return jobs.filter((j) =>
      [j.title, j.company, j.location, j.status]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [search, jobs]);

  const badge = (status) => {
    const s = (status || "").toUpperCase();
    const isOpen = s === "OPEN";

    return (
      <span
        style={{
          padding: "6px 12px",
          borderRadius: "999px",
          fontSize: "13px",
          fontWeight: 900,
          background: isOpen ? "#dcfce7" : "#fee2e2",
          color: isOpen ? "#15803d" : "#b91c1c",
          minWidth: "95px",
          display: "inline-block",
          textAlign: "center",
        }}
      >
        {s || "N/A"}
      </span>
    );
  };

  const openDeleteModal = (job) => {
    setSelectedJob(job);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!selectedJob?.id) return;
    try {
      await deleteAdminJob(selectedJob.id);
      toast.success("Job deleted ✅");
      setShowDeleteModal(false);
      setSelectedJob(null);
      loadJobs();
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete job ❌");
    }
  };

  // ✅ STATUS TOGGLE FIXED
  const handleToggleStatus = async (job) => {
    try {
      const current = (job.status || "OPEN").toUpperCase();
      const newStatus = current === "OPEN" ? "CLOSED" : "OPEN";

      await updateAdminJobStatus(job.id, newStatus); // ✅ FIXED CALL

      toast.success(
        newStatus === "OPEN" ? "Job Re-Opened ✅" : "Job Closed ✅"
      );

      loadJobs();
    } catch (err) {
      console.error(err);
      toast.error("Failed to update job status ❌");
    }
  };

  return (
    <>
      <Navbar />

      <div style={{ padding: "30px" }}>
        <div style={headerRow}>
          <div>
            <h1 style={title}>Admin Jobs</h1>
            <p style={{ margin: 0, color: "#666" }}>
              Manage job postings (search, filter, edit, close/reopen)
            </p>
          </div>

          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <button onClick={() => navigate("/admin")} style={btn("#f4f6f8", "#111", true)}>
              ← Dashboard
            </button>

            <button onClick={() => navigate("/admin/jobs/create")} style={btn("#111", "white")}>
              + Create Job
            </button>
          </div>
        </div>

        <div style={controlRow}>
          <input
            type="text"
            placeholder="Search by title / company / location / status..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={input}
          />

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(0);
            }}
            style={select}
          >
            <option value="ALL">ALL</option>
            <option value="OPEN">OPEN</option>
            <option value="CLOSED">CLOSED</option>
          </select>
        </div>

        <div style={card}>
          {loading ? (
            <div style={{ padding: "12px" }}>Loading jobs...</div>
          ) : filteredJobs.length === 0 ? (
            <div style={{ padding: "12px" }}>No jobs found.</div>
          ) : (
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "#f4f6f8", textAlign: "left" }}>
                  <th style={th}>Title</th>
                  <th style={th}>Company</th>
                  <th style={th}>Location</th>
                  <th style={th}>Status</th>
                  <th style={th}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredJobs.map((job) => {
                  const currentStatus = (job.status || "OPEN").toUpperCase();

                  return (
                    <tr
                      key={job.id}
                      onClick={() => navigate(`/admin/jobs/${job.id}`)}
                      style={{
                        borderBottom: "1px solid #eee",
                        cursor: "pointer",
                        opacity: currentStatus === "CLOSED" ? 0.75 : 1,
                      }}
                    >
                      <td style={{ ...td, fontWeight: 900 }}>{job.title || "N/A"}</td>
                      <td style={td}>{job.company || "N/A"}</td>
                      <td style={td}>{job.location || "N/A"}</td>
                      <td style={td}>{badge(job.status)}</td>

                      <td style={td}>
                        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              navigate(`/admin/jobs/${job.id}/edit`);
                            }}
                            style={miniBtn("#1d4ed8")}
                          >
                            Edit
                          </button>

                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleToggleStatus(job);
                            }}
                            style={miniBtn(currentStatus === "OPEN" ? "#b45309" : "#15803d")}
                          >
                            {currentStatus === "OPEN" ? "Close" : "Re-Open"}
                          </button>

                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              openDeleteModal(job);
                            }}
                            style={miniBtn("#b91c1c")}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>

        {!loading && totalPages > 1 && (
          <div style={pager}>
            <button disabled={page === 0} onClick={() => setPage((p) => Math.max(0, p - 1))} style={pageBtn(page === 0)}>
              ◀ Prev
            </button>
            <span style={{ fontWeight: 900 }}>Page {page + 1} / {totalPages}</span>
            <button disabled={page >= totalPages - 1} onClick={() => setPage((p) => p + 1)} style={pageBtn(page >= totalPages - 1)}>
              Next ▶
            </button>
          </div>
        )}
      </div>

      {showDeleteModal && (
        <div style={modalOverlay}>
          <div style={modalBox}>
            <h2 style={{ fontSize: "20px", fontWeight: 950, marginBottom: "8px" }}>Confirm Delete</h2>
            <p style={{ color: "#555", marginBottom: "18px" }}>
              Are you sure you want to delete this job?<br />
              <b>{selectedJob?.title}</b>
            </p>

            <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end" }}>
              <button onClick={() => setShowDeleteModal(false)} style={cancelBtn}>Cancel</button>
              <button onClick={confirmDelete} style={deleteBtn}>Confirm Delete</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

/* styles stay same */
const headerRow = { display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "12px", marginBottom: "18px" };
const title = { fontSize: "28px", fontWeight: 950, marginBottom: "6px" };
const controlRow = { display: "flex", gap: "12px", flexWrap: "wrap", marginBottom: "18px" };
const card = { background: "white", padding: "18px", borderRadius: "14px", boxShadow: "0 2px 10px rgba(0,0,0,0.08)", overflowX: "auto" };
const input = { flex: 1, minWidth: "260px", padding: "12px", borderRadius: "10px", border: "1px solid #ddd" };
const select = { padding: "12px", borderRadius: "10px", border: "1px solid #ddd", fontWeight: 900 };
const th = { padding: "12px", fontSize: "14px", fontWeight: 950 };
const td = { padding: "12px", fontSize: "14px" };
const btn = (bg, color, border = false) => ({ padding: "10px 14px", borderRadius: "10px", border: border ? "1px solid #ddd" : "none", background: bg, color, cursor: "pointer", fontWeight: 900 });
const miniBtn = (bg) => ({ padding: "8px 12px", borderRadius: "10px", border: "none", background: bg, color: "white", cursor: "pointer", fontWeight: 900 });
const pager = { display: "flex", gap: "12px", justifyContent: "center", alignItems: "center", marginTop: "18px" };
const pageBtn = (disabled) => ({ padding: "10px 14px", borderRadius: "10px", border: "1px solid #ddd", background: disabled ? "#f4f6f8" : "#111", color: disabled ? "#999" : "white", cursor: disabled ? "not-allowed" : "pointer", fontWeight: 900 });
const modalOverlay = { position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 999 };
const modalBox = { width: "420px", maxWidth: "90%", background: "white", borderRadius: "16px", padding: "20px", boxShadow: "0 10px 30px rgba(0,0,0,0.25)" };
const cancelBtn = { padding: "10px 14px", borderRadius: "10px", border: "1px solid #ddd", background: "#f4f6f8", fontWeight: 900 };
const deleteBtn = { padding: "10px 14px", borderRadius: "10px", border: "none", background: "#b91c1c", color: "white", fontWeight: 950 };

export default AdminJobs;
