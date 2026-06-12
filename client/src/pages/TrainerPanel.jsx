import Layout from "../components/Layout";
import { useEffect, useState } from "react";
import axios from "axios";

function TrainerPanel() {
  const [requests, setRequests] = useState([]);

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchRequests();
  }, []);

  // 📥 GET PENDING STUDENTS
  const fetchRequests = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/trainer/pending",
        {
          headers: { authorization: token },
        }
      );

      setRequests(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // ✅ APPROVE
  const approveStudent = async (id) => {
    try {
      await axios.put(
        `http://localhost:5000/api/trainer/approve/${id}`,
        {},
        { headers: { authorization: token } }
      );

      fetchRequests();
    } catch (err) {
      console.log(err);
    }
  };

  // ❌ REJECT
  const rejectStudent = async (id) => {
    try {
      const feedback = prompt("Enter feedback:");

      await axios.put(
        `http://localhost:5000/api/trainer/reject/${id}`,
        { feedback },
        { headers: { authorization: token } }
      );

      fetchRequests();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <Layout>
      <h1>🧑‍🏫 Trainer Panel</h1>

      <div className="section">
        {requests.length === 0 ? (
          <p>No pending approvals</p>
        ) : (
          requests.map((item) => (
            <div className="job-card" key={item._id}>
              <h3>{item.userId?.name}</h3>
              <p>Course: {item.courseId?.title}</p>
              <p>Status: {item.status}</p>

              <button
                className="apply-btn"
                onClick={() => approveStudent(item._id)}
              >
                Approve
              </button>

              <button
                className="submit-btn"
                onClick={() => rejectStudent(item._id)}
              >
                Reject
              </button>
            </div>
          ))
        )}
      </div>
    </Layout>
  );
}

export default TrainerPanel;