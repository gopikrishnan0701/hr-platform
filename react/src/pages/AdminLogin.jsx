import { useState } from "react";
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:8080/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) throw new Error("Invalid admin credentials");

      const data = await response.json();

      // ✅ allow only admin
      if (data.role !== "ADMIN") {
        throw new Error("Access denied: Not an Admin account");
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify({ email, role: data.role }));

      navigate("/admin");
    } catch (err) {
      setError(err.message || "Admin login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Admin Login</h2>

        {error && <div style={styles.error}>{error}</div>}

        <form onSubmit={handleAdminLogin}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={styles.input}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={styles.input}
            />
          </div>

          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? "Logging in..." : "Admin Login"}
          </button>

          <p style={{ marginTop: "1rem", textAlign: "center" }}>
            Back to Candidate Login?{" "}
            <span
              style={{ color: "#0d6efd", cursor: "pointer" }}
              onClick={() => navigate("/")}
            >
              Click here
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;

// reuse styles (same as login)
const styles = {
  page: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #111827, #374151)",
  },
  card: {
    width: "380px",
    background: "#fff",
    padding: "30px",
    borderRadius: "10px",
    boxShadow: "0 15px 40px rgba(0,0,0,0.15)",
  },
  title: { textAlign: "center", marginBottom: "20px" },
  error: {
    background: "#ffe5e5",
    color: "#c0392b",
    padding: "10px",
    borderRadius: "6px",
    marginBottom: "15px",
    textAlign: "center",
  },
  formGroup: { marginBottom: "15px" },
  label: { display: "block", marginBottom: "5px", fontWeight: "500" },
  input: {
    width: "100%",
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "14px",
  },
  button: {
    width: "100%",
    padding: "10px",
    borderRadius: "6px",
    border: "none",
    background: "#111827",
    color: "#fff",
    fontSize: "15px",
    cursor: "pointer",
    marginTop: "10px",
  },
};
