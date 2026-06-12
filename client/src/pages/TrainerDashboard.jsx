import Layout from "../components/Layout";
import StatCard from "../components/StatCard";

function TrainerDashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <Layout>
      <div className="dashboard-header">
        <div>
          <h1>Welcome Trainer, {user?.name} 👨‍🏫</h1>

          <p>
            Manage courses, monitor student progress, and review assignments.
          </p>
        </div>
      </div>

      <div className="cards">
        <StatCard title="My Courses" value="5" />
        <StatCard title="Students" value="120" />
        <StatCard title="Assignments Reviewed" value="85" />
        <StatCard title="Pending Approvals" value="12" />
      </div>

      <div className="section">
        <h2>Pending Student Approvals</h2>

        <table>
          <thead>
            <tr>
              <th>Student</th>
              <th>Course</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Rahul</td>
              <td>MERN Stack</td>
              <td>Pending</td>
            </tr>

            <tr>
              <td>Priya</td>
              <td>React JS</td>
              <td>Pending</td>
            </tr>
          </tbody>
        </table>
      </div>
    </Layout>
  );
}

export default TrainerDashboard;