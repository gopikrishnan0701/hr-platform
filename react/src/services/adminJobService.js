import api from "./api";

/**
 * ADMIN: Get paginated job list with status filter
 */
export const getAdminJobs = async (status = "ALL", page = 0, size = 10) => {
  const res = await api.get("/api/admin/jobs", {
    params: { status, page, size },
  });
  return res.data; // Returns Page<Job>
};

/**
 * ADMIN: Get job details by ID
 */
export const getAdminJobById = async (jobId) => {
  const res = await api.get(`/api/admin/jobs/${jobId}`);
  return res.data;
};

/**
 * ADMIN: Create a new job
 */
export const createAdminJob = async (jobData) => {
  const res = await api.post("/api/admin/jobs", jobData);
  return res.data;
};

/**
 * ADMIN: Update an existing job
 */
export const updateAdminJob = async (jobId, jobData) => {
  const res = await api.put(`/api/admin/jobs/${jobId}`, jobData);
  return res.data;
};

/**
 * ADMIN: Delete a job
 */
export const deleteAdminJob = async (jobId) => {
  const res = await api.delete(`/api/admin/jobs/${jobId}`);
  return res.data;
};

/**
 * ADMIN: Update job status (OPEN / CLOSED / etc.)
 * Backend enforces validation rules
 */
export const updateAdminJobStatus = async (jobId, status) => {
  const res = await api.put(`/api/admin/jobs/${jobId}/status`, null, {
    params: { status },
  });
  return res.data;
};
