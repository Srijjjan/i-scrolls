"use client";

import React from "react";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="w-full bg-[#050a14] text-white pt-20 pb-5 px-4 md:px-10 overflow-hidden relative border-t border-white/5 z-50">
      {/* Top Section - 3 Columns */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-24 max-w-[1920px] mx-auto">
        {/* Col 1: Brand Info */}
        <div className="md:col-span-1 flex flex-col gap-6">
          <h3 className="text-sm font-bold opacity-60 uppercase tracking-widest">
            NEXO
          </h3>
          <p className="text-sm opacity-60 leading-relaxed uppercase max-w-xs">
            Bangalore, Karnataka <br />
            indra Nagar <br />
            India 
          </p>
        </div>

        {/* Col 2: Navigation (Spans 2 cols on md) */}
        <div className="md:col-span-2">
          <h3 className="text-sm font-bold opacity-60 uppercase tracking-widest mb-6">
            Navigation
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-3">
            {[
              "Home",
              "Innovations",
              "Company",
              "News",
              "Collections",
              "Applications",
              "Download",
              "FAQ",
              "Projects",
              "Showroom",
              "Contact",
            ].map((item) => (
              <Link
                key={item}
                href="#"
                className="text-2xl md:text-3xl font-bold uppercase tracking-tight hover:text-white/70 transition-colors"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>

        {/* Col 3: Follow */}
        <div className="md:col-span-1 flex flex-col md:items-end">
          <div className="text-left md:text-right">
            <h3 className="text-sm font-bold opacity-60 uppercase tracking-widest mb-6">
              Follow
            </h3>
            <div className="flex flex-col gap-2">
              {[
                "Facebook",
                "Pinterest",
                "Instagram",
                "LinkedIn",
                "YouTube",
                "Twitter/X",
              ].map((social) => (
                <Link
                  key={social}
                  href="#"
                  className="text-sm font-medium uppercase tracking-wider hover:underline opacity-80 hover:opacity-100"
                >
                  {social}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Middle Section - Massive Text */}
      <div className="w-full flex justify-center items-center py-10 md:py-20 border-t border-white/10 border-b border-white/10 mb-5">
        <h1 className="text-[12vw] leading-[0.8] font-black uppercase tracking-tighter text-center select-none mix-blend-overlay opacity-50">
          SRRIJJAN<span className="opacity-70">VERMA</span>
        </h1>
      </div>

      {/* Bottom Section - Copyright & Legal */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] md:text-xs uppercase font-medium opacity-50 max-w-[1920px] mx-auto border border-white/20 rounded-full px-6 py-3">
        <div className="flex items-center gap-4">
          <span className="bg-white/10 px-2 py-1 rounded">
            &copy; 2026 Integrated Bio
          </span>
          <span className="hidden md:inline-block">
            VAT 01411010356 — Cap Soc € 27.253.397,00 I.V.
          </span>
        </div>
        <div className="flex gap-6">
          <Link href="#" className="hover:text-white transition-colors">
            Legal
          </Link>
          <Link href="#" className="hover:text-white transition-colors">
            Privacy
          </Link>
          <Link href="#" className="hover:text-white transition-colors">
            Cookies
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
