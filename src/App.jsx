import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

function App() {
  const [theme, setTheme] = useState("light");
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [expandedFaqId, setExpandedFaqId] = useState(null);

  const resetAll = () => {
    setTheme("light");
    setEnrolledCourses([]);
    setExpandedFaqId(null);
  };

  return (
    <div className={`app-container ${theme}-theme`}>
      <Navbar
        theme={theme}
        setTheme={setTheme}
        enrolledCount={enrolledCourses.length}
        resetAll={resetAll}
      />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/courses"
          element={
            <Courses
              enrolledCourses={enrolledCourses}
              setEnrolledCourses={setEnrolledCourses}
            />
          }
        />
        <Route
          path="/about"
          element={
            <About
              expandedFaqId={expandedFaqId}
              setExpandedFaqId={setExpandedFaqId}
            />
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;