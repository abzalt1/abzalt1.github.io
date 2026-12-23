'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { Shot } from '@/data/projects';
import { useLocale } from '@/i18n/LocaleProvider';
import { isCalm, onceVisible } from './motion';

interface ProjectGalleryProps {
    shots: Shot[];
    // Project name, used in the screenshots' alt text.
    name: string;
    demoData?: boolean;
    // Row of buttons with screen names (case pages).
    tabs?: boolean;
    // The gallery visible on load fetches its first screenshot eagerly.
    priority?: boolean;
    // Text sits to the left of the stack on wide screens (project cards on the home page).
    side?: boolean;
    onOpen: (index: number) => void;
}

// How the sheets lie by depth: the top one straight, the edges of the next three peek out.
const POSES = ['none', 'translate(3px,7px) rotate(.9deg)', 'translate(-3px,12px) rotate(-1.1deg)', 'translate(2px,19px) rotate(.4deg)'];
const VISIBLE = POSES.length;
const pose = (depth: number) => POSES[Math.min(depth, VISIBLE - 1)];
const OUT = 'translateX(-108%) rotate(-5deg)';
const OUT_RIGHT = 'translateX(108%) rotate(5deg)';
const SWIPE = 50;

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const Arrow = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>;

// A stack of screenshots. Forward: the top one slides out and goes to the bottom. Back: the bottom one returns to the top.
export default function ProjectGallery({ shots, name, demoData = false, tabs = false, priority = false, side = false, onOpen }: ProjectGalleryProps) {
    const { t } = useLocale();
    const n = shots.length;
    const [index, setIndex] = useState(0);
    // Only the first screenshot is in the page at once; the rest load when the gallery gets close.
    const [near, setNear] = useState(false);
    const root = useRef<HTMLDivElement>(null);
    const pile = useRef<HTMLButtonElement>(null);
    const tabRow = useRef<HTMLDivElement>(null);
    const top = useRef(0);
    const running = useRef<Animation | null>(null);
    const drag = useRef({ x: 0, y: 0, dx: 0, active: false, moved: false });

    // With text on the left the sheets leave to the right, so they never cover the text or the arrows
    const beside = useCallback(() => side && window.matchMedia('(width >= 961px)').matches, [side]);

    const layers = () => [...pile.current!.children] as HTMLImageElement[];

    // Transforms and stacking are set by hand, not through React: drags and animations change them every frame.
    const settle = useCallback(() => {
        layers().forEach((img, i) => {
            const depth = (i - top.current + n) % n;
            img.style.transform = '';
            img.style.transition = '';
            img.style.setProperty('--pose', pose(depth));
            img.style.zIndex = String(n - depth);
            img.style.visibility = depth < VISIBLE ? 'visible' : 'hidden';
        });
    }, [n]);

    const stop = () => {
        running.current?.cancel();
        running.current = null;
    };

    const animate = useCallback((img: HTMLElement, frames: Keyframe[], options: KeyframeAnimationOptions) => {
        const animation = img.animate(frames.map((f) => ({ visibility: 'visible', ...f })), options);
        running.current = animation;
        animation.onfinish = () => { if (running.current === animation) running.current = null; };
    }, []);

    // `from` is the transform the finger left the sheet at.
    const show = (next: number, forward: boolean, from?: string) => {
        const target = (next + n) % n;
        const previous = top.current;
        if (target === previous) return;
        stop();
        const img = layers()[forward ? previous : target];
        const oldDepth = (target - previous + n) % n;
        top.current = target;
        settle();
        setIndex(target);
        if (!img || isCalm()) return;
        const out = !from && beside() ? OUT_RIGHT : OUT;

        if (forward) {
            const under = pose((previous - target + n) % n);
            animate(img, [
                { transform: from ?? 'none', zIndex: 40, easing: 'cubic-bezier(.4,0,.7,.6)' },
                { transform: out, zIndex: 40, offset: 0.42, easing: 'step-end' },
                { transform: out, zIndex: 0, offset: 0.43, easing: 'cubic-bezier(.2,.7,.2,1)' },
                { transform: under, zIndex: 0 },
            ], { duration: 760 });
        } else if (from) {
            animate(img, [{ transform: from, zIndex: 40 }, { transform: 'none', zIndex: 40 }], { duration: 380, easing: 'cubic-bezier(.2,.8,.2,1)' });
        } else {
            animate(img, [
                { transform: pose(oldDepth), zIndex: 0, easing: 'cubic-bezier(.4,0,.7,.6)' },
                { transform: out, zIndex: 0, offset: 0.42, easing: 'step-end' },
                { transform: out, zIndex: 40, offset: 0.43, easing: 'cubic-bezier(.2,.8,.2,1)' },
                { transform: 'none', zIndex: 40 },
            ], { duration: 760 });
        }
    };

    useIsoLayoutEffect(settle, [near, settle]);

    useEffect(() => {
        const stopNear = onceVisible([pile.current!], { rootMargin: '150% 0px' }, () => setNear(true));
        let timer = 0;
        // On first sight the stack fans out and the top sheet nudges aside: there is more underneath
        const stopHint = onceVisible([pile.current!], { threshold: 0.5 }, () => {
            root.current!.classList.add('in');
            if (n < 2 || isCalm()) return;
            timer = window.setTimeout(() => {
                if (top.current !== 0 || running.current || drag.current.active) return;
                const nudge = beside() ? 'translateX(7%) rotate(1.5deg)' : 'translateX(-13%) rotate(-3deg)';
                animate(layers()[0], [
                    { transform: 'none' },
                    { transform: nudge, offset: 0.4 },
                    { transform: nudge, offset: 0.55 },
                    { transform: 'none' },
                ], { duration: 1300, easing: 'ease-in-out' });
            }, 1000);
        });
        return () => {
            stopNear();
            stopHint();
            clearTimeout(timer);
        };
    }, [n, animate, beside]);

    // Decode in advance, otherwise the first showing of each screenshot stutters
    useEffect(() => {
        if (near) layers().forEach((img) => img.decode().catch(() => {}));
    }, [near]);

    // Keep the current tab in view on phones without scrolling the page
    useEffect(() => {
        const row = tabRow.current;
        const tab = row?.children[index] as HTMLElement | undefined;
        if (row && tab) row.scrollTo({ left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2, behavior: isCalm() ? 'auto' : 'smooth' });
    }, [index]);

    const onTouchStart = (e: React.TouchEvent) => {
        const { clientX: x, clientY: y } = e.touches[0];
        drag.current = { x, y, dx: 0, active: n > 1 && e.touches.length === 1, moved: false };
    };

    // Left: the top sheet follows the finger. Right: the finger pulls the previous one back.
    const onTouchMove = (e: React.TouchEvent) => {
        const d = drag.current;
        if (!d.active) return;
        const dx = e.touches[0].clientX - d.x;
        const dy = Math.abs(e.touches[0].clientY - d.y);
        if (!d.moved) {
            if (Math.max(Math.abs(dx), dy) < 8) return;
            if (dy > Math.abs(dx)) { d.active = false; return; }
        }
        stop();
        d.moved = true;
        d.dx = dx;
        settle();
        const img = layers()[dx < 0 ? top.current : (top.current - 1 + n) % n];
        if (!img || isCalm()) return;
        img.style.transition = 'none';
        img.style.zIndex = '40';
        img.style.visibility = 'visible';
        img.style.transform = dx < 0
            ? `translateX(${dx}px) rotate(${dx * 0.02}deg)`
            : `translateX(calc(-108% + ${dx * 1.5}px)) rotate(${Math.min(0, -5 + dx * 0.02)}deg)`;
    };

    const endDrag = (commit: boolean) => {
        const d = drag.current;
        if (!d.active) return;
        d.active = false;
        if (!d.moved) return;
        const forward = d.dx < 0;
        const img = layers()[forward ? top.current : (top.current - 1 + n) % n];
        const from = img?.style.transform || 'none';
        if (commit && Math.abs(d.dx) > SWIPE) {
            show(top.current + (forward ? 1 : -1), forward, from);
        } else {
            settle();
            if (img && !isCalm()) animate(img, [{ transform: from, zIndex: 40 }, { transform: forward ? 'none' : OUT, zIndex: 40 }], { duration: 260, easing: 'ease-out' });
        }
        // The browser may still send a click after the swipe
        setTimeout(() => { d.moved = false; }, 350);
    };

    return (
        <div>
            <div ref={root} className="gal">
                {n > 1 && (
                    <button type="button" className="arrow arrow-prev" aria-label={`${t.gallery.prev}: ${name}`} onClick={() => show(top.current - 1, false)}>
                        <Arrow d="M19 12H5m6-6-6 6 6 6" />
                    </button>
                )}
                <button
                    ref={pile}
                    type="button"
                    className="gal-pile"
                    aria-label={`${t.gallery.open}: ${name}, ${shots[index].title}`}
                    onClick={() => { if (!drag.current.moved) onOpen(top.current); }}
                    onTouchStart={onTouchStart}
                    onTouchMove={onTouchMove}
                    onTouchEnd={() => endDrag(true)}
                    onTouchCancel={() => endDrag(false)}
                >
                    {(near ? shots : shots.slice(0, 1)).map((shot, i) => (
                        // eslint-disable-next-line @next/next/no-img-element -- static export: next/image adds nothing here
                        <img
                            key={shot.src}
                            src={`/shots${shot.src}`}
                            alt={`${name}: ${shot.title}`}
                            width={1900}
                            height={1063}
                            draggable={false}
                            loading={priority || near ? 'eager' : 'lazy'}
                            style={{ '--focus': `${shot.focus}%` } as React.CSSProperties}
                            aria-hidden={i !== index}
                        />
                    ))}
                </button>
                {n > 1 && (
                    <button type="button" className="arrow arrow-next" aria-label={`${t.gallery.next}: ${name}`} onClick={() => show(top.current + 1, true)}>
                        <Arrow d="M5 12h14m-6-6 6 6-6 6" />
                    </button>
                )}
                <p className="gal-cap" aria-live="polite">
                    <b>{shots[index].title}</b><span className="whitespace-nowrap">{t.gallery.counter(index + 1, n)}</span>
                </p>
            </div>

            {tabs && n > 1 && (
                <div ref={tabRow} className="tabs relative" role="group" aria-label={t.gallery.tabs}>
                    {shots.map((shot, i) => (
                        <button key={shot.src} type="button" aria-current={i === index} onClick={() => show(i, i > top.current)}>
                            {shot.title}
                        </button>
                    ))}
                </div>
            )}

            {demoData && <p className="demo-note">{t.gallery.demoData}</p>}
        </div>
    );
}
