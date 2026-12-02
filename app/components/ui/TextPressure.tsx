import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../../lib/gsap';

interface TextPressureProps {
    text?: string;
    fontFamily?: string;
    fontUrl?: string;
    width?: boolean;
    weight?: boolean;
    italic?: boolean;
    alpha?: boolean;
    flex?: boolean;
    stroke?: boolean;
    scale?: boolean;
    textColor?: string;
    strokeColor?: string;
    strokeWidth?: number;
    className?: string;
    minFontSize?: number;
}

const TextPressure: React.FC<TextPressureProps> = ({
    text = 'Compressa',
    fontFamily = 'Compressa VF',
    fontUrl = 'https://res.cloudinary.com/dr6lvwubh/raw/upload/v1529908256/CompressaPRO-GX.woff2',
    width = true,
    weight = true,
    italic = true,
    alpha = false,
    flex = true,
    stroke = false,
    scale = false,
    textColor = '#FFFFFF',
    strokeColor = '#FF0000',
    strokeWidth = 2,
    className = '',
    minFontSize = 10,
}) => {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const titleRef = useRef<HTMLDivElement | null>(null);
    const spansRef = useRef<(HTMLSpanElement | null)[]>([]);

    const mouseRef = useRef({ x: 0, y: 0 });
    const cursorRef = useRef({ x: 0, y: 0 });

    const [fontSize, setFontSize] = useState(minFontSize);
    const [scaleY, setScaleY] = useState(1);
    const [lineHeight, setLineHeight] = useState(1);

    const chars = text.split('');

    const dist = (a: { x: number; y: number }, b: { x: number; y: number }) => {
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        return Math.sqrt(dx * dx + dy * dy);
    };

    const setSize = () => {
        if (!containerRef.current || !titleRef.current) return;

        const { width: containerW, height: containerH } = containerRef.current.getBoundingClientRect();

        let newFontSize = containerW / (chars.length / 2);
        newFontSize = Math.max(newFontSize, minFontSize);

        setFontSize(newFontSize);
        setScaleY(1);
        setLineHeight(1);

        requestAnimationFrame(() => {
            if (!titleRef.current) return;
            const textRect = titleRef.current.getBoundingClientRect();

            if (scale && textRect.height > 0) {
                const yRatio = containerH / textRect.height;
                setScaleY(yRatio);
                setLineHeight(yRatio);
            }
        });
    };

    useEffect(() => {
        setSize();
        window.addEventListener('resize', setSize);
        return () => window.removeEventListener('resize', setSize);
    }, [scale, text]);

    /*
     * The pressure effect. The old version ran a requestAnimationFrame loop
     * forever (even off screen) and read every letter's layout 60 times a
     * second. Now the loop only runs while the eased cursor is still moving
     * AND the title is on screen, then goes idle until the next mouse/scroll.
     */
    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        let rafId = 0;
        let running = false;
        let visible = true;
        const reduceMotion = prefersReducedMotion();

        const update = () => {
            const title = titleRef.current;
            if (!title) return;
            const maxDist = title.getBoundingClientRect().width / 2;

            spansRef.current.forEach((span) => {
                if (!span) return;
                const rect = span.getBoundingClientRect();
                const charCenter = { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 };
                const d = dist(mouseRef.current, charCenter);

                const getAttr = (distance: number, minVal: number, maxVal: number) => {
                    const val = maxVal - Math.abs((maxVal * distance) / maxDist);
                    return Math.max(minVal, val + minVal);
                };

                const wdth = width ? Math.floor(getAttr(d, 5, 200)) : 100;
                const wght = weight ? Math.floor(getAttr(d, 100, 900)) : 400;
                const italVal = italic ? getAttr(d, 0, 1).toFixed(2) : '0';
                const alphaVal = alpha ? getAttr(d, 0, 1).toFixed(2) : '1';

                span.style.opacity = alphaVal;
                span.style.fontVariationSettings = `'wght' ${wght}, 'wdth' ${wdth}, 'ital' ${italVal}`;
            });
        };

        const tick = () => {
            const m = mouseRef.current;
            const c = cursorRef.current;
            m.x += (c.x - m.x) / 15;
            m.y += (c.y - m.y) / 15;
            update();

            if (Math.abs(c.x - m.x) < 0.5 && Math.abs(c.y - m.y) < 0.5) {
                running = false; // settled: go idle
                return;
            }
            rafId = requestAnimationFrame(tick);
        };

        const start = () => {
            if (reduceMotion) {
                update();
                return;
            }
            if (running || !visible) return;
            running = true;
            rafId = requestAnimationFrame(tick);
        };

        const handleMouseMove = (e: MouseEvent) => {
            cursorRef.current.x = e.clientX;
            cursorRef.current.y = e.clientY;
            start();
        };
        const handleTouchMove = (e: TouchEvent) => {
            const t = e.touches[0];
            if (!t) return;
            cursorRef.current.x = t.clientX;
            cursorRef.current.y = t.clientY;
            start();
        };

        // Start from the centre of the word
        const { left, top, width: w, height: h } = container.getBoundingClientRect();
        mouseRef.current = { x: left + w / 2, y: top + h / 2 };
        cursorRef.current = { ...mouseRef.current };

        const observer = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            if (!visible) {
                cancelAnimationFrame(rafId);
                running = false;
            } else {
                start();
            }
        });
        observer.observe(container);

        window.addEventListener('mousemove', handleMouseMove, { passive: true });
        // passive: a non-passive touchmove listener on window blocks scrolling on phones
        window.addEventListener('touchmove', handleTouchMove, { passive: true });
        // letters move on screen when the page scrolls, so re-settle then too
        window.addEventListener('scroll', start, { passive: true });
        window.addEventListener('resize', start);
        document.fonts?.ready.then(start);
        start();

        return () => {
            cancelAnimationFrame(rafId);
            observer.disconnect();
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('touchmove', handleTouchMove);
            window.removeEventListener('scroll', start);
            window.removeEventListener('resize', start);
        };
    }, [width, weight, italic, alpha, chars.length]);

    return (
        <div
            ref={containerRef}
            className="relative w-full h-full overflow-hidden bg-transparent"
        >
            <style>{`
        @font-face {
          font-family: '${fontFamily}';
          src: url('${fontUrl}');
          font-style: normal;
        }
        .stroke span {
          position: relative;
          color: ${textColor};
        }
        .stroke span::after {
          content: attr(data-char);
          position: absolute;
          left: 0;
          top: 0;
          color: transparent;
          z-index: -1;
          -webkit-text-stroke-width: ${strokeWidth}px;
          -webkit-text-stroke-color: ${strokeColor};
        }
      `}</style>

            {/* A div, not an h1: this sits inside the hero's h1 and headings can't nest */}
            <div
                ref={titleRef}
                className={`text-pressure-title ${className} ${flex ? 'flex justify-between' : ''
                    } ${stroke ? 'stroke' : ''} uppercase text-center`}
                style={{
                    fontFamily,
                    fontSize: fontSize,
                    lineHeight,
                    transform: `scale(1, ${scaleY})`,
                    transformOrigin: 'center top',
                    margin: 0,
                    fontWeight: 100,
                    color: stroke ? undefined : textColor,
                }}
            >
                {chars.map((char, i) => (
                    <span
                        key={i}
                        ref={(el) => { spansRef.current[i] = el; }}
                        data-char={char}
                        className="inline-block"
                    >
                        {char}
                    </span>
                ))}
            </div>
        </div>
    );
};

export default TextPressure;
