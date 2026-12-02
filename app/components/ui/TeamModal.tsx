'use client';

import { useEffect, useRef, useState } from "react";
import { X, Linkedin, Instagram } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "../../lib/gsap";
import { teamMembers } from "../../data/data";

type Member = (typeof teamMembers)[number];

type ModalProps = {
  member: Member | null;
  isOpen: boolean;
  onClose: () => void;
};

export const TeamModal = ({ member, isOpen, onClose }: ModalProps) => {
  const backdropRef = useRef<HTMLDivElement>(null);
  // Keep the modal (and the last member) on screen while it animates out
  const [mounted, setMounted] = useState(false);
  const [current, setCurrent] = useState<Member | null>(member);

  useEffect(() => {
    if (isOpen) {
      setMounted(true);
      setCurrent(member);
    }
  }, [isOpen, member]);

  // Escape to close + lock page scroll while open
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  useGSAP(
    () => {
      const backdrop = backdropRef.current;
      if (!mounted || !backdrop) return;
      const panel = backdrop.querySelector<HTMLElement>("[data-panel]");
      const d = prefersReducedMotion() ? 0 : 1;

      if (isOpen) {
        gsap.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.3 * d, ease: "power2.out", overwrite: true });
        gsap.fromTo(
          panel,
          { opacity: 0, y: 40, scale: 0.94 },
          { opacity: 1, y: 0, scale: 1, duration: 0.5 * d, ease: "back.out(1.4)", overwrite: true }
        );
        panel?.focus();
      } else {
        gsap.to(panel, { opacity: 0, y: 20, scale: 0.96, duration: 0.2 * d, ease: "power2.in", overwrite: true });
        gsap.to(backdrop, {
          opacity: 0,
          duration: 0.25 * d,
          ease: "power2.in",
          overwrite: true,
          onComplete: () => setMounted(false),
        });
      }
    },
    { dependencies: [isOpen, mounted] }
  );

  if (!mounted || !current) return null;

  return (
    <div
      ref={backdropRef}
      onClick={onClose}
      className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-6"
    >
      <div
        data-panel
        role="dialog"
        aria-modal="true"
        aria-label={current.name}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="bg-neutral-900 rounded-xl w-[350px] max-w-md p-6 text-white relative outline-none shadow-2xl shadow-cyan-500/10 border border-neutral-800"
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 rounded-full p-1 text-neutral-400 hover:text-white hover:bg-white/10 hover:rotate-90 transition duration-300"
        >
          <X size={20} />
        </button>
        <img src={current.image} alt={current.name} className="w-full h-64 object-cover bg-bottom rounded-lg mb-4" />
        <h2 className="text-2xl font-bold">{current.name}</h2>
        <p className="text-sm text-neutral-400 mb-2">{current.role}</p>
        <p className="text-sm mb-4">{current.bio}</p>
        <div className="flex gap-4">
          {Object.entries(current.socials).map(([key, url]) => (
            <a key={key} href={(url as string) ?? "#"} target="_blank" rel="noopener noreferrer" aria-label={key}>
              <span className="text-white text-xl hover:text-green-400 transition-colors">
                {key === 'twitter' ? <X size={20} /> : key === 'linkedin' ? <Linkedin size={20} /> : <Instagram size={20} />}
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};
