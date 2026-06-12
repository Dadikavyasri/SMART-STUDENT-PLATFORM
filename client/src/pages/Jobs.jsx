import Layout from "../components/Layout";
import { useEffect, useState } from "react";
import axios from "axios";

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [appliedJobs, setAppliedJobs] = useState([]);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get("http://localhost:5000/api/jobs", {
        headers: {
          authorization: token,
        },
      });

      setJobs(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleApply = (jobId) => {
    if (appliedJobs.includes(jobId)) {
      alert("Already Applied!");
      return;
    }

    setAppliedJobs([...appliedJobs, jobId]);

    alert("Applied Successfully!");
  };

  return (
    <Layout>
      <h1>Job Opportunities</h1>

      <div className="section">
        {jobs.map((job) => (
          <div className="job-card" key={job._id}>
            <h3>{job.title}</h3>

            <p>Company: {job.company}</p>

            <p>Package: {job.package}</p>

            <button className="apply-btn" onClick={() => handleApply(job._id)}>
              {appliedJobs.includes(job._id) ? "Applied ✓" : "Apply Now"}
            </button>
          </div>
        ))}
      </div>
    </Layout>
  );
}

export default Jobs;
