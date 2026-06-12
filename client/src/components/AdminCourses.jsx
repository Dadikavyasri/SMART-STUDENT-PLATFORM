import Layout from "../components/Layout";
import { useEffect, useState } from "react";
import axios from "axios";

function AdminCourses() {
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    trainer: "",
    duration: "",
  });

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    const res = await axios.get("http://localhost:5000/api/courses", {
      headers: { authorization: token },
    });

    setCourses(res.data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ➕ CREATE COURSE
  const createCourse = async () => {
    await axios.post(
      "http://localhost:5000/api/courses",
      form,
      { headers: { authorization: token } }
    );

    alert("Course Created Successfully");
    setForm({ title: "", description: "", trainer: "", duration: "" });

    fetchCourses();
  };

  // ❌ DELETE COURSE
  const deleteCourse = async (id) => {
    await axios.delete(
      `http://localhost:5000/api/courses/${id}`,
      { headers: { authorization: token } }
    );

    fetchCourses();
  };

  return (
    <Layout>
      <h1>📚 Admin Course Management</h1>

      {/* CREATE FORM */}
      <div className="section">
        <h2>Create Course</h2>

        <input
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
        />

        <input
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
        />

        <input
          name="trainer"
          placeholder="Trainer"
          value={form.trainer}
          onChange={handleChange}
        />

        <input
          name="duration"
          placeholder="Duration"
          value={form.duration}
          onChange={handleChange}
        />

        <button onClick={createCourse}>Create Course</button>
      </div>

      {/* COURSE LIST */}
      <div className="section">
        <h2>All Courses</h2>

        {courses.map((c) => (
          <div className="job-card" key={c._id}>
            <h3>{c.title}</h3>
            <p>{c.description}</p>

            <button
              className="apply-btn"
              onClick={() => deleteCourse(c._id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </Layout>
  );
}

export default AdminCourses;