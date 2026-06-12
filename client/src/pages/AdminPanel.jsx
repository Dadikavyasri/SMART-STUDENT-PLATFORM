import Layout from "../components/Layout";
import { useEffect, useState } from "react";
import axios from "axios";

function AdminPanel() {
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState({});

  useEffect(() => {
    fetchUsers();
    fetchStats();
  }, []);

  const token = localStorage.getItem("token");

  // 👥 USERS
  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/admin/users", {
        headers: { authorization: token },
      });

      setUsers(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // 📊 STATS
  const fetchStats = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/admin/stats", {
        headers: { authorization: token },
      });

      setStats(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // 🔁 ROLE CHANGE
  const changeRole = async (id, role) => {
    try {
      await axios.put(
        `http://localhost:5000/api/admin/users/${id}/role`,
        { role },
        { headers: { authorization: token } }
      );

      fetchUsers();
    } catch (err) {
      console.log(err);
    }
  };

  // ❌ DELETE USER
  const deleteUser = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/admin/users/${id}`,
        { headers: { authorization: token } }
      );

      fetchUsers();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <Layout>
      <h1>👑 Admin Dashboard</h1>

      {/* STATS CARDS */}
      <div className="cards">
        <div className="card">
          <h3>Total Users</h3>
          <p>{stats.users || 0}</p>
        </div>

        <div className="card">
          <h3>Total Courses</h3>
          <p>{stats.courses || 0}</p>
        </div>

        <div className="card">
          <h3>Total Jobs</h3>
          <p>{stats.jobs || 0}</p>
        </div>

        <div className="card">
          <h3>Enrollments</h3>
          <p>{stats.enrollments || 0}</p>
        </div>
      </div>

      {/* USERS TABLE */}
      <div className="section">
        <h2>👥 Manage Users</h2>

        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((u) => (
              <tr key={u._id}>
                <td>{u.name}</td>
                <td>{u.email}</td>

                <td>
                  <select
                    value={u.role}
                    onChange={(e) => changeRole(u._id, e.target.value)}
                  >
                    <option value="student">Student</option>
                    <option value="trainer">Trainer</option>
                    <option value="admin">Admin</option>
                  </select>
                </td>

                <td>
                  <button
                    className="apply-btn"
                    onClick={() => deleteUser(u._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}

export default AdminPanel;