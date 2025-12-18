"use client";

import Image from "next/image";
import Link from "next/link";
import { IoChevronDown } from "react-icons/io5";

const navItems = [
  { label: "Home", href: "/", isActive: true },
  { label: "Our Courses", href: "/courses" },
  { label: "IQBiz", hasDropdown: true },
  { label: "Company", hasDropdown: true },
  { label: "What is CPD?", href: "/cpd" },
];

const Navbar = () => {
  return (
    <header className="w-full bg-white shadow-sm">
      <div className="mx-auto flex max-container items-center justify-between px-6 py-4">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/assets/logo.png" 
            alt="IQCA Board"
            width={40}
            height={10}
            priority
          />
        </Link>

       

        {/* Login Button */}
        <div className="flex gap-8 items-center">
          <nav className="hidden md:flex text-base items-center font-semibold gap-10  text-[#1E2A5A]">
            {navItems.map((item, index) => (
              item.hasDropdown ? (
                <div 
                  key={index} 
                  className="flex items-center gap-1  cursor-pointer hover:text-[#B28B36] transition"
                >
                  <span>{item.label}</span>
                  <IoChevronDown className="text-xs" />
                </div>
              ) : (
                <Link 
                  key={index} 
                  href={item.href!} 
                  className={item.isActive ? "text-[#B28B36]" : "hover:text-[#B28B36] transition"}
                >
                  {item.label}
                </Link>
              )
            ))}
          </nav>
          <button className="flex items-center gap-2 rounded-full bg-[#B28B36] px-6 py-2 text-base font-semibold text-white hover:bg-[#9c7730] transition">
            Login
            <IoChevronDown className="text-xs" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
