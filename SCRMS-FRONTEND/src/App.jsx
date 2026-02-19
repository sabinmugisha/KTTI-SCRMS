import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./components/Home.jsx";
import StudentList from "./components/student/StudentList.jsx";
import CourseList from "./components/course/CourseList.jsx";
import EnrollmentList from "./components/enrollment/EnrollmentList.jsx";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50 flex flex-col">
        {/* Navigation */}
        <nav className="bg-midnight p-4 border-b-4 border-emerald-accent shadow-xl sticky top-0 z-50">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <Link to="/" className="text-white text-2xl font-black hover:opacity-80 transition">
              KTTI <span className="text-emerald-accent">SCRMS</span>
            </Link>
            <div className="flex gap-6 text-slate-300 font-bold uppercase text-xs tracking-widest">
              <Link to="/students" className="hover:text-emerald-accent transition">Students</Link>
              <Link to="/courses" className="hover:text-emerald-accent transition">Courses</Link>
              <Link to="/enrollments" className="hover:text-emerald-accent transition">Enrollments</Link>
            </div>
          </div>
        </nav>

        {/* Content Area */}
        <main className="flex-grow max-w-7xl mx-auto w-full p-6 lg:p-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/students" element={<StudentList />} />
            <Route path="/courses" element={<CourseList />} />
            <Route path="/enrollments" element={<EnrollmentList />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;