 
import PropTypes from "prop-types";
import CourseTag from "./CourseTag";
import StatBadge from "./StatBadge";
import { useStudents } from "../context/StudentContext";

function StudentCard({
  name,
  id,
  avatar,
  gpa,
  major,
  credits,
  courses,
}) {
  // Get favorite and remove functions from StudentContext
  const {
    favoriteIds,
    toggleFavorite,
    removeStudent,
  } = useStudents();

  const isFavorite = favoriteIds.includes(id);

  const handleRemoveStudent = () => {
    const confirmed = window.confirm(
      `Are you sure you want to remove ${name}?`
    );

    if (confirmed) {
      removeStudent(id);
    }
  };

  return (
    <div className="student-card">
      <div className="student-card-top">
        <div className="student-avatar">
          <span className="student-avatar-emoji">{avatar}</span>
        </div>

        <div className="student-details">
          <h3>{name}</h3>
          <p className="student-major">{major}</p>
          <p className="student-id">ID: {id}</p>
        </div>

        <span className="student-status">Active</span>
      </div>

      {/* Favorite and Remove Buttons */}
      <div className="student-card-actions">
        <button
          type="button"
          className={`favorite-button ${
            isFavorite ? "favorited" : ""
          }`}
          onClick={() => toggleFavorite(id)}
          aria-pressed={isFavorite}
        >
          {isFavorite ? "★ Favorited" : "☆ Add to Favorites"}
        </button>

        <button
          type="button"
          className="remove-student-button"
          onClick={handleRemoveStudent}
        >
          Remove Student
        </button>
      </div>

      {/* Student Statistics */}
      <div className="student-stats">
        <StatBadge
          label="GPA"
          value={gpa.toFixed(2)}
          icon="🎓"
        />

        <StatBadge
          label="Credits"
          value={credits}
          icon="📚"
        />
      </div>

      {/* Enrolled Courses */}
      <div className="student-courses">
        <h4>Enrolled Courses</h4>

        <div className="course-list">
          {courses.map((course) => (
            <CourseTag
              key={course.courseName}
              courseName={course.courseName}
              courseCode={course.courseCode}
              color={course.color}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

StudentCard.propTypes = {
  name: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
  avatar: PropTypes.string.isRequired,
  gpa: PropTypes.number.isRequired,
  major: PropTypes.string.isRequired,
  credits: PropTypes.number.isRequired,
  courses: PropTypes.arrayOf(
    PropTypes.shape({
      courseName: PropTypes.string.isRequired,
      courseCode: PropTypes.string,
      color: PropTypes.string.isRequired,
    })
  ).isRequired,
};

export default StudentCard;
