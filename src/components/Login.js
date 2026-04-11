import React, { useState, useEffect } from "react";
import "./css/Login.css";

function Auth({ setToken }) {
  const [adminExists, setAdminExists] = useState(true);

  const [loginData, setLoginData] = useState({
    email: "",
    password: ""
  });

  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    password: "",
    role: "admin"
  });

  // 🔹 Check admin existence
  useEffect(() => {
    const checkAdmin = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/auth/isAdminExist");
        const data = await res.json();
        setAdminExists(data.exists);
      } catch (err) {
        console.error(err);
      }
    };

    checkAdmin();
  }, []);

  // 🔹 Login
const handleLogin = async () => {
  const res = await fetch("http://localhost:5000/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(loginData)
  });

  const data = await res.json();

  if (!res.ok) {
    alert(data.msg || "Login failed");
    return;
  }

  if (!data.token) {
    alert("No token received");
    return;
  }

  localStorage.setItem("token", data.token);
  localStorage.setItem("role", data.role);
  localStorage.setItem("studentId", data.studentId || "");

  setToken(data.token);
};

  // 🔹 Register Admin
  const handleRegister = async () => {
    const res = await fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(registerData)
    });

    const data = await res.json();
    alert(data.message || "Admin registered");

    // 🔥 After registering admin → switch to login
    setAdminExists(true);
  };

  return (
    <div className="login-container">
      <div className="login-card">

        {/* 🔴 IF NO ADMIN → SHOW REGISTER */}
        {!adminExists ? (
          <>
            <h2>Setup Admin Account</h2>
            <p className="admin-warning">
              No admin found. Please register first.
            </p>

            <input
              type="text"
              placeholder="Name"
              onChange={e =>
                setRegisterData({ ...registerData, name: e.target.value })
              }
            />

            <input
              type="email"
              placeholder="Email"
              onChange={e =>
                setRegisterData({ ...registerData, email: e.target.value })
              }
            />

            <input
              type="password"
              placeholder="Password"
              onChange={e =>
                setRegisterData({ ...registerData, password: e.target.value })
              }
            />

            <button onClick={handleRegister}>
              Register Admin
            </button>
          </>
        ) : (
          /* ✅ IF ADMIN EXISTS → SHOW LOGIN */
          <>
            <h2>Login</h2>

            <input
              type="text"
              placeholder="Email"
              onChange={e =>
                setLoginData({ ...loginData, email: e.target.value })
              }
            />

            <input
              type="password"
              placeholder="Password"
              onChange={e =>
                setLoginData({ ...loginData, password: e.target.value })
              }
            />

            <button onClick={handleLogin}>
              Login
            </button>
          </>
        )}

      </div>
    </div>
  );
}

export default Auth;