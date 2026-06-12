import { Link, useLocation } from "react-router-dom";

function Sidebar() {
  const location = useLocation();

  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="sidebar">
      <ul>

        <li className={location.pathname === "/dashboard" ? "active" : ""}>
          <Link to="/dashboard">📊 Dashboard</Link>
        </li>

        <li className={location.pathname === "/courses" ? "active" : ""}>
          <Link to="/courses">📚 Courses</Link>
        </li>

        <li className={location.pathname === "/assignments" ? "active" : ""}>
          <Link to="/assignments">📝 Assignments</Link>
        </li>

        {/* ✅ ONLY STUDENT SHOULD SEE JOBS */}
        {user?.role === "student" && (
          <li className={location.pathname === "/jobs" ? "active" : ""}>
            <Link to="/jobs">💼 Jobs</Link>
          </li>
        )}

        <li className={location.pathname === "/profile" ? "active" : ""}>
          <Link to="/profile">👤 Profile</Link>
        </li>

        {/* ✅ ONLY ADMIN */}
        {user?.role === "admin" && (
          <li className={location.pathname === "/admin" ? "active" : ""}>
            <Link to="/admin">⚙️ Admin Panel</Link>
          </li>
        )}

      </ul>
    </div>
  );
}

export default Sidebar;