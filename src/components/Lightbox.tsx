'use client';

import { useEffect, useRef, useState } from 'react';
import type { Shot } from '@/data/projects';
import { useLocale } from '@/i18n/LocaleProvider';

export interface LightboxData {
    shots: Shot[];
    name: string;
    index: number;
}

// Full-size screenshot. On phones it is wider than the screen and pans sideways.
export default function Lightbox({ data, onClose }: { data: LightboxData | null; onClose: () => void }) {
    return data && <OpenLightbox data={data} onClose={onClose} />;
}

function OpenLightbox({ data: { shots, name, index }, onClose }: { data: LightboxData; onClose: () => void }) {
    const { t } = useLocale();
    const [current, setCurrent] = useState(index);
    const dialog = useRef<HTMLDialogElement>(null);
    const scroller = useRef<HTMLDivElement>(null);
    const n = shots.length;
    const go = (step: number) => setCurrent((i) => (i + step + n) % n);

    useEffect(() => {
        const el = dialog.current!;
        if (!el.open) el.showModal();
        document.documentElement.style.overflow = 'hidden';
        return () => { document.documentElement.style.overflow = ''; };
    }, []);

    useEffect(() => { scroller.current!.scrollTo(0, 0); }, [current]);

    return (
        <dialog
            ref={dialog}
            className="lightbox"
            aria-label={name}
            onClose={onClose}
            onKeyDown={(e) => {
                if (n > 1 && e.key === 'ArrowLeft') go(-1);
                if (n > 1 && e.key === 'ArrowRight') go(1);
            }}
        >
            <div className="flex flex-col h-full">
                <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-6">
                    <p className="text-base font-semibold leading-snug">{shots[current].title}</p>
                    <button type="button" className="btn btn-sm btn-white shrink-0" onClick={() => dialog.current!.close()}>{t.gallery.close}</button>
                </div>
                <div ref={scroller} className="grow min-h-0 overflow-auto flex md:px-6" onClick={(e) => { if (e.target === e.currentTarget) dialog.current!.close(); }}>
                    {/* eslint-disable-next-line @next/next/no-img-element -- full-size file as is */}
                    <img src={shots[current].src} alt={`${name}: ${shots[current].title}`} />
                </div>
                {n > 1 && (
                    <div className="flex items-center justify-center gap-6 px-4 py-3">
                        <button type="button" className="arrow arrow-prev" aria-label={t.gallery.prev} onClick={() => go(-1)}>
                            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6" /></svg>
                        </button>
                        <span className="font-semibold tabular-nums">{t.gallery.counter(current + 1, n)}</span>
                        <button type="button" className="arrow arrow-next" aria-label={t.gallery.next} onClick={() => go(1)}>
                            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>
                        </button>
                    </div>
                )}
            </div>
        </dialog>
    );
}
