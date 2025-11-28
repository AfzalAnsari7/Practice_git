import { Link } from "react-router-dom";
import "../Styles/navbarstyle.css";

function NavBar() {
  return (
    <nav className="navbar">
      <Link to="/" className="nav-link">Home</Link>
      <Link to="/login" className="nav-link">Login</Link>
      <Link to="/signup" className="nav-link">Signup</Link>
      <Link to="/profile" className="nav-link">Profile</Link>
    </nav>
  );
}

export default NavBar;
