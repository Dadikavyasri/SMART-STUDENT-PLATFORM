import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

function Layout({ children }) {
  return (
    <div className="dashboard-container">

      <Navbar />

      <div className="main-layout">

        <Sidebar />

        <div className="content">
          {children}
        </div>

      </div>

    </div>
  );
}

export default Layout;