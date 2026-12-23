'use client';

import { useEffect } from 'react';
import { isCalm, onceVisible } from './motion';

const all = <T extends HTMLElement>(selector: string) => [...document.querySelectorAll<T>(selector)];
const clamp = (n: number) => Math.min(1, Math.max(0, n));

// Scroll-driven motion of a page: marker, reveals, background tint, the deck of projects and the "How I work" rail.
// Works on plain class names, so sections stay ordinary markup.
export default function PageMotion() {
    useEffect(() => {
        const calm = isCalm();
        const timers: number[] = [];

        // Marked phrases are highlighted one after another
        let queue = 0;
        const stopMarks = onceVisible(all('mark'), { threshold: 0.6 }, (mark) => {
            const now = performance.now();
            const at = Math.max(now + (now < 1500 ? 900 : 100), queue);
            queue = at + 420;
            timers.push(window.setTimeout(() => mark.classList.add('on'), at - now));
        });
        const stopReveals = onceVisible(all('.rows > *, .reveal'), { rootMargin: '0px 0px -14% 0px' }, (el) => el.classList.add('in'));

        const cards = all('.deck-card');
        const deck = cards[0]?.parentElement;
        const tints = all('[data-tint]');
        const steps = document.querySelector<HTMLElement>('.steps');
        const stepItems = all('.step');
        const fill = document.querySelector<HTMLElement>('.rail-fill');
        let heights: number[] = [];
        let tops: number[] = [];
        let vh = 0;
        let width = 0;
        let frame = 0;
        let tint = '';

        // Where the card would be without position: sticky
        const natural = (i: number) => deck!.getBoundingClientRect().top + heights.slice(0, i).reduce((a, b) => a + b, 0);

        const draw = () => {
            frame = 0;
            if (!calm) cards.forEach((card, i) => {
                const next = cards[i + 1];
                const sheet = card.firstElementChild as HTMLElement;
                if (!next) return;
                const from = Math.min(heights[i] + tops[i], vh);
                const covered = natural(i) <= tops[i] ? clamp((from - next.getBoundingClientRect().top) / (from - tops[i + 1])) : 0;
                sheet.style.transform = covered ? `translateY(${-covered * 18}px) scale(${1 - covered * 0.07}) rotate(${(i % 2 ? 1 : -1) * covered * 2.2}deg)` : '';
                sheet.style.opacity = covered > 0.93 ? String((1 - covered) / 0.07) : '';
            });

            let current = tints[0];
            for (const el of tints) if (el.getBoundingClientRect().top <= vh * 0.55) current = el;
            if (current && current.dataset.tint !== tint) {
                tint = current.dataset.tint!;
                document.body.style.backgroundColor = tint;
            }

            if (steps && fill) {
                const progress = calm ? 1 : clamp((vh * 0.62 - steps.getBoundingClientRect().top - 20) / fill.offsetHeight);
                fill.style.setProperty('--progress', String(progress));
                stepItems.forEach((s) => s.classList.toggle('on', calm || (progress > 0 && s.offsetTop <= progress * fill.offsetHeight + 4)));
            }
        };

        const measure = () => {
            vh = window.innerHeight;
            width = window.innerWidth;
            if (steps) steps.style.setProperty('--rail', `${stepItems[stepItems.length - 1].offsetTop}px`);
            heights = cards.map((c) => c.offsetHeight);
            // A card taller than the screen scrolls to its end before the next one covers it
            tops = cards.map((c, i) => Math.min(24, vh - heights[i] + parseFloat(getComputedStyle(c).paddingBottom) - 24));
            if (!calm) cards.forEach((c, i) => {
                c.style.position = 'sticky';
                c.style.top = `${tops[i]}px`;
            });
            draw();
        };

        const onScroll = () => { if (!frame) frame = requestAnimationFrame(draw); };
        // The phone's address bar changes only the height: re-measuring then would make the cards jump
        const onResize = () => { if (window.innerWidth !== width || !window.matchMedia('(pointer: coarse)').matches) measure(); };
        // Keyboard focus must not land on something the next card covers
        const onFocus = (e: FocusEvent) => {
            const target = e.target as HTMLElement;
            const i = cards.findIndex((c) => c.contains(target));
            const next = cards[i + 1];
            if (calm || i < 0 || !next || !target.matches(':focus-visible')) return;
            const box = target.getBoundingClientRect();
            const overlap = box.bottom - next.getBoundingClientRect().top;
            if (overlap > 0) window.scrollBy({ top: -(overlap + 40) });
        };

        const sizes = new ResizeObserver(measure);
        cards.forEach((c) => sizes.observe(c));
        measure();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onResize);
        document.addEventListener('focusin', onFocus);

        return () => {
            stopMarks();
            stopReveals();
            sizes.disconnect();
            timers.forEach(clearTimeout);
            cancelAnimationFrame(frame);
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onResize);
            document.removeEventListener('focusin', onFocus);
            document.body.style.backgroundColor = '';
        };
    }, []);

    return null;
}
