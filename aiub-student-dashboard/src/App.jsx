 
import { useEffect, useState } from "react";
import { useStudents } from "./context/StudentContext";

import DashboardHeader from "./components/DashboardHeader";
import StudentCard from "./components/StudentCard";
import StatBadge from "./components/StatBadge";
import SearchBar from "./components/SearchBar";
import SortControls from "./components/SortControls";
 
import AddStudentForm from "./components/AddStudentForm";
import "./App.css";

function App() {
  // Task 2: Get shared states from StudentContext
  const {
    students,
    searchTerm,
    sortOption,
    favoriteIds,
  } = useStudents();

  // Loading state stays inside App
  const [isLoading, setIsLoading] = useState(true);

  // Simulate API fetching
  
useEffect(() => {
  const timer = setTimeout(() => {
    setIsLoading(false);
  }, 1500);

  return () => {
    clearTimeout(timer);
  };
}, []);


  // Filter students by name or major
  const filteredStudents = students.filter((student) => {
    const searchText = searchTerm.toLowerCase().trim();

    return (
      student.name.toLowerCase().includes(searchText) ||
      student.major.toLowerCase().includes(searchText)
    );
  });

  // Sort filtered students
  const sortedStudents = [...filteredStudents].sort((a, b) => {
    if (sortOption === "name") {
      return a.name.localeCompare(b.name);
    }

    if (sortOption === "gpa") {
      return Number(b.gpa) - Number(a.gpa);
    }

    return 0;
  });

  // Dynamic browser title
  useEffect(() => {
    const trimmedSearch = searchTerm.trim();

    if (trimmedSearch) {
      document.title = `Search: ${trimmedSearch} | Student Academic Portal`;
    } else {
      document.title = "Student Academic Portal";
    }
  }, [searchTerm]);

  // Navigation items
  const navItems = [
    { label: "Dashboard", href: "#dashboard", active: true },
    { label: "Courses & Results", href: "#courses" },
    { label: "Registration", href: "#registration" },
    { label: "Grade Report", href: "#grades" },
    { label: "Academics", href: "#academics" },
  ];

  return (
    <div className="app-container" id="dashboard">
      <DashboardHeader
        title="Welcome back, Asma!"
        tagline="Here is your academic overview for this semester."
        navItems={navItems}
        favoriteCount={favoriteIds.length}
      />

      <main className="dashboard-main">
        {/* Academic Overview */}
        <section className="overview-section">
          <div className="section-heading">
            <div>
              <h2>Academic Overview</h2>
              <p>Your academic performance at a glance.</p>
            </div>
          </div>

          <div className="stats-grid">
            <StatBadge label="Current GPA" value="3.84" icon="🎓" />
            <StatBadge label="Credits Completed" value="90" icon="📚" />
            <StatBadge label="Enrolled Courses" value="4" icon="📝" />
            <StatBadge label="Attendance" value="92%" icon="📅" />
          </div>
        </section>

        {/* Add Student Form */}
<AddStudentForm />



        {/* Student Directory */}
        <section className="students-section" id="academics">
          <div className="section-heading">
            <div>
              <h2>Student Directory</h2>
              <p>Student profiles and enrolled courses.</p>

              {/* Search now uses StudentContext */}
              <SearchBar />

              {/* Sort now uses StudentContext */}
              <SortControls />
            </div>

            <span className="student-count">
              {isLoading
                ? "Loading..."
                : `${sortedStudents.length} Students`}
            </span>
          </div>

          {/* Loading State */}
          {isLoading ? (
            <div className="loading-container">
              <div className="loading-spinner"></div>
              <p>Loading student data...</p>
            </div>
          ) : sortedStudents.length > 0 ? (
            <div className="student-grid">
              {sortedStudents.map((student) => (
                <StudentCard
                  key={student.id}
                  name={student.name}
                  id={student.id}
                  avatar={student.avatar}
                  gpa={student.gpa}
                  major={student.major}
                  credits={student.credits}
                  courses={student.courses}
                />
              ))}
            </div>
          ) : (
            <div className="no-results">
              <p>No students found.</p>
              <span>Try searching with another name or major.</span>
            </div>
          )}
        </section>

        {/* Today's Class Schedule */}
        <section className="schedule-section" id="courses">
          <div className="section-heading">
            <div>
              <h2>Today's Class Schedule</h2>
              <p>Your upcoming academic activities.</p>
            </div>
          </div>

          <div className="schedule-card">
            <div className="schedule-item">
              <div className="schedule-time">09:30 AM</div>
              <div className="schedule-details">
                <h3>Web Technologies</h3>
                <p>CSE 3XX · Room 3107</p>
              </div>
              <span className="schedule-type">Lecture</span>
            </div>

            <div className="schedule-item">
              <div className="schedule-time">11:00 AM</div>
              <div className="schedule-details">
                <h3>Database Management</h3>
                <p>CSE 3XX · Room 4102</p>
              </div>
              <span className="schedule-type">Lab</span>
            </div>

            <div className="schedule-item">
              <div className="schedule-time">02:00 PM</div>
              <div className="schedule-details">
                <h3>Software Engineering</h3>
                <p>CSE 3XX · Room 3205</p>
              </div>
              <span className="schedule-type">Lecture</span>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="dashboard-footer">
          <div className="footer-content">
            <p className="footer-description">
              Your student portal brings academic profiles, enrolled courses,
              and progress information together—helping you stay organized and
              on track throughout the semester.
            </p>

            <p className="footer-copyright">
              © 2026 Student Academic Portal. All rights reserved.
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default App;
