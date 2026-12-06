
import { useEffect, useState } from "react";
import { useStudents } from "../context/StudentContext";

function AddStudentForm() {
  const { students, setStudents } = useStudents();

  const [name, setName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [major, setMajor] = useState("");
  const [gpa, setGpa] = useState("");
  const [courses, setCourses] = useState("");

  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");

  // Hide success message after 3 seconds
  useEffect(() => {
    if (!successMessage) return;

    const timer = setTimeout(() => {
      setSuccessMessage("");
    }, 3000);

    return () => clearTimeout(timer);
  }, [successMessage]);

  const handleSubmit = (event) => {
    event.preventDefault();

    const newErrors = {};

    // Name validation
    if (!name.trim()) {
      newErrors.name = "Full name is required.";
    }

    // Student ID validation

    // Student ID validation
    const trimmedId = studentId.trim();

    if (!trimmedId) {
      newErrors.studentId = "Student ID is required.";
    } else if (!/^\d{2}-\d{5}-\d$/.test(trimmedId)) {
      newErrors.studentId =
        "Student ID must be in format 21-50291-2.";
    } else if (
      students.some(
        (student) => String(student.id) === trimmedId
      )
    ) {
      newErrors.studentId = "This Student ID already exists.";
    }

    
    // Major validation
    if (!major.trim()) {
      newErrors.major = "Major is required.";
    }

    // GPA validation
    if (gpa === "") {
      newErrors.gpa = "GPA is required.";
    } else if (
      Number(gpa) < 0 ||
      Number(gpa) > 4
    ) {
      newErrors.gpa = "GPA must be between 0 and 4.";
    }

    setErrors(newErrors);

    // Stop if validation errors exist
    if (Object.keys(newErrors).length > 0) {
      setSuccessMessage("");
      return;
    }

    // Convert comma-separated courses into course objects
    const courseList = courses
      .split(",")
      .map((course) => course.trim())
      .filter((course) => course !== "")
      .map((course) => ({
        courseName: course,
        courseCode: "",
        color: "#eaf2ff",
      }));

    // Create new student
    const newStudent = {
      name: name.trim(),
      id: studentId.trim(),
      avatar: "👩‍🎓",
      gpa: Number(gpa),
      major: major.trim(),
      credits: 0,
      courses: courseList,
    };

    // Add student to shared Context state
    setStudents((previousStudents) => [
      ...previousStudents,
      newStudent,
    ]);

    // Reset form
    setName("");
    setStudentId("");
    setMajor("");
    setGpa("");
    setCourses("");
    setErrors({});

    setSuccessMessage(
      `${newStudent.name} added successfully!`
    );
  };

  return (
    <section className="add-student-section">
      <div className="section-heading">
        <div>
          <h2>Add New Student</h2>
          <p>Enter student information to add a new profile.</p>
        </div>
      </div>

      {successMessage && (
        <div className="success-message" role="status">
          {successMessage}
        </div>
      )}

      <form className="add-student-form" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="student-name">Full Name</label>
          <input
            id="student-name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Enter full name"
          />
          {errors.name && (
            <span className="form-error">{errors.name}</span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="student-id">Student ID</label>
          <input
            id="student-id"
            type="text"
            value={studentId}
            onChange={(event) => setStudentId(event.target.value)}
            placeholder="e.g. 21-50291-2"
          />
          {errors.studentId && (
            <span className="form-error">{errors.studentId}</span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="student-major">Major</label>
          <input
            id="student-major"
            type="text"
            value={major}
            onChange={(event) => setMajor(event.target.value)}
            placeholder="Enter major"
          />
          {errors.major && (
            <span className="form-error">{errors.major}</span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="student-gpa">GPA</label>
          <input
            id="student-gpa"
            type="number"
            min="0"
            max="4"
            step="0.01"
            value={gpa}
            onChange={(event) => setGpa(event.target.value)}
            placeholder="0.00 - 4.00"
          />
          {errors.gpa && (
            <span className="form-error">{errors.gpa}</span>
          )}
        </div>

        <div className="form-field form-field-full">
          <label htmlFor="student-courses">
            Courses (comma-separated)
          </label>
          <input
            id="student-courses"
            type="text"
            value={courses}
            onChange={(event) => setCourses(event.target.value)}
            placeholder="Web Technologies, Database Systems"
          />
        </div>

        <button type="submit" className="add-student-button">
          Add Student
        </button>
      </form>
    </section>
  );
}

export default AddStudentForm;
