import Layout from "../components/Layout";
import ProfileSummary from "../components/ProfileSummary";
import RecentActivity from "../components/RecentActivity";
import StatCard from "../components/StatCard";
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function StudentDashboard() {
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  const [stats, setStats] = useState({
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
          <h1>Welcome Back, {user?.name} 👋</h1>
          <p>Track your learning progress and placements.</p>
        </div>

        <div className="header-buttons">
          <button onClick={() => navigate("/courses")}>
            View Courses
          </button>

          <button onClick={() => navigate("/jobs")}>
            View Jobs
          </button>
        </div>
      </div>

      <div className="cards">
        <StatCard title="Total Courses" value={stats.courses} />
        <StatCard title="Assignments" value={stats.assignments} />
        <StatCard title="Available Jobs" value={stats.jobs} />
        <StatCard title="Progress" value="75%" />
      </div>

      <div className="info-section">
        <ProfileSummary />
        <RecentActivity />
      </div>
    </Layout>
  );
}

export default StudentDashboard;