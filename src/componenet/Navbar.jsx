import React from "react";
import Theme from "./Theme";

const Navbar = () => {
  const links = (
    <>
      <li className="mr-4 cursor-pointer text-[16px] text-amber-100 hover:text-amber-300 transition-all duration-200">
        Home
      </li>
      <li className="mr-4 cursor-pointer text-[16px] text-amber-100 hover:text-amber-300 transition-all duration-200">
        About
      </li>
    </>
  );

  return (
    <div>
      <div className="navbar bg-gradient-to-r from-[#2e1f18] to-[#3c2a21] text-amber-50 font-serif shadow-md">
        <div className="navbar-start">
          <div className="dropdown">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost text-amber-200 lg:hidden"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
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
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-[#3c2a21] rounded-box z-1 mt-3 w-52 p-2 shadow text-amber-50"
            >
              {links}
            </ul>
          </div>
          <a className="btn btn-ghost text-2xl font-semibold text-amber-200 tracking-wide hover:brightness-125 transition-all">
            📚 BookVibe
          </a>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">{links}</ul>
        </div>
        <div className="navbar-end">
          <a>
            <Theme></Theme>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
