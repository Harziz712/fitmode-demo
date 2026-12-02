import React from 'react';

type Props = React.HTMLAttributes<HTMLDivElement> & {
  children: React.ReactNode;
  rounded?: string; // e.g., "rounded-xl", "rounded-2xl"
};

const GradientBorderWrapper = React.forwardRef<HTMLDivElement, Props>(
  ({ children, className = '', rounded = '', ...rest }, ref) => {
    return (
      <div
        ref={ref}
        {...rest}
        // Only `translate` and `box-shadow` transition here. A blanket
        // `transition-all` would also ease opacity/transform and fight GSAP.
        className={`relative overflow-hidden group cursor-pointer border border-neutral-700 bg-gradient-to-br from-neutral-800 to-neutral-900 shadow-md transition-[translate,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-500/10 focus-visible:outline-2 focus-visible:outline-cyan-400 ${rounded} ${className}`}
      >
        {/* Gradient border effect */}
        <span
          className={`pointer-events-none absolute inset-0 ${rounded} p-[2px] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 z-10`}
          aria-hidden="true"
          style={{
            background: 'linear-gradient(to right, #22d3ee, #06b6d4)',
            WebkitMask:
              'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
        />

        {children}
      </div>
    );
  }
);
GradientBorderWrapper.displayName = 'GradientBorderWrapper';

export default GradientBorderWrapper;
