import React, { useState } from "react";
import Students from "./Students";
import Tasks from "./Tasks";
import ChangePassword from "./ChangePassword";
import "./css/Dashboard.css";

function Dashboard({ setToken }) {
  const role = localStorage.getItem("role");

  const [activeTab, setActiveTab] = useState("tasks");

  const handleLogout = () => {
    localStorage.clear();
    setToken(null);
  };

  return (
    <div className="dashboard-container">

      {/* 🔹 Sidebar */}
      <div className="sidebar">
        <h2 className="logo">Dashboard</h2>

        <div className="menu">

          {/* Students (for both) */}
          <button
            className={activeTab === "students" ? "active" : ""}
            onClick={() => setActiveTab("students")}
          >
            Students
          </button>

          {/* Tasks */}
          <button
            className={activeTab === "tasks" ? "active" : ""}
            onClick={() => setActiveTab("tasks")}
          >
            Tasks
          </button>

          {/* 🔐 Change Password (ONLY student) */}
          {role === "student" && (
            <button
              className={activeTab === "changePassword" ? "active" : ""}
              onClick={() => setActiveTab("changePassword")}
            >
              Change Password
            </button>
          )}

        </div>

        {/* Logout */}
        <button className="logout" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {/* 🔹 Main Content */}
      <div className="main">
        <h1 className="title">
          Welcome ({role})
        </h1>

        <div className="content">

          {activeTab === "students" && <Students />}

          {activeTab === "tasks" && <Tasks />}

          {/* 🔐 Show Change Password only for student */}
          {activeTab === "changePassword" && role === "student" && (
            <ChangePassword />
          )}

        </div>
      </div>
    </div>
  );
}

export default Dashboard;