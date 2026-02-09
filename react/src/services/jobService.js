import api from "./api";

// ============================
// PUBLIC: Accessible by all users
// ============================

// Get all jobs
export const getJobs = async () => {
  const res = await api.get("/api/jobs");
  return res.data;
};

// ============================
// ADMIN: Restricted actions
// ============================

// Create a new job
export const createJobAdmin = async (jobData) => {
  const res = await api.post("/api/jobs", jobData);
  return res.data;
};

// Update an existing job by ID
export const updateJobAdmin = async (jobId, jobData) => {
  const res = await api.put(`/api/jobs/${jobId}`, jobData);
  return res.data;
};

// Delete a job by ID
export const deleteJobAdmin = async (jobId) => {
  const res = await api.delete(`/api/jobs/${jobId}`);
  return res.data;
};
