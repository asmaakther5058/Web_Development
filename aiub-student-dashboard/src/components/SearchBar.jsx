 
import { useStudents } from "../context/StudentContext";

function SearchBar() {
  const { searchTerm, setSearchTerm } = useStudents();

  return (
    <div className="search-bar">
      <span className="search-icon">🔍</span>

      <input
        type="text"
        placeholder="Search students by name or major..."
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
        aria-label="Search students by name or major"
      />

      {searchTerm && (
        <button
          type="button"
          className="search-clear"
          onClick={() => setSearchTerm("")}
          aria-label="Clear search"
        >
          ×
        </button>
      )}
    </div>
  );
}

export default SearchBar;
