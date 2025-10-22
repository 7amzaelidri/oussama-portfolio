"use client";

import { assets } from "@/assets/assets";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";

const Navbar = ({ isDarkMode, setIsDarkMode }) => {
  const [isScroll, setIsScroll] = useState(false);
  const sideMenuRef = useRef();

  const openMenu = () => {
    sideMenuRef.current.classList.add("transform-minus-16");
    sideMenuRef.current.classList.remove("transform-plus-16");
  };

  const closeMenu = () => {
    sideMenuRef.current.classList.add("transform-plus-16");
    sideMenuRef.current.classList.remove("transform-minus-16");
  };

  useEffect(() => {
    const handleScroll = () => setIsScroll(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div>
      {/* background image */}
      <div className="fixed top-0 right-0 w-11/12 -z-10 translate-y-[-80%] dark:hidden">
        <Image
          src={assets.header_bg_color}
          alt="header background"
          className="w-full"
        />
      </div>

      <nav
        className={`w-full fixed px-5 lg:px-8 xl:px-[8%] py-4 flex items-center justify-between z-50 transition-all duration-300 ${
          isScroll
            ? "bg-white bg-opacity-50 backdrop-blur-lg shadow-md dark:bg-darkTheme dark:shadow-white/20"
            : ""
        }`}
      >
        {/* ✅ Logo link */}
        <Link href="/#top" scroll={false}>
          <h1 className="cursor-pointer mr-14 text-xl font-bold">
            Oussama<span className="text-4xl text-red-600">.</span>
          </h1>
        </Link>

        {/* ✅ Desktop menu */}
        <ul
          className={`hidden md:flex items-center gap-6 lg:gap-8 rounded-full px-12 py-3 transition-all duration-300 ${
            isScroll
              ? ""
              : "bg-white shadow-sm bg-opacity-50 dark:border dark:border-white/50 dark:bg-transparent"
          }`}
        >
          <li>
            <Link href="/#top" className="font-Ovo">
              Home
            </Link>
          </li>
          <li>
            <Link href="/#about" className="font-Ovo">
              About me
            </Link>
          </li>
          <li>
            <Link href="/#services" className="font-Ovo">
              Services
            </Link>
          </li>
          <li>
            <Link href="/#work" className="font-Ovo">
              My Work
            </Link>
          </li>
          <li>
            <Link href="/#contact" className="font-Ovo">
              Contact me
            </Link>
          </li>
        </ul>

        {/* Right-side buttons */}
        <div className="flex items-center gap-4">
          {/* Dark mode toggle */}
          <button onClick={() => setIsDarkMode((prev) => !prev)}>
            <Image
              src={isDarkMode ? assets.sun_icon : assets.moon_icon}
              className="w-6 cursor-pointer"
              alt="theme toggle"
            />
          </button>

          {/* Contact button */}
          <Link
            href="/#contact"
            scroll={false}
            className="hidden lg:flex items-center gap-3 px-10 py-2.5 border border-gray-500 rounded-full ml-4 font-Ovo dark:border-white/50"
          >
            Contact
            <Image
              src={isDarkMode ? assets.arrow_icon_dark : assets.arrow_icon}
              className="w-3"
              alt="arrow icon"
            />
          </Link>

          {/* Mobile menu button */}
          <button className="block md:hidden ml-3" onClick={openMenu}>
            <Image
              src={isDarkMode ? assets.menu_white : assets.menu_black}
              className="w-6 cursor-pointer"
              alt="menu icon"
            />
          </button>
        </div>

        {/* ✅ Mobile menu */}
        <ul
          ref={sideMenuRef}
          className="flex md:hidden flex-col gap-4 py-20 px-10 fixed -right-64 top-0 bottom-0 w-64 z-50 h-screen bg-rose-50 transition duration-500 dark:bg-darkHover dark:text-white"
        >
          {/* close button */}
          <div className="absolute top-5 right-5" onClick={closeMenu}>
            <Image
              src={isDarkMode ? assets.close_white : assets.close_black}
              alt="close"
              className="w-5 cursor-pointer"
            />
          </div>

          <li>
            <Link
              href="/#top"
              scroll={false}
              className="font-Ovo"
              onClick={closeMenu}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              href="/#about"
              scroll={false}
              className="font-Ovo"
              onClick={closeMenu}
            >
              About me
            </Link>
          </li>
          <li>
            <Link
              href="/#services"
              scroll={false}
              className="font-Ovo"
              onClick={closeMenu}
            >
              Services
            </Link>
          </li>
          <li>
            <Link
              href="/#work"
              scroll={false}
              className="font-Ovo"
              onClick={closeMenu}
            >
              My Work
            </Link>
          </li>
          <li>
            <Link
              href="/#contact"
              scroll={false}
              className="font-Ovo"
              onClick={closeMenu}
            >
              Contact me
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Navbar;
