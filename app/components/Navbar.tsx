"use client";

import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { MobileMenu } from "./ui/MobileMenu";
import { NavLink, navItems } from "./ui/Navlinks";

const Navbar = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Hide on scroll down, show on scroll up; solid background once scrolled
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (Math.abs(y - lastY) > 8) {
        setHidden(y > lastY && y > 200);
        lastY = y;
      }
      ticking = false;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isHidden = hidden && !isMobileOpen;

  return (
    <>
      <header
        className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl px-6 py-3 gap-20 rounded-full text-white/60 backdrop-blur-md border flex justify-between items-center transition-[translate,background-color,border-color,box-shadow] duration-500 ease-out ${
          isHidden ? "-translate-y-[160%]" : "translate-y-0"
        } ${
          scrolled
            ? "bg-black/60 border-white/10 shadow-lg shadow-black/40"
            : "bg-transparent border-gray-100/20"
        }`}
      >
        <a href="#home" className="font-semibold text-2xl text-white flex items-center gap-2">
          ZeezFitHub
        </a>

        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <NavLink key={item.href} href={item.href}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex gap-4">
          <a
            href="#vision"
            className="rounded-full bg-transparent shadow-lg shadow-black/40 font-semibold backdrop-blur-md py-2 px-6 flex items-center justify-center gap-2 hover:bg-white hover:text-black transition-colors duration-300"
          >
            About us
          </a>
          <button className="rounded-full text-black/80 font-semibold bg-white py-2 px-6 flex items-center justify-center gap-2 hover:bg-black/50 hover:text-white transition-colors duration-300 active:scale-95">
            Sign up
          </button>
        </div>

        <button
          className="md:hidden"
          aria-label="Open menu"
          aria-expanded={isMobileOpen}
          onClick={() => setIsMobileOpen(true)}
        >
          <Menu className="w-6 h-6" />
        </button>
      </header>

      <MobileMenu isOpen={isMobileOpen} onClose={() => setIsMobileOpen(false)} />
    </>
  );
};

export default Navbar;
