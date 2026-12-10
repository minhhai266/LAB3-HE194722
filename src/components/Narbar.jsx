import { NavLink, Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <nav className="container navbar">
        <Link className="brand" to="/">
          MinhHai Management System
        </Link>

        <div className="nav-links">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/students">Students</NavLink>
          <NavLink to="/favorite">Favorites (0)</NavLink>
        </div>
      </nav>
    </header>
  );
}

export default Header;
