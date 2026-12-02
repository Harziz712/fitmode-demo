type NavLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
};

// Sections that actually exist on the page
export const navItems = [
  { href: "#home", label: "Home" },
  { href: "#vision", label: "Vision" },
  { href: "#corevalues", label: "Values" },
  { href: "#story", label: "Story" },
  { href: "#team", label: "Team" },
];

// A plain <a> so ScrollEffects can smooth-scroll it (next/link would take over the click)
export const NavLink = ({ href, children, className = "", onClick }: NavLinkProps) => (
  <a
    href={href}
    onClick={onClick}
    className={`relative w-fit text-md font-medium transition-colors duration-300 hover:text-white after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100 ${className}`}
  >
    {children}
  </a>
);
