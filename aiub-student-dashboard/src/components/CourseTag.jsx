 
import PropTypes from "prop-types";

const courseTheme = {
  "web technologies": {
    icon: "🌐",
    background: "#eaf2ff",
    border: "#c5d8ff",
    text: "#2457b2",
  },
  "database systems": {
    icon: "🗄️",
    background: "#f3eaff",
    border: "#ddc8ff",
    text: "#7541b8",
  },
  "software engineering": {
    icon: "⚙️",
    background: "#e6f7f1",
    border: "#b7e8d5",
    text: "#167653",
  },
  "data structures": {
    icon: "🧩",
    background: "#fff3df",
    border: "#ffddb0",
    text: "#a65b13",
  },
  "computer networks": {
    icon: "🔗",
    background: "#e5f6fb",
    border: "#b8e5f1",
    text: "#16718a",
  },
  "artificial intelligence": {
    icon: "🤖",
    background: "#ffeaf1",
    border: "#ffc8da",
    text: "#b52f62",
  },
  "operating systems": {
    icon: "💻",
    background: "#edf0f5",
    border: "#d2d9e5",
    text: "#46566d",
  },

  "software development project management": {
    icon: "📊",
    background: "#eaf2ff",
    border: "#c5d8ff",
    text: "#2457b2",
  },
  "software requirement engineering": {
    icon: "📝",
    background: "#f3eaff",
    border: "#ddc8ff",
    text: "#7541b8",
  },
  "software quality and testing": {
    icon: "🧪",
    background: "#e6f7f1",
    border: "#b7e8d5",
    text: "#167653",
  },
  "programming in python": {
    icon: "🐍",
    background: "#fff3df",
    border: "#ffddb0",
    text: "#a65b13",
  },
  "virtual reality systems design": {
    icon: "🥽",
    background: "#e5f6fb",
    border: "#b8e5f1",
    text: "#16718a",
  },
  "advanced programming with java": {
    icon: "☕",
    background: "#f3eaff",
    border: "#ddc8ff",
    text: "#7541b8",
  },
  "advanced programming with .net": {
    icon: "🖥️",
    background: "#e8f7ef",
    border: "#b7e8d5",
    text: "#167653",
  },
  "advanced programming in web technology": {
    icon: "🌐",
    background: "#eaf2ff",
    border: "#c5d8ff",
    text: "#2457b2",
  },
  "mobile application development": {
    icon: "📱",
    background: "#ffeaf1",
    border: "#ffc8da",
    text: "#b52f62",
  },
  "software architecture and design patterns": {
    icon: "🏗️",
    background: "#edf0f5",
    border: "#d2d9e5",
    text: "#46566d",
  },
  
  "natural language processing": {
    icon: "💬",
    background: "#e5f6fb",
    border: "#b8e5f0",
    text: "#17677d",
  },
  "linear programming": {
    icon: "📈",
    background: "#fff0e5",
    border: "#f5d0ad",
    text: "#9a4d12",
  },
  "parallel computing": {
    icon: "⚙️",
    background: "#eaf8e8",
    border: "#bce3b7",
    text: "#357a32",
  },
  "machine learning": {
    icon: "🤖",
    background: "#fff7d6",
    border: "#f0df9b",
    text: "#856404",
  },
  "computer vision and pattern recognition": {
    icon: "👁️",
    background: "#f0eaff",
    border: "#d4c2f5",
    text: "#6842a0",
  },
  "data warehouse and data mining": {
    icon: "🗄️",
    background: "#e8efff",
    border: "#c4d3f5",
    text: "#355a9b",
  },
  "human computer interaction": {
    icon: "🖱️",
    background: "#fce8ff",
    border: "#e8c2f0",
    text: "#8a3c98",
  },


};

function CourseTag({ courseName, courseCode, color }) {
  const theme = courseTheme[courseName.toLowerCase()] || {
    icon: "📘",
    background: color || "#eef2ff",
    border: "#d5ddf5",
    text: "#40558a",
  };

  return (
    <span
      className="course-tag"
      style={{
        backgroundColor: theme.background,
        borderColor: theme.border,
        color: theme.text,
      }}
    >
      <span className="course-tag-icon" aria-hidden="true">
        {theme.icon}
      </span>

      <span className="course-tag-content">
        {courseCode && (
          <span className="course-tag-code">
            {courseCode}
          </span>
        )}

        <span className="course-tag-name">
          {courseName}
        </span>
      </span>
    </span>
  );
}

CourseTag.propTypes = {
  courseName: PropTypes.string.isRequired,
  courseCode: PropTypes.string,
  color: PropTypes.string.isRequired,
};

CourseTag.defaultProps = {
  courseCode: "",
};

export default CourseTag;
