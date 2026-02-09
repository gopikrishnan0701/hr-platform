import api from "./api";

/* ================= ADMIN DASHBOARD STATS ================= */
export const getAdminStats = async () => {
  const res = await api.get("/api/admin/stats");
  return res.data;
};

/* ================= APPLICATION MANAGEMENT ================= */

/**
 * Get paginated applications
 */
export const getAdminApplications = async (status = "ALL", page = 0, size = 10) => {
  const res = await api.get("/api/admin/applications", {
    params: { status, page, size },
  });
  return res.data;
};

/**
 * Get single application by ID
 */
export const getApplicationById = async (id) => {
  const res = await api.get(`/api/admin/applications/${id}`);
  return res.data;
};

/**
 * Update application status (APPLIED / SHORTLISTED / REJECTED)
 */
export const updateApplicationStatus = async (id, status) => {
  const res = await api.put(`/api/admin/applications/${id}/status`, { status });
  return res.data;
};

/* ================= JOB MANAGEMENT (USED IN EDIT PAGE) ================= */

/**
 * Get job by ID (used in AdminEditJob.jsx)
 */
export const getAdminJobById = async (id) => {
  const res = await api.get(`/api/admin/jobs/${id}`);
  return res.data;
};

/**
 * Alias for edit job page
 */
export const getJobById = getAdminJobById;

/**
 * Update job (used in AdminEditJob.jsx)
 */
export const updateJob = async (id, payload) => {
  const res = await api.put(`/api/admin/jobs/${id}`, payload);
  return res.data;
};
