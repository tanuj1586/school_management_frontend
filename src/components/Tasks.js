import React, { useEffect, useState } from "react";
import "./css/Task.css";

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [students, setStudents] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [task, setTask] = useState({
    title: "",
    description: "",
    studentId: ""
  });

  const role = localStorage.getItem("role");
  const token = localStorage.getItem("token");
  const studentId = localStorage.getItem("studentId");

  useEffect(() => {
    fetchTasks();
    if (role === "admin") fetchStudents();
  }, []);

  // GET TASKS
  const fetchTasks = async () => {
    const res = await fetch("http://localhost:5000/api/tasks", {
      headers: {
        Authorization: `Bearer ${token}`,
        role,
        studentid: studentId
      }
    });

    const data = await res.json();
    setTasks(Array.isArray(data) ? data : []);
  };

  // GET STUDENTS (ADMIN ONLY)
  const fetchStudents = async () => {
    const res = await fetch("http://localhost:5000/api/students", {
      headers: {
        Authorization: `Bearer ${token}`,
        role
      }
    });

    const data = await res.json();
    setStudents(data);
  };

  const handleChange = (e) => {
    setTask({ ...task, [e.target.name]: e.target.value });
  };

  // ADD TASK
  const addTask = async () => {
    await fetch("http://localhost:5000/api/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        role
      },
      body: JSON.stringify(task)
    });

    setTask({ title: "", description: "", studentId: "" });
    setShowForm(false);
    fetchTasks();
  };

const updateStatus = async (taskId) => {
  const confirmUpdate = window.confirm(
    "Are you sure you want to mark this task as completed?"
  );

  if (!confirmUpdate) return;

  await fetch(`http://localhost:5000/api/tasks/${taskId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      role
    },
    body: JSON.stringify({ status: "completed" })
  });

  fetchTasks(); // refresh list
};

  return (
    <div className="task-container">

      {/* HEADER ROW */}
      <div className="task-header-row">
        <h2>Tasks</h2>

        {role === "admin" && (
          <button
            className="add-btn"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? "Close" : "+ Add Task"}
          </button>
        )}
      </div>

      {/* FORM */}
      {role === "admin" && showForm && (
        <div className="task-form">
          <input
            name="title"
            placeholder="Task Title"
            value={task.title}
            onChange={handleChange}
          />

          <input
            name="description"
            placeholder="Description"
            value={task.description}
            onChange={handleChange}
          />

          <select
            name="studentId"
            value={task.studentId}
            onChange={handleChange}
          >
            <option value="">Select Student</option>
            {students.map((s) => (
              <option key={s._id} value={s._id}>
                {s.name}
              </option>
            ))}
          </select>

          <button className="save-btn" onClick={addTask}>
            Assign Task
          </button>
        </div>
      )}

      {/* TABLE LIST */}
      <div className="table-wrapper">
        {tasks.length === 0 ? (
          <p className="empty">No tasks found</p>
        ) : (
          <table className="task-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Description</th>
                <th>Status</th>
               {role === "admin" && (
                <td>
                  {role === "admin" && <th>Assigned To</th>}
                </td>
                )}

                 {role === "admin" && <th>Action</th>}

              </tr>
            </thead>

            <tbody>
              {tasks.map((t) => (
                <tr key={t._id}>
                  <td>{t.title}</td>
                  <td>{t.description}</td>

                  <td>
                    <span className={`status ${t.status}`}>
                      {t.status}
                    </span>
                  </td>

                   {role === "admin" && (
              <td>
                {t.studentId?.name || "Not Assigned"}
              </td>
            )}

             {role === "admin" && (
        <td>
          {t.status !== "completed" ? (
            <button
              className="complete-btn"
              onClick={() => updateStatus(t._id)}
            >
              Mark Completed
            </button>
          ) : (
            <span style={{ color: "green", fontWeight: "bold" }}>
              Done
            </span>
          )}
        </td>
      )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Tasks;