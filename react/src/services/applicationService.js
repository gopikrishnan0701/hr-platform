import api from "./api";

// Apply for a specific job
// POST /api/applications/apply/{jobId}
export const applyForJob = async (jobId) => {
  const res = await api.post(`/api/applications/apply/${jobId}`);
  return res.data;
};

// Get the list of applications for the logged-in user
// GET /api/applications/my
export const getMyApplications = async () => {
  const res = await api.get("/api/applications/my");
  return res.data;
};

// Get a list of Job IDs the user has already applied to
// GET /api/applications/applied-job-ids
export const getAppliedJobIds = async () => {
  const res = await api.get("/api/applications/applied-job-ids");
  return res.data;
};
