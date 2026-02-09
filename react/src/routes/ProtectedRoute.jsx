import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, allowedRoles }) => {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  // ✅ Not logged in
  if (!token || !user) {
    return <Navigate to="/" replace />; // Redirect to login if not authenticated // Redirect to login if not authenticated
  }

  // ✅ Normalize role: "ROLE_ADMIN" -> "ADMIN"
  const rawRole = user.role || "";
  const normalizedRole = rawRole.startsWith("ROLE_") ? rawRole.replace("ROLE_", "") : rawRole;

  // ✅ Role restriction
  if (allowedRoles && !allowedRoles.includes(normalizedRole)) {
    return normalizedRole === "ADMIN" ? (
      <Navigate to="/admin" replace />
    ) : (
      <Navigate to="/dashboard" replace />
    );
  }

  return children;
};

export default ProtectedRoute;
