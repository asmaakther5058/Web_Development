 
import { useStudents } from "../context/StudentContext";

function SortControls() {
  const { sortOption, setSortOption } = useStudents();

  return (
    <div className="sort-controls">
      <label htmlFor="student-sort">Sort students:</label>

      <select
        id="student-sort"
        value={sortOption}
        onChange={(event) => setSortOption(event.target.value)}
      >
        <option value="default">Default Order</option>
        <option value="name">Name (A-Z)</option>
        <option value="gpa">GPA (High to Low)</option>
      </select>
    </div>
  );
}

export default SortControls;
