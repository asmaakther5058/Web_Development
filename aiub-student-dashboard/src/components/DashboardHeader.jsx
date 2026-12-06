 
import PropTypes from "prop-types";
import { useContext } from "react";
import { useTheme } from "../context/ThemeContext";

function DashboardHeader({
  title,
  tagline,
  navItems,
  favoriteCount,
}) {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="dashboard-header">
      <div className="header-top">
        <div className="university-brand">
          <img
            src="/aiub-logo.png"
            alt="AIUB University Logo"
            className="university-logo"
          />

          <div className="university-name">
            <h2>AMERICAN INTERNATIONAL UNIVERSITY-BANGLADESH</h2>
            <p>Student Academic Portal</p>
          </div>
        </div>

        <div className="header-profile">
          <div className="favorite-count">
            <span className="favorite-count-icon">★</span>
            <span>{favoriteCount}</span>
            <span className="favorite-count-label">
              Favorites
            </span>
          </div>

          <span className="notification-icon">🔔</span>

          <div className="mini-avatar">AA</div>

          <span className="profile-name">Asma Akther</span>

          {/* Lab 3: Theme Toggle Button */}
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${
              theme === "light" ? "dark" : "light"
            } mode`}
          >
            {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
          </button>
        </div>
      </div>

      <nav className="navigation">
        {navItems.map((item) => (
          <a
            href={item.href}
            key={item.label}
            className={item.active ? "nav-link active" : "nav-link"}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <div className="header-welcome">
        <div>
          <p className="breadcrumb">
            HOME / STUDENT DASHBOARD
          </p>

          <h1>{title}</h1>

          <p className="header-tagline">{tagline}</p>
        </div>

        <div className="semester-badge">
          Fall 2026–27
        </div>
      </div>
    </header>
  );
}

DashboardHeader.propTypes = {
  title: PropTypes.string.isRequired,
  tagline: PropTypes.string.isRequired,
  navItems: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      href: PropTypes.string.isRequired,
      active: PropTypes.bool,
    })
  ).isRequired,
  favoriteCount: PropTypes.number.isRequired,
};

export default DashboardHeader;
