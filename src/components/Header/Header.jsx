import React from "react";
import "./Header.css";
import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <div className="bg-nu10 container-2">
      <div className="container">
        <div className="navbar">
          <div className="navbar-start">
            <div className="dropdown">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost lg:hidden"
              >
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
                  />{" "}
                </svg>
              </div>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content bg-nu10 rounded-box z-1 mt-3 w-52 p-2 shadow"
              >
                <li>
                  <NavLink to={"/"}>Home</NavLink>
                </li>
                <li className="nav-area">
                  <NavLink to={"/statistics"} className="text-nu20">
                    Statistics
                  </NavLink>
                </li>
                <li className="nav-area">
                  <NavLink to={"/applied"} className="text-nu20">
                    Applied Jobs
                  </NavLink>
                </li>
                <li className="nav-area">
                  <NavLink to={"/blog"} className="text-nu20">
                    Blog
                  </NavLink>
                </li>
              </ul>
            </div>
            <div className="">
              <a className="">
                <h4 className="text-nu20">CareerHub</h4>
              </a>
            </div>
          </div>
          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal px-1">
                <li>
                  <NavLink to={"/"}>Home</NavLink>
                </li>
              <li className="nav-area">
                <NavLink to={"/statistics"} className="text-nu20">
                  Statistics
                </NavLink>
              </li>
              <li className="nav-area">
                <NavLink to={"/applied"} className="text-nu20">
                  Applied Jobs
                </NavLink>
              </li>
              <li className="nav-area">
                <NavLink to={"/blog"} className="text-nu20">
                  Blog
                </NavLink>
              </li>
            </ul>
          </div>
          <div className="navbar-end">
            <a className="btn">Star Applying</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
