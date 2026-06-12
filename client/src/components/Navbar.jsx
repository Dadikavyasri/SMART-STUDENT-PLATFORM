import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/");
  };

  return (
    <div className="navbar">
      <div className="nav-left">
        <h2>🎓 Smart Student Learning System</h2>
      </div>

      <div className="nav-right">
        <span className="notification">🔔</span>

        <div>
          <div className="user-name">
            {user?.name}
          </div>

          <small>
            {user?.role}
          </small>
        </div>

        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Navbar;