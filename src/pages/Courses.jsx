import { useState } from "react";

const COURSES_DATA = [
  {
    id: "html-css",
    title: "HTML & CSS",
    description: "Learn the basics of web development, layouts, and design.",
    level: "Beginner",
  },
  {
    id: "js",
    title: "JavaScript",
    description: "Master JavaScript with DOM manipulation and asynchronous programming.",
    level: "Intermediate",
  },
  {
    id: "react",
    title: "React JS",
    description: "Create modern, responsive single-page applications with hooks and components.",
    level: "Advanced",
  },
  {
    id: "python",
    title: "Python Programming",
    description: "Learn the fundamentals of Python, data analysis, and automation scripting.",
    level: "Beginner",
  },
];

function Courses({ enrolledCourses, setEnrolledCourses }) {
  const [searchQuery, setSearchQuery] = useState("");

  const toggleEnrollment = (courseId) => {
    if (enrolledCourses.includes(courseId)) {
      setEnrolledCourses(enrolledCourses.filter((id) => id !== courseId));
    } else {
      setEnrolledCourses([...enrolledCourses, courseId]);
    }
  };

  const filteredCourses = COURSES_DATA.filter((course) =>
    course.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="page courses-page">
      <h1>Our Courses</h1>
      <p className="subtitle">Enhance your skillset with our expert-led programming courses.</p>

      <div className="search-container">
        <input
          type="text"
          placeholder="🔍 Search courses..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
        {searchQuery && (
          <button className="clear-search-btn" onClick={() => setSearchQuery("")}>
            Clear
          </button>
        )}
      </div>

      <div className="cards">
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => {
            const isEnrolled = enrolledCourses.includes(course.id);
            return (
              <div key={course.id} className={`card ${isEnrolled ? "enrolled" : ""}`}>
                <span className={`badge-level ${course.level.toLowerCase()}`}>{course.level}</span>
                <h3>{course.title}</h3>
                <p>{course.description}</p>
                <button
                  className={`enroll-btn ${isEnrolled ? "btn-enrolled" : ""}`}
                  onClick={() => toggleEnrollment(course.id)}
                >
                  {isEnrolled ? "✓ Enrolled" : "Enroll Now"}
                </button>
              </div>
            );
          })
        ) : (
          <div className="no-results">
            <p>No courses match your search query.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Courses;