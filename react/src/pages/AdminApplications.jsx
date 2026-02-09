import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import toast from "react-hot-toast";
import jsPDF from "jspdf"; // ✅ Import jsPDF
import {
  getAdminApplications,
  updateApplicationStatus,
} from "../services/adminService";

const AdminApplications = () => {
  const navigate = useNavigate();

  const [pageData, setPageData] = useState(null);
  const [loading, setLoading] = useState(true);

  const [statusFilter, setStatusFilter] = useState("ALL");
  const [search, setSearch] = useState("");

  const [page, setPage] = useState(0);
  const size = 10;

  const [showRejectModal, setShowRejectModal] = useState(false);
  const [selectedReject, setSelectedReject] = useState(null);

  const [selectedApp, setSelectedApp] = useState(null);

  const [questions, setQuestions] = useState(null);
  const [loadingQuestions, setLoadingQuestions] = useState(false);

  const loadApps = async () => {
    try {
      if (!pageData) setLoading(true);
      const data = await getAdminApplications(statusFilter, page, size);
      setPageData(data);
    } catch (err) {
      console.error("Failed to load applications:", err);
      toast.error("Failed to load applications ❌");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadApps();
  }, [statusFilter, page]);

  // Sort applications by matchScore (highest first)
  const applications = (pageData?.content || []).slice().sort((a, b) => {
    const scoreA = a.matchScore ?? -1;
    const scoreB = b.matchScore ?? -1;
    return scoreB - scoreA;
  });

  const totalPages = pageData?.totalPages || 0;

  const filteredApps = useMemo(() => {
    if (!search.trim()) return applications;
    const q = search.toLowerCase();

    return applications.filter((a) => {
      const email = (a.candidateEmail || "").toLowerCase();
      const job = (a.jobTitle || "").toLowerCase();
      const status = (a.status || "").toLowerCase();
      return email.includes(q) || job.includes(q) || status.includes(q);
    });
  }, [search, applications]);

  const badge = (status) => {
    const s = (status || "").toUpperCase();
    let bg = "#e5e7eb";
    let color = "#111";

    if (s === "APPLIED") {
      bg = "#dbeafe";
      color = "#1d4ed8";
    } else if (s === "SHORTLISTED") {
      bg = "#dcfce7";
      color = "#15803d";
    } else if (s === "REJECTED") {
      bg = "#fee2e2";
      color = "#b91c1c";
    }

    return (
      <span
        style={{
          padding: "6px 12px",
          borderRadius: "999px",
          fontSize: "13px",
          fontWeight: 800,
          background: bg,
          color,
          display: "inline-block",
          minWidth: "110px",
          textAlign: "center",
        }}
      >
        {s}
      </span>
    );
  };

  // AI Strength Badge based on matchScore
  const getStrengthBadge = (score) => {
    if (score >= 85) return { text: "🌟 Excellent", color: "#16a34a" };
    if (score >= 70) return { text: "👍 Good", color: "#2563eb" };
    if (score >= 50) return { text: "⚠ Review", color: "#d97706" };
    return { text: "❌ Weak", color: "#dc2626" };
  };

  const updateStatus = async (id, newStatus) => {
    try {
      await updateApplicationStatus(id, newStatus);
      await loadApps();
      toast.success("Status updated ✅");
    } catch (err) {
      console.error("Status update failed:", err);
      toast.error("Failed to update status ❌");
    }
  };
  const cardGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(380px, 1fr))",
  gap: "18px",
};

const cardStyle = {
  background: "white",
  borderRadius: "16px",
  padding: "18px",
  boxShadow: "0 8px 20px rgba(0,0,0,0.06)",
  cursor: "pointer",
  transition: "transform 0.15s ease",
};

const cardHeader = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
};

const scoreBarBg = {
  height: "10px",
  background: "#e5e7eb",
  borderRadius: "6px",
  overflow: "hidden",
  marginTop: 6,
};

const scoreBarFill = {
  height: "100%",
  borderRadius: "6px",
};

const skillTitleGood = { fontWeight: 700, color: "#16a34a", marginBottom: 6 };
const skillTitleBad = { fontWeight: 700, color: "#dc2626", marginBottom: 6 };

const skillTagGood = {
  background: "#dcfce7",
  color: "#166534",
  padding: "4px 8px",
  borderRadius: "999px",
  fontSize: "12px",
  marginRight: 6,
};

const skillTagBad = {
  background: "#fee2e2",
  color: "#991b1b",
  padding: "4px 8px",
  borderRadius: "999px",
  fontSize: "12px",
  marginRight: 6,
};

const actionSelect = {
  padding: "8px 12px",
  borderRadius: "8px",
  border: "1px solid #ddd",
  fontWeight: 600,
};

const aiRecommendBtn = {
  padding: "8px 12px",
  borderRadius: "8px",
  border: "none",
  background: "#16a34a",
  color: "white",
  fontWeight: 700,
  cursor: "pointer",
};


  const handleStatusChange = (app, newStatus) => {
    if (newStatus === "REJECTED") {
      setSelectedReject({ id: app.id, email: app.candidateEmail });
      setShowRejectModal(true);
      return;
    }
    updateStatus(app.id, newStatus);
  };

  const confirmReject = async () => {
    if (!selectedReject) return;
    await updateStatus(selectedReject.id, "REJECTED");
    setShowRejectModal(false);
    setSelectedReject(null);
  };

  const generateInterviewQuestions = async () => {
    try {
      setLoadingQuestions(true);
      const res = await fetch(
        "http://localhost:8080/api/admin/ai/interview-questions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({
            resumeText: selectedApp.resumeText,
            jobDescription: selectedApp.jobDescription,
          }),
        }
      );
      const data = await res.json();
      setQuestions(data.questions);
      toast.success("Questions generated successfully ✅");
    } catch (e) {
      console.error("Failed to generate questions:", e);
      toast.error("Failed to generate questions ❌");
    } finally {
      setLoadingQuestions(false);
    }
  };

  // ✅ NEW: Download PDF Report Function
  const downloadPdfReport = () => {
    if (!selectedApp) return;

    const doc = new jsPDF();
    
    // -- Helper for Y-position tracking --
    let yPos = 20;
    const lineHeight = 7;
    const leftMargin = 20;

    // -- TITLE --
    doc.setFontSize(18);
    doc.setFont("helvetica", "bold");
    doc.text("AI Candidate Evaluation Report", 105, yPos, { align: "center" });
    yPos += 20;

    // -- SECTION 1: CANDIDATE INFO --
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text("Candidate Information", leftMargin, yPos);
    yPos += lineHeight;

    doc.setFont("helvetica", "normal");
    doc.text(`Email: ${selectedApp.candidateEmail || "N/A"}`, leftMargin, yPos);
    yPos += lineHeight;
    doc.text(`Job Title: ${selectedApp.jobTitle || "N/A"}`, leftMargin, yPos);
    yPos += 15;

    // -- SECTION 2: AI EVALUATION --
    const score = selectedApp.matchScore || 0;
    let strengthLabel = "Weak";
    if (score >= 85) strengthLabel = "Excellent";
    else if (score >= 70) strengthLabel = "Good";
    else if (score >= 50) strengthLabel = "Review";

    doc.setFont("helvetica", "bold");
    doc.text("AI Evaluation", leftMargin, yPos);
    yPos += lineHeight;

    doc.setFont("helvetica", "normal");
    doc.text(`Match Score: ${score}%`, leftMargin, yPos);
    yPos += lineHeight;
    doc.text(`Strength: ${strengthLabel}`, leftMargin, yPos);
    yPos += 15;

    // -- SECTION 3: AI SUMMARY --
    doc.setFont("helvetica", "bold");
    doc.text("AI Summary", leftMargin, yPos);
    yPos += lineHeight;

    doc.setFont("helvetica", "normal");
    const summaryText = selectedApp.aiSummary || "No detailed summary provided.";
    // Split text to fit within 170 units wide (A4 width is 210)
    const wrappedSummary = doc.splitTextToSize(summaryText, 170);
    doc.text(wrappedSummary, leftMargin, yPos);
    
    // Adjust Y based on how many lines the summary took
    yPos += (wrappedSummary.length * lineHeight) + 10;

    // -- SECTION 4: MATCHED SKILLS --
    // Check page break
    if (yPos > 260) { doc.addPage(); yPos = 20; }

    doc.setFont("helvetica", "bold");
    doc.text("Matched Skills", leftMargin, yPos);
    yPos += lineHeight;

    doc.setFont("helvetica", "normal");
    const matched = selectedApp.matchedSkills || [];
    if (matched.length > 0) {
      matched.forEach((skill) => {
        if (yPos > 280) { doc.addPage(); yPos = 20; }
        doc.text(`• ${skill}`, leftMargin + 5, yPos);
        yPos += 6;
      });
    } else {
      doc.text("No specific matched skills found.", leftMargin + 5, yPos);
      yPos += lineHeight;
    }
    yPos += 10;

    // -- SECTION 5: MISSING SKILLS --
    if (yPos > 260) { doc.addPage(); yPos = 20; }
    
    doc.setFont("helvetica", "bold");
    doc.text("Missing Skills", leftMargin, yPos);
    yPos += lineHeight;

    doc.setFont("helvetica", "normal");
    const missing = selectedApp.missingSkills || [];
    if (missing.length > 0) {
      missing.forEach((skill) => {
        if (yPos > 280) { doc.addPage(); yPos = 20; }
        doc.text(`• ${skill}`, leftMargin + 5, yPos);
        yPos += 6;
      });
    } else {
      doc.text("No missing skills detected.", leftMargin + 5, yPos);
    }

    // Save the PDF
    const safeName = (selectedApp.candidateEmail || "candidate").replace(/[^a-z0-9]/gi, '_');
    doc.save(`AI_Report_${safeName}.pdf`);
  };

  return (
    <>
      <Navbar />

      <div style={{ padding: "30px", backgroundColor: "#f9fafb", minHeight: "100vh" }}>
        <h1 style={{ fontSize: "28px", fontWeight: 900, marginBottom: "20px" }}>
          Admin Applications Dashboard
        </h1>

        {/* Search and Filter Controls */}
        <div style={{ display: "flex", gap: "12px", marginBottom: "18px" }}>
          <input
            type="text"
            placeholder="🔍 Search by email, job title, or status..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              flex: 1,
              padding: "12px 16px",
              borderRadius: "10px",
              border: "1px solid #ddd",
              fontSize: "14px",
            }}
          />

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(0);
            }}
            style={{
              padding: "12px 16px",
              borderRadius: "10px",
              border: "1px solid #ddd",
              fontWeight: 700,
              fontSize: "14px",
              cursor: "pointer",
            }}
          >
            <option value="ALL">All Status</option>
            <option value="APPLIED">Applied</option>
            <option value="SHORTLISTED">Shortlisted</option>
            <option value="REJECTED">Rejected</option>
          </select>
        </div>

        {/* Applications Table */}
        <div
          style={{
            background: "white",
            padding: "18px",
            borderRadius: "14px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
          }}
        >
          {loading ? (
            <div style={{ textAlign: "center", padding: "40px", fontSize: "16px" }}>
              Loading applications...
            </div>
          ) : filteredApps.length === 0 ? (
            <div style={{ textAlign: "center", padding: "40px", fontSize: "16px", color: "#666" }}>
              No applications found
            </div>
          ) : (
            <>
              <div style={cardGrid}>
  {filteredApps.map((app, index) => {
    const strength = getStrengthBadge(app.matchScore || 0);

    return (
      <div key={app.id} style={cardStyle} onClick={() => { setSelectedApp(app); setQuestions(null); }}>
        
        {/* HEADER */}
        <div style={cardHeader}>
          <div>
            <h3 style={{ margin: 0 }}>{app.candidateEmail}</h3>
            <p style={{ margin: "4px 0 0 0", color: "#6b7280" }}>{app.jobTitle}</p>
          </div>
          {badge(app.status)}
        </div>

        {/* AI SCORE */}
        <div style={{ margin: "14px 0" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700 }}>
            <span>AI Match Score</span>
            <span style={{ color: strength.color }}>{app.matchScore ?? 0}%</span>
          </div>
          <div style={scoreBarBg}>
            <div
              style={{
                ...scoreBarFill,
                width: `${app.matchScore ?? 0}%`,
                background: strength.color,
              }}
            />
          </div>
          <div style={{ marginTop: 6, fontSize: 13, fontWeight: 700, color: strength.color }}>
            {strength.text}
          </div>
        </div>

        {/* SKILLS PREVIEW */}
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          <div style={{ flex: 1 }}>
            <p style={skillTitleGood}>Matched Skills</p>
            {(app.matchedSkills || []).slice(0, 3).map((s, i) => (
              <span key={i} style={skillTagGood}>{s}</span>
            ))}
          </div>

          <div style={{ flex: 1 }}>
            <p style={skillTitleBad}>Missing Skills</p>
            {(app.missingSkills || []).slice(0, 3).map((s, i) => (
              <span key={i} style={skillTagBad}>{s}</span>
            ))}
          </div>
        </div>

        {/* ACTIONS */}
        <div style={{ marginTop: 16, display: "flex", gap: 10 }}>
          <select
            value={app.status}
            onClick={(e) => e.stopPropagation()}
            onChange={(e) => handleStatusChange(app, e.target.value)}
            style={actionSelect}
          >
            <option value="APPLIED">Applied</option>
            <option value="SHORTLISTED">Shortlist</option>
            <option value="REJECTED">Reject</option>
          </select>

          {app.matchScore >= 80 && app.status === "APPLIED" && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                updateStatus(app.id, "SHORTLISTED");
              }}
              style={aiRecommendBtn}
            >
              ⭐ AI Recommend
            </button>
          )}
        </div>
      </div>
    );
  })}
</div>


              {/* Pagination Controls */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginTop: "20px",
                  padding: "10px 0",
                }}
              >
                <div style={{ fontSize: "14px", color: "#666" }}>
                  Page {page + 1} of {totalPages || 1}
                </div>
                <div style={{ display: "flex", gap: "8px" }}>
                  <button
                    onClick={() => setPage((p) => Math.max(0, p - 1))}
                    disabled={page === 0}
                    style={{
                      padding: "8px 16px",
                      borderRadius: "6px",
                      border: "1px solid #ddd",
                      background: page === 0 ? "#f5f5f5" : "white",
                      cursor: page === 0 ? "not-allowed" : "pointer",
                      fontWeight: 600,
                    }}
                  >
                    Previous
                  </button>
                  <button
                    onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                    disabled={page >= totalPages - 1}
                    style={{
                      padding: "8px 16px",
                      borderRadius: "6px",
                      border: "1px solid #ddd",
                      background: page >= totalPages - 1 ? "#f5f5f5" : "white",
                      cursor: page >= totalPages - 1 ? "not-allowed" : "pointer",
                      fontWeight: 600,
                    }}
                  >
                    Next
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* AI Skill Analysis Modal */}
      {selectedApp && (
        <div
          style={modalOverlay}
          onClick={() => {
            setSelectedApp(null);
            setQuestions(null);
          }}
        >
          <div style={modalBox} onClick={(e) => e.stopPropagation()}>
            <h2 style={{ fontSize: "22px", fontWeight: 900, marginBottom: "16px" }}>
              🧠 AI Skill Analysis
            </h2>

            {/* Candidate Info */}
            <div style={{ marginBottom: "20px", padding: "12px", background: "#f9fafb", borderRadius: "8px" }}>
              <div style={{ fontSize: "14px", marginBottom: "4px" }}>
                <strong>Candidate:</strong> {selectedApp.candidateEmail}
              </div>
              <div style={{ fontSize: "14px" }}>
                <strong>Job:</strong> {selectedApp.jobTitle}
              </div>
            </div>

            {/* AI Match Meter */}
            {selectedApp.matchScore !== null && selectedApp.matchScore !== undefined && (
              <div style={{ margin: "10px 0 20px 0" }}>
                <div
                  style={{
                    fontWeight: 700,
                    marginBottom: "8px",
                    fontSize: "16px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span>Overall AI Match Score</span>
                  <span
                    style={{
                      fontSize: "20px",
                      color: getStrengthBadge(selectedApp.matchScore).color,
                    }}
                  >
                    {selectedApp.matchScore}%
                  </span>
                </div>

                <div
                  style={{
                    width: "100%",
                    height: "12px",
                    background: "#e5e7eb",
                    borderRadius: "6px",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${selectedApp.matchScore}%`,
                      height: "100%",
                      background:
                        selectedApp.matchScore >= 75
                          ? "#16a34a"
                          : selectedApp.matchScore >= 50
                          ? "#d97706"
                          : "#dc2626",
                      transition: "width 0.3s ease",
                    }}
                  />
                </div>

                <div
                  style={{
                    marginTop: "8px",
                    fontSize: "14px",
                    fontWeight: 600,
                    color: getStrengthBadge(selectedApp.matchScore).color,
                  }}
                >
                  {getStrengthBadge(selectedApp.matchScore).text}
                </div>
              </div>
            )}

            {/* Matched Skills */}
            <div style={{ marginBottom: "20px" }}>
              <h3 style={{ color: "#16a34a", fontSize: "16px", fontWeight: 800, marginBottom: "8px" }}>
                ✅ Matched Skills
              </h3>
              {selectedApp.matchedSkills && selectedApp.matchedSkills.length > 0 ? (
                <ul style={{ margin: 0, paddingLeft: "20px" }}>
                  {selectedApp.matchedSkills.map((s, i) => (
                    <li key={i} style={{ marginBottom: "4px", fontSize: "14px" }}>
                      {s}
                    </li>
                  ))}
                </ul>
              ) : (
                <p style={{ color: "#999", fontSize: "14px", margin: 0 }}>No matched skills found</p>
              )}
            </div>

            {/* Missing Skills */}
            <div style={{ marginBottom: "20px" }}>
              <h3 style={{ color: "#dc2626", fontSize: "16px", fontWeight: 800, marginBottom: "8px" }}>
                ❌ Missing Skills
              </h3>
              {selectedApp.missingSkills && selectedApp.missingSkills.length > 0 ? (
                <ul style={{ margin: 0, paddingLeft: "20px" }}>
                  {selectedApp.missingSkills.map((s, i) => (
                    <li key={i} style={{ marginBottom: "4px", fontSize: "14px" }}>
                      {s}
                    </li>
                  ))}
                </ul>
              ) : (
                <p style={{ color: "#999", fontSize: "14px", margin: 0 }}>No missing skills</p>
              )}
            </div>

            {/* ✅ NEW: Download PDF Button */}
            <button
              onClick={downloadPdfReport}
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "8px",
                border: "2px solid #2563eb",
                background: "white",
                color: "#2563eb",
                fontSize: "14px",
                fontWeight: 700,
                cursor: "pointer",
                marginBottom: "12px", // Space before the next button
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "8px"
              }}
            >
              📄 Download AI Report
            </button>

            {/* Generate Interview Questions Button */}
            <button
              onClick={generateInterviewQuestions}
              disabled={loadingQuestions}
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "8px",
                border: "none",
                background: loadingQuestions ? "#94a3b8" : "#2563eb",
                color: "white",
                fontSize: "14px",
                fontWeight: 700,
                cursor: loadingQuestions ? "not-allowed" : "pointer",
                marginBottom: "16px",
              }}
            >
              {loadingQuestions ? "Generating Questions..." : "🎯 Generate Interview Questions"}
            </button>

            {/* Interview Questions Display */}
            {questions && questions.length > 0 && (
              <div
                style={{
                  marginTop: "16px",
                  padding: "16px",
                  background: "#f0f9ff",
                  borderRadius: "8px",
                  border: "1px solid #bfdbfe",
                }}
              >
                <h3 style={{ fontSize: "16px", fontWeight: 800, marginBottom: "12px", color: "#1e40af" }}>
                  💡 AI-Generated Interview Questions
                </h3>
                <ol style={{ margin: 0, paddingLeft: "20px" }}>
                  {questions.map((q, i) => (
                    <li key={i} style={{ marginBottom: "8px", fontSize: "14px", lineHeight: "1.5" }}>
                      {q}
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {/* Close Button */}
            <button
              onClick={() => {
                setSelectedApp(null);
                setQuestions(null);
              }}
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "8px",
                border: "1px solid #ddd",
                background: "white",
                color: "#333",
                fontSize: "14px",
                fontWeight: 700,
                cursor: "pointer",
                marginTop: "12px",
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Reject Confirmation Modal */}
      {showRejectModal && (
        <div style={modalOverlay}>
          <div style={{ ...modalBox, width: "380px" }}>
            <h2 style={{ fontSize: "20px", fontWeight: 900, marginBottom: "12px" }}>
              ⚠️ Confirm Rejection
            </h2>
            <p style={{ fontSize: "14px", marginBottom: "20px" }}>
              Are you sure you want to reject <strong>{selectedReject?.email}</strong>?
            </p>
            <div style={{ display: "flex", gap: "10px" }}>
              <button
                onClick={() => {
                  setShowRejectModal(false);
                  setSelectedReject(null);
                }}
                style={{
                  flex: 1,
                  padding: "10px",
                  borderRadius: "8px",
                  border: "1px solid #ddd",
                  background: "white",
                  fontSize: "14px",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
              <button
                onClick={confirmReject}
                style={{
                  flex: 1,
                  padding: "10px",
                  borderRadius: "8px",
                  border: "none",
                  background: "#dc2626",
                  color: "white",
                  fontSize: "14px",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                Confirm Reject
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

const thStyle = {
  padding: "12px 16px",
  fontWeight: 900,
  fontSize: "13px",
  textTransform: "uppercase",
  color: "#475569",
};

const tdStyle = {
  padding: "12px 16px",
  fontSize: "14px",
};

const modalOverlay = {
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 999,
};

const modalBox = {
  width: "520px",
  maxWidth: "90vw",
  maxHeight: "90vh",
  overflowY: "auto",
  background: "white",
  borderRadius: "16px",
  padding: "24px",
  boxShadow: "0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)",
};

function formatDate(dateVal) {
  if (!dateVal) return "N/A";
  const d = new Date(dateVal);
  return isNaN(d.getTime())
    ? "N/A"
    : d.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
}

export default AdminApplications;