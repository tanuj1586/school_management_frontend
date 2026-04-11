import React, { useState, useEffect } from "react";
import "./css/Student.css";

function Students() {
  const [students, setStudents] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [editMode, setEditMode] = useState(false);
  const [editId, setEditId] = useState(null);

  const [student, setStudent] = useState({
    name: "",
    email: "",
    class: "",
    age: ""
  });

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  useEffect(() => {
    fetchStudents();
  }, []);

  // GET STUDENTS
  const fetchStudents = async () => {
    const res = await fetch("http://localhost:5000/api/students", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    const data = await res.json();
    setStudents(Array.isArray(data) ? data : []);
  };

  // INPUT CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;
    setStudent({ ...student, [name]: value });
  };

  // ADD STUDENT
  const addStudent = async () => {
    await fetch("http://localhost:5000/api/students", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(student)
    });

    resetForm();
    fetchStudents();
  };

  // CLICK EDIT
  const handleEdit = (s) => {
    setStudent({
      name: s.name,
      email: s.email,
      class: s.class,
      age: s.age
    });

    setEditId(s._id);
    setEditMode(true);
    setShowForm(true);
  };

  // UPDATE STUDENT
  const updateStudent = async () => {
    await fetch(`http://localhost:5000/api/students/${editId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(student)
    });

    resetForm();
    fetchStudents();
  };

  // DELETE STUDENT (WITH WARNING)
  const deleteStudent = async (id) => {
    const confirmDelete = window.confirm(
      "⚠️ Are you sure you want to delete this student? This action cannot be undone."
    );

    if (!confirmDelete) return;

    await fetch(`http://localhost:5000/api/students/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    fetchStudents();
  };

  // RESET FORM
  const resetForm = () => {
    setStudent({ name: "", email: "", class: "", age: "" });
    setEditId(null);
    setEditMode(false);
    setShowForm(false);
  };

  return (
    <div className="student-container">

      {/* HEADER */}
      <div className="student-header">
        <h2>Students</h2>

        {role === "admin" && (
          <button
            className="add-btn"
            onClick={() => {
              setShowForm(!showForm);
              setEditMode(false);
              setStudent({ name: "", email: "", class: "", age: "" });
            }}
          >
            {showForm ? "Close Form" : "+ Add Student"}
          </button>
        )}
      </div>

      {/* FORM */}
      {role === "admin" && showForm && (
        <div className="form-card">
          <input
            name="name"
            placeholder="Name"
            value={student.name}
            onChange={handleChange}
          />

          <input
            name="email"
            placeholder="Email"
            value={student.email}
            onChange={handleChange}
          />

          <input
            name="class"
            placeholder="Class"
            value={student.class}
            onChange={handleChange}
          />

          <input
            name="age"
            placeholder="Age"
            value={student.age}
            onChange={handleChange}
          />

          <button
            className="save-btn"
            onClick={editMode ? updateStudent : addStudent}
          >
            {editMode ? "Update Student" : "Save Student"}
          </button>
        </div>
      )}

      {/* TABLE */}
      <div className="table-wrapper">
        {students.length === 0 ? (
          <p className="empty">No students found</p>
        ) : (
          <table className="student-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Class</th>
                <th>Age</th>
                {role === "admin" && <th>Actions</th>}
              </tr>
            </thead>

            <tbody>
              {students.map((s) => (
                <tr key={s._id}>
                  <td>
                    <div className="name-cell">
                      <div className="avatar">
                        {s.name?.charAt(0).toUpperCase()}
                      </div>
                      {s.name}
                    </div>
                  </td>

                  <td>{s.email}</td>
                  <td>{s.class}</td>
                  <td>{s.age}</td>

                  {role === "admin" && (
                    <td>
                      <div className="action-buttons">
                        <button onClick={() => handleEdit(s)}>
                          Edit
                        </button>

                        <button onClick={() => deleteStudent(s._id)}>
                          Delete
                        </button>
                      </div>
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

export default Students;