import React from "react";
import NavImg from "../../assets/logo.png";
import { NavLink } from "react-router";
import { FaGithub } from "react-icons/fa";
const Navbar = () => {
  const links = (
    <>
      <NavLink
        to="/home"
        className={({ isActive }) =>
          isActive
            ? " mr-4 border-b-1 text-[#9F62F2] font-semibold"
            : "mr-4  font-semibold"
        }
      >
        <li>Home</li>
      </NavLink>

      <NavLink
        to="/apps"
        className={({ isActive }) =>
          isActive
            ? "mr-4  border-b-1 text-[#9F62F2] font-semibold"
            : "mr-4 font-semibold"
        }
      >
        <li>Apps</li>
      </NavLink>
      <NavLink
        to="/installation"
        className={({ isActive }) =>
          isActive
            ? " mr-4 border-b-1 text-[#9F62F2] font-semibold"
            : "mr-4 font-semibold"
        }
      >
        <li>Installation</li>
      </NavLink>
    </>
  );
  return (
    <div className="navbar bg-base-100 shadow-sm md:px-22">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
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
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {links}
          </ul>
        </div>
        <figure onClick={() => window.open("/home")}>
          <img className="w-[30px] cursor-pointer" src={NavImg} alt="" />
        </figure>
        <h3 className=" font-bold bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
          HERO.IO
        </h3>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{links}</ul>
      </div>
      <div className="navbar-end ">
        <button
          onClick={() => window.open("https://github.com/")}
          className="rounded-sm text-white btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2]"
        >
          <FaGithub />
          Contribute
        </button>
      </div>
    </div>
  );
};

export default Navbar;
