"use client";

import React, { useState } from "react";
import Link from "next/link";

const Navbar = () => {
  const [isSocialsOpen, setIsSocialsOpen] = useState(false);
  const timeoutRef = React.useRef(null);

  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setIsSocialsOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsSocialsOpen(false);
    }, 300); // 300ms delay
  };

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-7xl z-50 mix-blend-difference text-white">
      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-6 py-4 flex items-center justify-between shadow-2xl relative">
        {/* Left Side: Logo & Brand */}
        <div className="flex items-center gap-3">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="opacity-90"
          >
            <path
              d="M7 16C7 16 3 12 3 8C3 5.23858 5.23858 3 8 3C10.7614 3 13 5.23858 13 8"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M17 8C17 8 21 12 21 16C21 18.7614 18.7614 21 16 21C13.2386 21 11 18.7614 11 16"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <ellipse
              cx="12"
              cy="12"
              rx="3"
              ry="2"
              stroke="white"
              strokeWidth="2"
            />
          </svg>
          <span className="font-medium text-lg tracking-wide text-gray-100">
            scroll-itUp
          </span>
        </div>

        {/* Right Side: Links */}
        <div className="flex items-center gap-8 relative">
          <Link
            href="#"
            className="text-sm font-medium text-gray-300 hover:text-white transition-colors tracking-wide uppercase"
          >
            Home
          </Link>
          <Link
            href="#"
            className="text-sm font-medium text-gray-300 hover:text-white transition-colors tracking-wide uppercase"
          >
            Work
          </Link>
          <Link
            href="https://cli-portfolio-one.vercel.app/"
            className="text-sm font-medium text-gray-300 hover:text-white transition-colors tracking-wide uppercase"
          >
            Experiments
          </Link>
          <div
            className="relative"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <button className="text-sm font-medium text-gray-300 hover:text-white transition-colors tracking-wide uppercase focus:outline-none py-2">
              Socials
            </button>

            {/* Socials Popup */}
            {isSocialsOpen && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48 bg-black/90 backdrop-blur-xl border border-white/10 rounded-xl p-2 flex flex-col gap-1 shadow-2xl animate-in fade-in zoom-in-95 duration-200 z-50">
                <span className="text-[10px] text-white/40 uppercase tracking-widest font-semibold px-2 py-1">
                  Connect
                </span>
                <a
                  href="https://x.com/srrijjan"
                  className="flex items-center gap-3 text-sm text-gray-300 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-lg group"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="text-white group-hover:scale-110 transition-transform"
                  >
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zl-1.161 1.596-9.15-12.067H10.1l6.195 8.163 1.161 1.597 7.7 10.158H20.5z" />
                  </svg>
                  X
                </a>
                <a
                  href="https://www.instagram.com/srrijjan?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                  className="flex items-center gap-3 text-sm text-gray-300 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-lg group"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-pink-500 group-hover:scale-110 transition-transform"
                  >
                    <rect
                      x="2"
                      y="2"
                      width="20"
                      height="20"
                      rx="5"
                      ry="5"
                    ></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                  Instagram
                </a>
                <a
                  href="https://www.linkedin.com/in/srijan-verma-515b4626b?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BJEGwSY2URIiv2NHfBJ51%2BQ%3D%3D"
                  className="flex items-center gap-3 text-sm text-gray-300 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-lg group"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-blue-600 group-hover:scale-110 transition-transform"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                  LinkedIn
                </a>
                <a
                  href="#"
                  className="flex items-center gap-3 text-sm text-gray-300 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-lg group"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-white group-hover:scale-110 transition-transform"
                  >
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                  </svg>
                  GitHub
                </a>
                <a
                  href="https://profile.indeed.com/p/srijanv-dthxjx3"
                  className="flex items-center gap-3 text-sm text-gray-300 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-lg group"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-blue-400 group-hover:scale-110 transition-transform"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="16" x2="12" y2="12" />
                    <line x1="12" y1="8" x2="12.01" y2="8" />
                  </svg>
                  Indeed
                </a>
                <a
                  href="#"
                  className="flex items-center gap-3 text-sm text-gray-300 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-lg group"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-yellow-400 group-hover:scale-110 transition-transform"
                  >
                    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
                  </svg>
                  Naukri
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
