import React, { useEffect, useState } from "react";
import axios from "axios";

const ManageEmployees = () => {
  const [employees, setEmployees] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);

  const [form, setForm] = useState({
    EmployeeId: "",
    EmployeeName: "",
    EmployeeEmail: "",
    Designation: "",
    RoleId: "",
    Password: ""
  });

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:5000/api/employees");
      const data = (res.data.data || []).map(emp => ({
        ...emp,
        RoleId: Number(emp.RoleId)   // ✅ force numeric RoleId
      }));
      setEmployees(data);
    } catch (err) {
      console.error("Error fetching employees", err);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editMode) {
        await axios.put("http://127.0.0.1:5000/api/employees/update", form);
      } else {
        await axios.post("http://127.0.0.1:5000/api/employees/insert", form);
      }
      setShowModal(false);
      setForm({
        EmployeeId: "",
        EmployeeName: "",
        EmployeeEmail: "",
        Designation: "",
        RoleId: "",
        Password: ""
      });
      setEditMode(false);
      fetchEmployees();
    } catch (err) {
      console.error("Error saving employee", err);
    }
  };

  const handleEdit = (emp) => {
    setForm({
      EmployeeId: emp.EmployeeId,
      EmployeeName: emp.EmployeeName,
      EmployeeEmail: emp.EmployeeEmail,
      Designation: emp.Designation,
      RoleId: emp.RoleId, // ✅ already numeric
      Password: ""
    });
    setEditMode(true);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) return;
    try {
      await axios.delete("http://127.0.0.1:5000/api/employees/delete", {
        data: { EmployeeId: id }
      });
      fetchEmployees();
    } catch (err) {
      console.error("Error deleting employee", err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2 style={{ margin: 0, color: "#0d47a1" }}>Manage Employees</h2>
        <button
          onClick={() => {
            setForm({
              EmployeeId: "",
              EmployeeName: "",
              EmployeeEmail: "",
              Designation: "",
              RoleId: "",
              Password: ""
            });
            setEditMode(false);
            setShowModal(true);
          }}
          style={{
            background: "#0d47a1",
            color: "#fff",
            padding: "8px 16px",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "bold"
          }}
        >
          + Add Employee
        </button>
      </div>

      {/* Employee Table */}
      <table
        style={{
          marginTop: "20px",
          width: "100%",
          borderCollapse: "collapse",
          background: "#fff",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          borderRadius: "6px",
          overflow: "hidden"
        }}
      >
        <thead>
          <tr style={{ background: "#0d47a1", color: "#fff", textAlign: "left" }}>
            <th style={{ padding: "10px" }}>ID</th>
            <th style={{ padding: "10px" }}>Name</th>
            <th style={{ padding: "10px" }}>Email</th>
            <th style={{ padding: "10px" }}>Designation</th>
            <th style={{ padding: "10px" }}>Role</th>
            <th style={{ padding: "10px" }}>Status</th>
            <th style={{ padding: "10px" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp, index) => (
            <tr
              key={emp.EmployeeId}
              style={{
                background: index % 2 === 0 ? "#f9f9f9" : "#fff",
                borderBottom: "1px solid #ddd"
              }}
            >
              <td style={{ padding: "10px" }}>{emp.EmployeeId}</td>
              <td style={{ padding: "10px" }}>{emp.EmployeeName}</td>
              <td style={{ padding: "10px" }}>{emp.EmployeeEmail}</td>
              <td style={{ padding: "10px" }}>{emp.Designation}</td>
              {/* ✅ Role display from RoleId */}
              <td style={{ padding: "10px" }}>
                {emp.RoleId === 1 ? "Admin" : emp.RoleId === 2 ? "User" : "Unknown"}
              </td>
              <td style={{ padding: "10px" }}>{emp.IsActive}</td>
              <td style={{ padding: "10px" }}>
                <button
                  onClick={() => handleEdit(emp)}
                  style={{
                    background: "#ffc107",
                    color: "#000",
                    padding: "5px 12px",
                    border: "none",
                    borderRadius: "4px",
                    marginRight: "8px",
                    cursor: "pointer"
                  }}
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(emp.EmployeeId)}
                  style={{
                    background: "#dc3545",
                    color: "#fff",
                    padding: "5px 12px",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer"
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal */}
      {showModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
            backdropFilter: "blur(2px)"
          }}
        >
          <div
            style={{
              background: "#fff",
              padding: "25px",
              width: "420px",
              maxWidth: "95%",
              borderRadius: "10px",
              boxShadow: "0 8px 25px rgba(0,0,0,0.25)"
            }}
          >
            <h3 style={{ marginBottom: "15px", textAlign: "center", color: "#0d47a1" }}>
              {editMode ? "Edit Employee" : "Add Employee"}
            </h3>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="EmployeeName"
                placeholder="Enter Name"
                value={form.EmployeeName}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  marginBottom: "12px",
                  padding: "10px",
                  borderRadius: "6px",
                  border: "1px solid #ccc"
                }}
              />
              <input
                type="email"
                name="EmployeeEmail"
                placeholder="Enter Email"
                value={form.EmployeeEmail}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  marginBottom: "12px",
                  padding: "10px",
                  borderRadius: "6px",
                  border: "1px solid #ccc"
                }}
              />
              <input
                type="text"
                name="Designation"
                placeholder="Enter Designation"
                value={form.Designation}
                onChange={handleChange}
                style={{
                  width: "100%",
                  marginBottom: "12px",
                  padding: "10px",
                  borderRadius: "6px",
                  border: "1px solid #ccc"
                }}
              />
              {/* ✅ Dropdown uses RoleId */}
              <select
                name="RoleId"
                value={form.RoleId}
                onChange={(e) => setForm({ ...form, RoleId: parseInt(e.target.value, 10) })}
                required
                style={{
                  width: "100%",
                  marginBottom: "12px",
                  padding: "10px",
                  borderRadius: "6px",
                  border: "1px solid #ccc",
                  background: "#fff"
                }}
              >
                <option value="">Select Role</option>
                <option value={1}>Admin</option>
                <option value={2}>User</option>
              </select>
              {!editMode && (
                <input
                  type="password"
                  name="Password"
                  placeholder="Enter Password"
                  value={form.Password}
                  onChange={handleChange}
                  required
                  style={{
                    width: "100%",
                    marginBottom: "12px",
                    padding: "10px",
                    borderRadius: "6px",
                    border: "1px solid #ccc"
                  }}
                />
              )}
              <div
                style={{
                  marginTop: "15px",
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: "10px"
                }}
              >
                <button
                  type="submit"
                  style={{
                    background: "#28a745",
                    color: "#fff",
                    padding: "8px 16px",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer",
                    fontWeight: "bold"
                  }}
                >
                  {editMode ? "Update" : "Save"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  style={{
                    background: "#6c757d",
                    color: "#fff",
                    padding: "8px 16px",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer",
                    fontWeight: "bold"
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageEmployees;
