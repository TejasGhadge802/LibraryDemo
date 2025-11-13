import React, { useState } from "react";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import "../App.css";

const Navbar = () => {
  const [sidebarActive, setSidebarActive] = useState(false);

  const handleHamburgerClick = () => {
    setSidebarActive(true);
  };

  const handleOverlayClick = () => {
    setSidebarActive(false);
  };

  const handleMenuLinkClick = () => {
    setSidebarActive(false);
  };

  return (
    <>
      <header className="fixed top-0 left-0 z-[50] w-full flex h-[60px] p-[10px] justify-between bg-[#616BDF] items-center">
        <div className="left-nav w-[25%] flex items-center">
          <div
            className="hamburger text-[2rem] p-[1rem] cursor-pointer"
            onClick={handleHamburgerClick}
          >
            &#9776;
          </div>
          <img id="logo" src="/logo.jpg" alt="Logo" className="w-[2rem]" />
        </div>
        <div className="right-nav p-[20px] flex items-center">
          <div className="p-[3px] bg-[rgba(236,115,115,0.29)] rounded-full">
            <a href="/me">
              <img
                src="/proflie.jpg"
                alt="user.img"
                className="w-[3rem] h-[3rem] rounded-full object-cover"
              />
            </a>
          </div>
        </div>
      </header>

      {/* Overlay */}
      <div
        className={`overlay fixed top-0 left-0 w-full h-full z-[10]${
          sidebarActive ? "" : " hidden"
        } bg-black bg-opacity-50`}
        onClick={handleOverlayClick}
      ></div>

      {/* Sidebar Menu */}
      <div
        className={`sidebar fixed top-0${
          sidebarActive ? " left-0" : " left-[-50%]"
        } w-[40%] h-[100%] bg-[#333333] py-8 px-4 text-white flex flex-col justify-between transition-[left] duration-300 ease-in-out z-[51]`}
        id="sidebar"
      >
        <div className="top">
          <h2 className="mb-[3rem]">Menu</h2>
          <a
            className="block py-[1rem] text-white no-underline border-b border-b-[rgba(255,255,255,0.2)] hover:bg-[rgba(255,255,255,0.1)] hover:text-[#9229FF]"
            href="/"
            onClick={handleMenuLinkClick}
          >
            Home
          </a>
          <a
            className="block py-[1rem] text-white no-underline border-b border-b-[rgba(255,255,255,0.2)] hover:bg-[rgba(255,255,255,0.1)] hover:text-[#9229FF]"
            href="/search"
            onClick={handleMenuLinkClick}
          >
            Search
          </a>
          <a
            className="block py-[1rem] text-white no-underline border-b border-b-[rgba(255,255,255,0.2)] hover:bg-[rgba(255,255,255,0.1)] hover:text-[#9229FF]"
            href="/book"
            onClick={handleMenuLinkClick}
          >
            About US
          </a>
          <a
            className="block py-[1rem] text-white no-underline border-b border-b-[rgba(255,255,255,0.2)] hover:bg-[rgba(255,255,255,0.1)] hover:text-[#9229FF]"
            href="/me"
            onClick={handleMenuLinkClick}
          >
            Me
          </a>
        </div>

        <div className="flex justify-around mb-20">
          <a
            className="hover:text-[#060003] inline-block text-white py-4 no-underline border-b border-white/20"
            id="git"
            href="https://github.com"
            target="_blank"
          >
            <FaGithub size={23}/>
          </a>
          <a
            className="hover:text-[#3949c6] inline-block text-white py-4 no-underline border-b border-white/20"
            id="linkedin"
            href="https://www.linkedin.com"
            target="_blank"
          >
            <FaLinkedin size={23}/>
          </a>
          <a
            className="hover:text-[#9229FF] inline-block text-white py-4 no-underline border-b border-white/20"
            id="insta"
            href="https://www.instagram.com"
            target="_blank"
          >
            <FaInstagram size={23}/>
          </a>
        </div>
      </div>
    </>
  );
};

export default Navbar;
