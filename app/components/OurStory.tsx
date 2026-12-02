'use client';

import { useRef } from 'react';
import { ourStoryData } from '../data/data';
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap';

/*
 * Horizontal timeline, pinned while you scroll.
 *
 * Layout maths: every card is the same width and the track has side padding
 * of (100vw - cardWidth) / 2, so the first card starts centred and the last
 * card ends centred. That makes the scroll distance exactly
 * (cards - 1) * (cardWidth + gap), and snapping to 1 / (cards - 1) lands
 * each card dead centre.
 */
const OurStory = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track || prefersReducedMotion()) return;

      const cards = gsap.utils.toArray<HTMLElement>('.story-card', track);
      if (cards.length < 2) return;

      // Start state set here (not with Tailwind's scale-x-*, which uses the
      // separate CSS `scale` property and would fight GSAP's transform)
      gsap.set('.story-progress-total', { scaleX: 0 });

      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);

      // One tween moves the whole track; the section stays pinned meanwhile
      const scrollTween = gsap.to(track, {
        x: () => -distance(),
        ease: 'none', // required for containerAnimation below
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => '+=' + distance(),
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true, // recalculates on resize / orientation change
          anticipatePin: 1,
          snap: {
            snapTo: 1 / (cards.length - 1),
            duration: { min: 0.2, max: 0.6 },
            delay: 0.05,
            ease: 'power1.inOut',
            inertia: false, // a fast fling snaps to the nearest card instead of flying to the end
          },
          onUpdate: (self) => gsap.set('.story-progress-total', { scaleX: self.progress }),
        },
      });

      cards.forEach((card) => {
        // Centred card is full size and bright; neighbours shrink and dim
        gsap
          .timeline({
            scrollTrigger: {
              trigger: card,
              containerAnimation: scrollTween,
              start: 'left right',
              end: 'right left',
              scrub: true,
            },
          })
          .fromTo(card, { scale: 0.88, opacity: 0.45 }, { scale: 1, opacity: 1, ease: 'none' })
          .to(card, { scale: 0.88, opacity: 0.45, ease: 'none' });

        // Per-card bar fills as the card slides into the centre
        const bar = card.querySelector('.story-progress');
        if (bar) {
          gsap.fromTo(
            bar,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                containerAnimation: scrollTween,
                start: 'left 90%',
                end: 'center center',
                scrub: true,
              },
            }
          );
        }
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden bg-black text-white border-t border-b border-neutral-600 flex flex-col justify-center text-center"
    >
      <div className="mb-8 md:mb-12 px-6">
        <h2 className="text-3xl font-semibold relative z-10">Our Story</h2>
        {/* Overall progress through the timeline */}
        <div className="mx-auto mt-4 h-1 w-40 rounded-full bg-neutral-800 overflow-hidden motion-reduce:hidden">
          <div className="story-progress-total h-full w-full origin-left rounded-full bg-gradient-to-r from-green-400 to-cyan-400" />
        </div>
      </div>

      {/* Reduced motion: no pinning, just a native swipeable row */}
      <div className="w-full motion-reduce:overflow-x-auto motion-reduce:snap-x motion-reduce:snap-mandatory">
        <div
          ref={trackRef}
          className="flex w-max items-center gap-6 md:gap-16 px-[10vw] md:px-[20vw] will-change-transform"
        >
          {ourStoryData.map((item) => (
            <article
              key={item.year}
              className="story-card relative shrink-0 w-[80vw] md:w-[60vw] h-[55vh] max-h-[500px] min-h-[340px] overflow-hidden rounded-[40px] md:rounded-[50px] border border-gray-100/20 shadow-lg shadow-neutral-500/20 bg-[url(/gymhouse.jpg)] bg-cover bg-center bg-no-repeat motion-reduce:snap-center"
            >
              <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-black/10" />
              <div className="relative h-full flex flex-col justify-center items-start text-left px-6 md:px-10">
                <h3 className="text-6xl md:text-8xl font-digital mb-4">{item.year}</h3>

                {/* Scroll-bound progress bar (scaleX is far cheaper to animate than width) */}
                <div className="w-full h-2 bg-neutral-800 rounded-full overflow-hidden mb-6">
                  <div className="story-progress h-full w-full origin-left rounded-full bg-gradient-to-r from-green-400 to-cyan-400" />
                </div>

                <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                <p className="text-gray-300 max-w-xl">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurStory;
