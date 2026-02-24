import { useState } from "react";
import logo from "../assets/Heroimg.png";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="bg-black dark:bg-white fixed w-full z-20 top-0 transition-colors duration-300 shadow-lg">
      <div className="max-w-screen-xl flex items-center justify-between mx-auto px-8 py-6">

        {/* Logo Section */}
        <a href="#" className="flex items-center space-x-4">
          <img src={logo} className="h-10 w-15 rounded-lg" alt="PlayGround Logo" />
          <span className="text-2xl font-bold text-white dark:text-black">
            PlayGround
          </span>
        </a>

        {/* Right Section */}
        <div className="flex items-center space-x-6">

          {/* Mobile Button */}
          <button
            onClick={toggleMenu}
            type="button"
            className="md:hidden text-white dark:text-black focus:outline-none"
          >
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>

          {/* Desktop Menu */}
          <ul className="hidden md:flex space-x-10 text-lg font-medium">
            <li>
              <a className="text-white dark:text-black hover:opacity-70 transition">
                Home
              </a>
            </li>
            <li>
              <a className="text-white dark:text-black hover:opacity-70 transition">
                About
              </a>
            </li>
            <li>
              <a className="text-white dark:text-black hover:opacity-70 transition">
                Series
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden bg-black dark:bg-white px-8 pb-6">
          <ul className="flex flex-col space-y-5 text-lg font-medium">
            <li>
              <a className="text-white dark:text-black">Home</a>
            </li>
            <li>
              <a className="text-white dark:text-black">About</a>
            </li>
            <li>
              <a className="text-white dark:text-black">Series</a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}