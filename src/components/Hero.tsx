'use client';

import type { CSSProperties } from 'react';
import { useLocale } from '@/i18n/LocaleProvider';
import LiveSummary from './LiveSummary';
import Marked from './Marked';

const order = (i: number) => ({ '--i': i }) as CSSProperties;

export default function Hero({ onOpenLive }: { onOpenLive: () => void }) {
    const { t } = useLocale();
    const { titleLine1, titleLine2, paragraphs, cta, seeProjects } = t.hero;
    // Regular spaces only: non-breaking ones keep short words together
    const lines = [titleLine1.split(' '), titleLine2.split(' ')];

    return (
        <section data-tint="#f5faf6" className="wrap pt-[22px] pb-[84px] md:pt-11 md:pb-[120px]">
            <h1 className="max-w-[950px]" aria-label={`${titleLine1} ${titleLine2}`}>
                {lines.map((words, line) => (
                    <span key={line} className="block" aria-hidden="true">
                        {words.map((word, i) => (
                            <span key={word}><span className="word"><span style={order(line * lines[0].length + i)}>{word}</span></span>{' '}</span>
                        ))}
                    </span>
                ))}
            </h1>
            <div className="grid min-[961px]:grid-cols-[5fr_6fr] gap-11 min-[961px]:gap-[72px] items-center mt-[22px] md:mt-11">
                <div className="memo lead">
                    {paragraphs.map((text, i) => (
                        <p key={i} className="mb-4 md:mb-[22px]" style={order(i)}><Marked text={text} /></p>
                    ))}
                    <div className="flex flex-wrap gap-x-[26px] gap-y-3 mt-8" style={order(paragraphs.length)}>
                        <a href="#contact" className="btn w-full md:w-auto">{cta}</a>
                        <a href="#projects" className="link">{seeProjects}</a>
                    </div>
                </div>
                <LiveSummary onOpen={onOpenLive} />
            </div>
        </section>
    );
}
