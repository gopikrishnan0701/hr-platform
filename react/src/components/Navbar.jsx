import React from "react";
import { Link } from "react-router-dom";
import { logout } from "../services/authService";

const Navbar = () => {
  const userString = localStorage.getItem("user");
  const user = userString ? JSON.parse(userString) : null;

  const rawRole = user?.role || "";
  const role = rawRole.startsWith("ROLE_")
    ? rawRole.replace("ROLE_", "")
    : rawRole;

  const isAdmin = role === "ADMIN";

  const handleLogout = () => {
    logout(); // authService handles redirect
  };

  return (
    <>
      <style>{`
        .navbar {
          background-color: #1f2937;
          color: white;
          padding: 0 2rem;
          height: 64px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
          font-family: system-ui, -apple-system, sans-serif;
        }

        .navbar-brand {
          font-size: 1.25rem;
          font-weight: 700;
          color: white;
          text-decoration: none;
          letter-spacing: 0.5px;
        }

        .navbar-menu {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .nav-link {
          color: #d1d5db;
          text-decoration: none;
          font-size: 0.95rem;
          font-weight: 500;
          transition: color 0.2s ease;
        }

        .nav-link:hover {
          color: #ffffff;
        }

        .btn-logout {
          background: transparent;
          border: 1px solid rgba(255, 255, 255, 0.5);
          color: white;
          padding: 0.4rem 1.2rem;
          border-radius: 9999px;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .btn-logout:hover {
          background-color: rgba(255, 255, 255, 0.1);
          border-color: #ffffff;
        }
      `}</style>

      <nav className="navbar">
        <Link to={isAdmin ? "/admin" : "/dashboard"} className="navbar-brand">
          HR Platform
        </Link>

        <div className="navbar-menu">
          {isAdmin ? (
            <>
              <Link to="/admin" className="nav-link">Dashboard</Link>
              <Link to="/admin/applications" className="nav-link">Applications</Link>
              <Link to="/admin/jobs" className="nav-link">Jobs</Link>
            </>
          ) : (
            <>
              <Link to="/dashboard" className="nav-link">Dashboard</Link>
              <Link to="/jobs" className="nav-link">Jobs</Link>
              <Link to="/applications" className="nav-link">Applications</Link>
            </>
          )}

          <button onClick={handleLogout} className="btn-logout">
            Logout
          </button>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
