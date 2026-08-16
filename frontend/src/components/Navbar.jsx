import { Link } from "react-router-dom";
import {
  Cloud,
  LayoutDashboard,
  Trophy,
  CalendarDays,
  FolderGit2,
  Menu,
  X
} from "lucide-react";
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <Link to="/" className="logo">
          <Cloud size={28} />
          <span>Builder Quest</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="nav-links">

          <Link to="/dashboard">
            <LayoutDashboard size={18} />
            Dashboard
          </Link>

          <Link to="/challenges">
            <Trophy size={18} />
            Challenges
          </Link>

          <Link to="/events">
            <CalendarDays size={18} />
            Events
          </Link>

          <Link to="/projects">
            <FolderGit2 size={18} />
            Projects
          </Link>

        </div>

        {/* Login button */}
        <Link to="/login" className="login-button">
          Sign In
        </Link>

        {/* Mobile menu button */}
        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="mobile-menu">

          <Link to="/dashboard" onClick={() => setMenuOpen(false)}>
            Dashboard
          </Link>

          <Link to="/challenges" onClick={() => setMenuOpen(false)}>
            Challenges
          </Link>

          <Link to="/events" onClick={() => setMenuOpen(false)}>
            Events
          </Link>

          <Link to="/projects" onClick={() => setMenuOpen(false)}>
            Projects
          </Link>

          <Link to="/login" onClick={() => setMenuOpen(false)}>
            Sign In
          </Link>

        </div>
      )}
    </nav>
  );
}

export default Navbar;