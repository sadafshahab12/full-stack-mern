import { Link } from "react-router-dom";
import "./Navbar.css";
import { navList } from "../../data/navList";

const Navbar = () => {
  return (
    <nav className="main-nav">
      <div className="navbar">
        <div className="logo">
          <img src="/logo.jpg" alt="quran-logo" />
        </div>

        <div className="nav-list">
          {navList.map((navItem, index) => {
            return (
              <Link key={index} to={navItem.link} className="nav-link">
                {navItem.label}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
