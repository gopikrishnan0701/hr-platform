import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

/* -------------------- PUBLIC -------------------- */
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminLogin from "./pages/AdminLogin";

/* -------------------- CANDIDATE -------------------- */
import CandidateDashboard from "./pages/CandidateDashboard";
import Jobs from "./pages/Jobs";
import MyApplications from "./pages/MyApplications";

/* -------------------- ADMIN -------------------- */
import AdminDashboard from "./pages/AdminDashboard";
import CreateJob from "./pages/CreateJob";
import AdminApplications from "./pages/AdminApplications";
import AdminApplicationDetails from "./pages/AdminApplicationDetails"; // keep only if file exists
import AdminJobs from "./pages/AdminJobs";
import AdminEditJob from "./pages/AdminEditJob";
import AdminJobDetails from "./pages/AdminJobDetails";

/* -------------------- SHARED -------------------- */
import CandidateFeedback from "./pages/CandidateFeedback";
import ProtectedRoute from "./routes/ProtectedRoute";

function App() {
  return (
    <Router>
      <Routes>

        {/* ========= PUBLIC ========= */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* ========= CANDIDATE ========= */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute allowedRoles={["USER"]}>
              <CandidateDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/jobs"
          element={
            <ProtectedRoute allowedRoles={["USER"]}>
              <Jobs />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-applications"
          element={
            <ProtectedRoute allowedRoles={["USER"]}>
              <MyApplications />
            </ProtectedRoute>
          }
        />

        {/* ========= ADMIN ========= */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/applications"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <AdminApplications />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/applications/:id"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <AdminApplicationDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/jobs"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <AdminJobs />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/jobs/create"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <CreateJob />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/jobs/:id"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <AdminJobDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/jobs/:id/edit"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <AdminEditJob />
            </ProtectedRoute>
          }
        />

        {/* ========= FEEDBACK ========= */}
        <Route
          path="/candidate/feedback"
          element={
            <ProtectedRoute allowedRoles={["USER", "ADMIN"]}>
              <CandidateFeedback />
            </ProtectedRoute>
          }
        />

        {/* ========= FALLBACK ========= */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </Router>
  );
}

export default App;
