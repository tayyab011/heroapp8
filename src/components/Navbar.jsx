import logo from "../assets/logo.png";
import github from "../assets/github.png";
import { Link, NavLink } from "react-router-dom";
import "./Nav.css"
const Navbar = () => {
  return (
    <div className="navbar bg-white shadow-sm md:px-7">
      <div className="navbar-start">
        <div className="dropdown">
          <label tabIndex={0} className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </label>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 p-2 shadow bg-base-100 rounded-box w-52 font-medium"
          >
            <li>
              <NavLink className="font-semibold" to="/">
                Home
              </NavLink>
            </li>
            <li>
              <NavLink className="font-semibold" to="/products">
                Apps
              </NavLink>
            </li>
            <li>
              <NavLink className="font-semibold" to="/installation">
                Installation
              </NavLink>
            </li>
          </ul>
        </div>

        <a className="normal-case font-bold text-[16px] flex items-center gap-2 text-[#9F62F2]">
          <img src={logo} alt="logo" className="w-9 h-9" />
          HERO.IO
        </a>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 font-medium">
          <li>
            <NavLink className="font-semibold" to="/">
              Home
            </NavLink>
          </li>
          <li>
            <NavLink className="font-semibold" to="/products">
              Apps
            </NavLink>
          </li>
          <li>
            <NavLink className="font-semibold" to="/installation">
              Installation
            </NavLink>
          </li>
        </ul>
      </div>

      <div className="navbar-end">
        <Link
          to="https://github.com/tayyab011"
          className="btn bg-gradient-to-br border-0 rounded-md  text-white font-semibold from-[#6933E5] to-[#9F61F2]"
        >
          <span className="">
            <img className="" src={github} alt="" />
          </span>{" "}
          Contribute
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
