import React, { useEffect } from "react";
import { useLocation } from "react-router";

import { FaGithub } from "react-icons/fa";
import logo from "../../assets/logo.png";
import { Link } from "react-router";
import useToggle from "../../Hooks/useHandleToggle";

const Navbar = () => {
  const { toggle, handleToggle } = useToggle(1);
  const location = useLocation();
  const currentPath = location.pathname;

  
 

  const menu = [
    {
      name: "Home",
      path: "/",
    },
    {
      name: "All Apps",
      path: "/all-apps",
    },
    {
      name: "Installed",
      path: "/installed",
    }

  ];

  return (
    <div className="navbar bg-base-100 shadow-sm">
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
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          {/* mobile menu */}
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {menu.map((item, index) => {
              return (
                <li key={`item-${index}`}>
                  <Link
                    to={item.path}
                    className={`font-medium ${
                      item.path === currentPath
                        ? "!border-b-2 !border-[#632EE3] text-[#632EE3] !rounded-none"
                        : ""
                    }`}
                  >
                    {item.name}
                  </Link>
                </li>
              );
            })}
            {/* <li>
              <Link
                to={"/all-apps"}
                className={`font-medium ${
                  currentPath === "/all-apps"
                    ? "!border-b-2 !border-[#632EE3] text-[#632EE3] !rounded-none"
                    : ""
                }`}
              >
                Apps
              </Link>
            </li>
            <li>
              <Link
                onClick={() => handleToggle(3)}
                className={`font-medium ${
                  currentPath === "/allApps"
                    ? "!border-b-2 !border-[#632EE3] text-[#632EE3] !rounded-none"
                    : ""
                }`}
              >
                Installation
              </Link>
            </li> */}
          </ul>
        </div>
        <Link href="" className="flex items-center gap-2 text-xl">
          <img className="w-[40px] h-[40px]" src={logo} alt="" />
          <span className="font-bold text-[#632EE3]">HERO.IO</span>
        </Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        {/* desktop menu */}
        <ul className="menu menu-horizontal px-1 space-x-5">
          {menu.map((item, index) => {
            return (
              <li key={`item-${index}`}>
                <Link
                  to={item.path}
                  className={`font-medium ${
                    item.path === currentPath
                      ? "!border-b-2 !border-[#632EE3] text-[#632EE3] !rounded-none"
                      : ""
                  }`}
                  onClick={() => handleToggle(index + 1)}
                >
                  {item.name}
                </Link>
              </li>
            );
          })}
          {/* <li>
            <Link
              to={"/allApps"}
              onClick={() => handleToggle(2)}
              className={`font-medium ${
                toggle === 2
                  ? "!border-b-2 !border-[#632EE3] text-[#632EE3] !rounded-none"
                  : ""
              }`}
            >
              Apps
            </Link>
          </li>
          <li>
            <Link
              onClick={() => handleToggle(3)}
              className={`font-medium ${
                toggle === 3
                  ? "!border-b-2 !border-[#632EE3] text-[#632EE3] !rounded-none"
                  : ""
              }`}
            >
              Installation
            </Link>
          </li> */}
        </ul>
      </div>
      <div className="navbar-end">
        <a
          href="https://github.com/SwapnilAhmed47"
          className="btn bg-gradient-to-r from-[#632EE3] to-[#632EE3] text-white"
        >
          <FaGithub />
          Contribute
        </a>
      </div>
    </div>
  );
};

export default Navbar;
