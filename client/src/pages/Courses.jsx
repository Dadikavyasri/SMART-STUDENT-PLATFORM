import Layout from "../components/Layout";
import { useEffect, useState } from "react";
import axios from "axios";

function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);

  // 🟢 store enrolled courses locally (UI tracking)
  const [enrolledCourses, setEnrolledCourses] = useState([]);

  useEffect(() => {
    fetchCourses();
  }, []);

  // 📥 FETCH COURSES
  const fetchCourses = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get("http://localhost:5000/api/courses", {
        headers: {
          Authorization: token,
        },
      });

      setCourses(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  // 🎯 ENROLL COURSE (UPGRADED)
  const enrollCourse = async (courseId) => {
    try {
      // ❌ prevent duplicate click
      if (enrolledCourses.includes(courseId)) {
        alert("Already Enrolled in this course!");
        return;
      }

      setLoading(true);

      const token = localStorage.getItem("token");

      const res = await axios.post(
        "http://localhost:5000/api/enrollment/enroll",
        { courseId },
        {
          headers: {
            Authorization: token,
          },
        }
      );

      alert(res.data.message);

      // ✅ update UI state after success
      setEnrolledCourses([...enrolledCourses, courseId]);

    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <h1>My Courses</h1>

      <div className="course-grid">
        {courses.map((course) => {
          const isEnrolled = enrolledCourses.includes(course._id);

          return (
            <div className="course-card" key={course._id}>
              <h3>{course.title}</h3>
              <p>{course.description}</p>
              <p>Trainer: {course.trainer}</p>
              <p>Duration: {course.duration}</p>

              {/* ENROLL BUTTON (SMART UI) */}
              <button
                className="course-btn"
                onClick={() => enrollCourse(course._id)}
                disabled={loading || isEnrolled}
                style={{
                  backgroundColor: isEnrolled ? "green" : "#2563eb",
                  cursor: isEnrolled ? "not-allowed" : "pointer",
                }}
              >
                {isEnrolled
                  ? "Enrolled ✓"
                  : loading
                  ? "Processing..."
                  : "Enroll Now"}
              </button>
            </div>
          );
        })}
      </div>
    </Layout>
  );
}

export default Courses;