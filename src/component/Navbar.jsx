
import { NavLink,Link } from "react-router-dom"; // use react-router-dom, not react-router

const Navbar = () => {
  const linkClasses = ({ isActive }) =>
    `px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 
    ${isActive ? "bg-blue-600 text-white" : "text-gray-700 hover:bg-gray-100"}`;

  return (
    <nav className="bg-white shadow-md w-full">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <div className="text-xl font-bold text-blue-600"><Link to="/">PASTE</Link></div>

          {/* Nav Links */}
          <div className="flex gap-4">
            <NavLink to="/" className={linkClasses}>
              Home
            </NavLink>
            <NavLink to="/pastes" className={linkClasses}>
              Pastes
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
