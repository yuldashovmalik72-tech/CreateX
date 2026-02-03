import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import Button from "./Button";
import IconButton from "./IconButton";
import { FaBars, FaTimes } from "react-icons/fa";


export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => { }, []);

  return (
    <div
      className={`flex items-center justify-between px-6 sm:px-10 md:px-16 lg:px-20 py-4 md:py-5 lg:py-6 w-full absolute top-0 left-0 z-50 transition-all duration-300 ${scrolled ? "bg-white shadow-lg" : "bg-transparent"
        }`}
    >
      <NavLink to="/">
        <img
          src="/Images/createx.png"
          alt="Createx Logo"
          className="h-8 md:h-10 z-50"
        />
      </NavLink>


      <div className="hidden md:flex items-center gap-6 lg:gap-10 xl:gap-16">
        <ul className="flex items-center gap-5 lg:gap-8 xl:gap-10 text-sm lg:text-base">
          <li>
            <NavLink to="/">
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/about">
              About
            </NavLink>
          </li>
          <li>
            <NavLink to="/courses">
              Courses
            </NavLink>
          </li>
          <li>
            <NavLink to="/events">
              Events
            </NavLink>
          </li>
          <li>
            <NavLink to="/blog">
              Blog
            </NavLink>
          </li>
          <li>
            <NavLink to="/contacts">
              Contacts
            </NavLink>
          </li>
        </ul>
        <div className="flex items-center gap-4 lg:gap-6">
          <Button manzil="/" matn="Get consultation" />
          <IconButton yozuv="Log in / Register" manzil="/signin" />
        </div>
      </div>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`md:hidden text-2xl ${scrolled ? "text-[#1E212C]" : "text-orange-500"
          } hover:text-[#FF3F3A] focus:outline-none z-50 transition-colors`}
      >
        {isOpen ? <FaTimes /> : <FaBars />}
      </button>


      {isOpen && (
        <div className="absolute top-0 left-0 w-full h-screen bg-[#1E212C] flex flex-col items-center justify-center gap-12 md:hidden z-40">
          <ul className="flex flex-col items-center gap-8 text-2xl font-bold">
            <li>
              <NavLink
                to="/"
                onClick={() => setIsOpen(false)}

              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/about"
                onClick={() => setIsOpen(false)}

              >
                About
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/blog"
                onClick={() => setIsOpen(false)}

              >
                Blog
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/events"
                onClick={() => setIsOpen(false)}

              >
                Events
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/contacts"
                onClick={() => setIsOpen(false)}

              >
                Contacts
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/courses"
                onClick={() => setIsOpen(false)}
              >
                Courses
              </NavLink>
            </li>
          </ul>
          <div className="flex flex-col items-center gap-6">
            <Button manzil="/" matn="Get consultation" />
            <IconButton yozuv="Log in / Register" manzil="/signup" />
          </div>
        </div>
      )}
    </div>
  );
}