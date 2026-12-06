 
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import PropTypes from "prop-types";
import studentData from "../data/students";

const StudentContext = createContext();

const STORAGE_KEY = "student-academic-portal-students";

function getInitialStudents() {
  try {
    const savedStudents = localStorage.getItem(STORAGE_KEY);

    if (savedStudents !== null) {
      const parsedStudents = JSON.parse(savedStudents);

      if (Array.isArray(parsedStudents)) {
        return parsedStudents;
      }
    }
  } catch (error) {
    console.error("Could not load saved students:", error);
  }

  return studentData;
}

export function StudentProvider({ children }) {
  const [students, setStudents] = useState(getInitialStudents);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState("default");
  const [favoriteIds, setFavoriteIds] = useState([]);

  // Save students to localStorage whenever the list changes
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(students)
      );
    } catch (error) {
      console.error("Could not save students:", error);
    }
  }, [students]);

  // Toggle favorite
  const toggleFavorite = (studentId) => {
    setFavoriteIds((previousFavorites) => {
      if (previousFavorites.includes(studentId)) {
        return previousFavorites.filter(
          (id) => id !== studentId
        );
      }

      return [...previousFavorites, studentId];
    });
  };

  // Remove student
  const removeStudent = (studentId) => {
    setStudents((previousStudents) =>
      previousStudents.filter(
        (student) => String(student.id) !== String(studentId)
      )
    );

    // Also remove student from favorites
    setFavoriteIds((previousFavorites) =>
      previousFavorites.filter(
        (id) => String(id) !== String(studentId)
      )
    );
  };

  return (
    <StudentContext.Provider
      value={{
        students,
        setStudents,
        searchTerm,
        setSearchTerm,
        sortOption,
        setSortOption,
        favoriteIds,
        setFavoriteIds,
        toggleFavorite,
        removeStudent,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

StudentProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export function useStudents() {
  const context = useContext(StudentContext);

  if (!context) {
    throw new Error(
      "useStudents must be used inside StudentProvider"
    );
  }

  return context;
}
