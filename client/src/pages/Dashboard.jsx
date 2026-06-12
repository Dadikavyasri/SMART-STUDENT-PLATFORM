import StudentDashboard from "./StudentDashboard";
import TrainerDashboard from "./TrainerDashboard";
import AdminDashboard from "./AdminDashboard";

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  const role = user?.role?.toLowerCase();

  if (role === "admin") {
    return <AdminDashboard />;
  }

  if (role === "trainer") {
    return <TrainerDashboard />;
  }

  return <StudentDashboard />;
}

export default Dashboard;