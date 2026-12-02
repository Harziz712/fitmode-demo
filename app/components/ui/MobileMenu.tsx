"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "../../lib/gsap";
import { NavLink, navItems } from "./Navlinks";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

export const MobileMenu = ({ isOpen, onClose }: Props) => {
  const menuRef = useRef<HTMLDivElement>(null);
  // Stay mounted while the close animation plays
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (isOpen) setMounted(true);
  }, [isOpen]);

  // Close with Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  useGSAP(
    () => {
      const el = menuRef.current;
      if (!mounted || !el) return;
      const d = prefersReducedMotion() ? 0 : 1;
      const items = el.querySelectorAll("[data-menu-item]");

      if (isOpen) {
        gsap
          .timeline()
          .fromTo(
            el,
            { opacity: 0, y: -16, scale: 0.97 },
            { opacity: 1, y: 0, scale: 1, duration: 0.35 * d, ease: "power3.out", overwrite: true }
          )
          .fromTo(
            items,
            { opacity: 0, y: -8 },
            { opacity: 1, y: 0, duration: 0.3 * d, stagger: 0.05 * d, ease: "power2.out" },
            "-=0.15"
          );
      } else {
        gsap.to(el, {
          opacity: 0,
          y: -12,
          scale: 0.97,
          duration: 0.25 * d,
          ease: "power2.in",
          overwrite: true,
          onComplete: () => setMounted(false),
        });
      }
    },
    { dependencies: [isOpen, mounted] }
  );

  if (!mounted) return null;

  return (
    <div
      ref={menuRef}
      className="fixed inset-x-3 top-3 z-[99] rounded-3xl text-white/60 bg-black/80 border-2 border-gray-800 backdrop-blur-md p-6 origin-top"
    >
      <div className="flex justify-between items-start mb-10">
        <span className="font-bold text-xl text-white">ZeezFitHub</span>
        <button onClick={onClose} aria-label="Close menu">
          <X className="w-6 h-6" />
        </button>
      </div>

      <nav className="flex flex-col gap-6">
        {navItems.map((item) => (
          <div data-menu-item key={item.href}>
            <NavLink href={item.href} onClick={onClose}>
              {item.label}
            </NavLink>
          </div>
        ))}

        <div data-menu-item className="grid gap-4 pt-2">
          <a
            href="#vision"
            onClick={onClose}
            className="rounded-full border border-gray-100/20 font-semibold py-2 px-6 flex items-center justify-center gap-2 hover:bg-white hover:text-black transition-colors duration-300"
          >
            About us
          </a>
          <button className="rounded-full text-black/80 font-semibold bg-white py-2 px-6 flex items-center justify-center gap-2 hover:bg-black/50 hover:text-white transition-colors duration-300 active:scale-95">
            Sign up
          </button>
        </div>
      </nav>
    </div>
  );
};
