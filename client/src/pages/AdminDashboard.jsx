import Layout from "../components/Layout";
import StatCard from "../components/StatCard";
import { useEffect, useState } from "react";
import axios from "axios";

function AdminDashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [stats, setStats] = useState({
    users: 0,
    trainers: 0,
    students: 0,
    courses: 0,
    assignments: 0,
    jobs: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/dashboard",
        {
          headers: {
            authorization: token,
          },
        }
      );

      setStats(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Layout>
      <div className="dashboard-header">
        <div>
          <h1>Welcome Admin, {user?.name} 👑</h1>

          <p>
            Monitor platform activity, users, trainers,
            courses and jobs.
          </p>
        </div>
      </div>

      <div className="cards">
        <StatCard
          title="Total Users"
          value={stats.users}
        />

        <StatCard
          title="Total Students"
          value={stats.students}
        />

        <StatCard
          title="Total Trainers"
          value={stats.trainers}
        />

        <StatCard
          title="Total Courses"
          value={stats.courses}
        />

        <StatCard
          title="Assignments"
          value={stats.assignments}
        />

        <StatCard
          title="Jobs"
          value={stats.jobs}
        />
      </div>

      <div className="section">
        <h2>System Overview</h2>

        <table>
          <thead>
            <tr>
              <th>Module</th>
              <th>Count</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Total Users</td>
              <td>{stats.users}</td>
            </tr>

            <tr>
              <td>Total Students</td>
              <td>{stats.students}</td>
            </tr>

            <tr>
              <td>Total Trainers</td>
              <td>{stats.trainers}</td>
            </tr>

            <tr>
              <td>Total Courses</td>
              <td>{stats.courses}</td>
            </tr>

            <tr>
              <td>Total Assignments</td>
              <td>{stats.assignments}</td>
            </tr>

            <tr>
              <td>Total Jobs</td>
              <td>{stats.jobs}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </Layout>
  );
}

export default AdminDashboard;