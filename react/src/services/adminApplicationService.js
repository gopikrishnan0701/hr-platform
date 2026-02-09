import api from "./api";

/**
 * ADMIN: Get applications with pagination, filters, and search
 * Backend returns applications already sorted (e.g., by AI ranking score)
 */
export const getAdminApplications = async ({
  page = 0,
  size = 10,
  status = "",
  search = "",
}) => {
  const res = await api.get("/api/admin/applications", {
    params: { page, size, status, search },
  });
  return res.data;
};

/**
 * ADMIN: Update application status (SHORTLISTED / REJECTED / etc.)
 * Business rules are enforced by backend
 */
export const updateApplicationStatusAdmin = async (applicationId, status) => {
  const res = await api.put(
    `/api/admin/applications/${applicationId}/status`,
    null,
    {
      params: { status },
    }
  );
  return res.data;
};
