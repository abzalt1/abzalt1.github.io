'use client';

import { useEffect, useRef } from 'react';
import { useLocale } from '@/i18n/LocaleProvider';
import { isCalm, onceVisible, wait } from './motion';

// Share of the final numbers after each order slip
const PARTS = [0.42, 0.71, 1];
const TILTS = [-7, 6, -4];

// First-screen scene: order slips fall on the sheet and add up to the production summary.
export default function LiveSummary({ onOpen }: { onOpen?: () => void }) {
    const { t } = useLocale();
    const live = t.hero.live;
    const root = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = root.current!;
        const numbers = [...el.querySelectorAll<HTMLElement>('.live-row b')];
        const rows = [...el.querySelectorAll<HTMLElement>('.live-row')];
        const slips = [...el.querySelectorAll<HTMLElement>('.slip')];
        const calm = isCalm();
        let alive = true;
        const setNumbers = (part: number) => numbers.forEach((b) => { b.textContent = String(Math.round(Number(b.dataset.value) * part)); });

        const count = (from: number, to: number) => new Promise<void>((done) => {
            const start = performance.now();
            const frame = (now: number) => {
                const k = Math.min(1, Math.max(0, (now - start) / 650));
                setNumbers(from + (to - from) * (1 - (1 - k) ** 3));
                if (k < 1 && alive) requestAnimationFrame(frame);
                else done();
            };
            requestAnimationFrame(frame);
        });

        const play = async () => {
            await wait(1000);
            for (let i = 0; i < slips.length && alive; i++) {
                const slip = slips[i];
                const tilt = TILTS[i];
                slip.style.visibility = 'visible';
                await slip.animate([
                    { transform: `translate(${i % 2 ? 150 : -150}px,-230px) rotate(${tilt * 3}deg) scale(1.1)`, opacity: 0 },
                    { opacity: 1, offset: 0.35 },
                    { transform: `rotate(${tilt}deg)`, opacity: 1 },
                ], { duration: 560, easing: 'cubic-bezier(.3,1.2,.5,1)', fill: 'forwards' }).finished;
                await wait(430);
                slip.animate([
                    { transform: `rotate(${tilt}deg)`, opacity: 1 },
                    { transform: 'translateY(-40px) scale(.35)', opacity: 0 },
                ], { duration: 380, easing: 'cubic-bezier(.5,0,.8,.4)', fill: 'forwards' }).onfinish = () => { slip.style.visibility = 'hidden'; };
                await wait(260);
                rows.forEach((row, j) => setTimeout(() => {
                    row.classList.remove('hit');
                    void row.offsetWidth;
                    row.classList.add('hit');
                }, j * 45));
                await count(i ? PARTS[i - 1] : 0, PARTS[i]);
                await wait(120);
            }
        };

        if (!calm) setNumbers(0);
        const stop = onceVisible([el], { threshold: 0.35 }, () => {
            el.classList.add('in');
            if (!calm) play();
        });
        return () => {
            alive = false;
            stop();
            setNumbers(1);
        };
    }, []);

    const summary = (
        <>
            <span className="live-title">{live.title}</span>
            {live.items.map(([item, value]) => (
                <span key={item} className="live-row">
                    <span>{item}</span>
                    <span><b data-value={value}>{value}</b> {live.unit}</span>
                </span>
            ))}
        </>
    );

    return (
        <div ref={root} className="lift live-lift">
            <div className="sheet p-3 md:p-[22px]">
                {onOpen
                    ? <button type="button" className="live" onClick={onOpen} aria-label={`${live.title}. ${t.gallery.open}`}>{summary}</button>
                    : <div className="live cursor-default">{summary}</div>}
                {live.slips.map(([shop, details]) => (
                    <div key={shop} className="slip" aria-hidden="true"><small>{live.slipTitle}</small><b>{shop}</b><span>{details}</span></div>
                ))}
                <p className="label pt-3.5 text-center">{live.caption}</p>
            </div>
        </div>
    );
}
