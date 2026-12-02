'use client';

import { Instagram, Linkedin, X } from 'lucide-react';
import GradientBorderWrapper from './GradientBorderWrapper';

type Props = {
  member: {
    name: string;
    role: string;
    image: string;
    socials: Record<string, string>;
  };
  onClick: () => void;
};

// The scroll-in animation is handled once for the whole grid in OurTeam (useReveal)
export const TeamMemberCard = ({ member, onClick }: Props) => {
  return (
    <GradientBorderWrapper
      data-reveal
      role="button"
      tabIndex={0}
      aria-label={`View ${member.name}'s profile`}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      className="w-[300px] h-[420px] md:h-[420px] md:w-full relative group"
      rounded="rounded-xl"
    >
      {/* Image: grey and dim until hovered, then full colour with a slow zoom */}
      <img
        src={member.image}
        alt={member.name}
        loading="lazy"
        className="w-full h-full object-cover rounded-xl opacity-50 grayscale transition duration-700 ease-out group-hover:opacity-100 group-hover:grayscale-0 group-hover:scale-105 group-focus-visible:opacity-100 group-focus-visible:grayscale-0"
      />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

      {/* Name and Role */}
      <div className="p-4 z-20 absolute bottom-0 left-0 right-0 transition-transform duration-500 ease-out group-hover:-translate-y-1">
        <h3 className="text-lg font-semibold">{member.name}</h3>
        <p className="text-sm text-neutral-400">{member.role}</p>
      </div>

      {/* Social Icons */}
      <div className="absolute top-4 right-4 flex gap-2 opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition duration-300 justify-center items-center py-2 px-4 rounded-md bg-white/20 backdrop-blur-lg shadow-lg z-20 sm:static sm:opacity-100 sm:translate-y-0 sm:bg-white/10 sm:backdrop-blur-none sm:shadow-none sm:p-2 sm:mt-2">
        {Object.entries(member.socials).map(([key, url]) => (
          <a
            key={key}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={key}
            // Don't open the profile modal when clicking a social link
            onClick={(e) => e.stopPropagation()}
          >
            <span className="text-white text-sm hover:text-green-400 transition-colors text-center flex items-center justify-center">
              {key === 'twitter' ? (
                <X size={20} />
              ) : key === 'linkedin' ? (
                <Linkedin size={20} />
              ) : (
                <Instagram size={20} />
              )}
            </span>
          </a>
        ))}
      </div>
    </GradientBorderWrapper>
  );
};
