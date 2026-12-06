
import PropTypes from "prop-types";

function StatBadge({ label, value, icon }) {
  return (
    <div className="stat-badge">
      <div className="stat-icon">{icon}</div>

      <div className="stat-info">
        <p className="stat-label">{label}</p>
        <h3 className="stat-value">{value}</h3>
      </div>
    </div>
  );
}

StatBadge.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.number,
  ]).isRequired,
  icon: PropTypes.string.isRequired,
};

export default StatBadge;
