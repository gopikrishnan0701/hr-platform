import api from "./api";

// 🔐 Login: store token and user info
export const login = async (email, password) => {
  const res = await api.post("/api/auth/login", {
    email,
    password,
  });

  const { token, email: userEmail, role } = res.data;

  localStorage.setItem("token", token);
  localStorage.setItem(
    "user",
    JSON.stringify({
      email: userEmail,
      role,
    })
  );

  return res.data;
};

// 📝 Register user
export const register = async (email, password) => {
  const res = await api.post("/api/auth/register", {
    email,
    password,
  });
  return res.data;
};

// 🚪 Logout user
export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  window.location.href = "/login";
};


// ✅ Check authentication
export const isAuthenticated = () =>
  Boolean(localStorage.getItem("token"));

// 👤 Get logged-in user role
export const getRole = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  return user?.role || null;
};
