import Layout from "../components/Layout";
import { useEffect, useState } from "react";
import axios from "axios";

function Assignments() {
  const [assignments, setAssignments] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    fetchAssignments();
  }, []);

  const fetchAssignments = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get("http://localhost:5000/api/assignments", {
        headers: {
          authorization: token,
        },
      });

      setAssignments(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleSubmitAssignment = () => {
    if (submitted) {
      alert("Assignment Already Submitted!");
      return;
    }

    setSubmitted(true);
    alert("Assignment Submitted Successfully!");
  };

  return (
    <Layout>
      <h1>Assignments</h1>

      <div className="section">
        <table>
          <thead>
            <tr>
              <th>Assignment</th>
              <th>Due Date</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {assignments.map((assignment) => (
              <tr key={assignment._id}>
                <td>{assignment.title}</td>
                <td>{assignment.dueDate}</td>
                <td>{assignment.status}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <button className="submit-btn" onClick={handleSubmitAssignment}>
          {submitted ? "Submitted ✓" : "Submit Assignment"}
        </button>
      </div>
    </Layout>
  );
}

export default Assignments;
