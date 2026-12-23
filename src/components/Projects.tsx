'use client';

import Link from 'next/link';
import { getProjects } from '@/data/projects';
import { useLocale } from '@/i18n/LocaleProvider';
import type { LightboxData } from './Lightbox';
import Marked from './Marked';
import ProjectGallery from './ProjectGallery';

const TINTS = ['#fff9f5', '#f5f9ff', '#fcf7ff'];

export default function Projects({ onOpen }: { onOpen: (data: LightboxData) => void }) {
    const { locale, t, base } = useLocale();

    return (
        <div id="projects">
            {getProjects(locale).map(({ slug, number, name, category, stage, summary, shots, demoData, link, linkLabel = t.projects.siteLabel }, i) => (
                <section key={slug} data-tint={TINTS[i % TINTS.length]} className="deck-card w-full max-w-[1240px] min-[961px]:max-w-[1512px] mx-auto">
                    <div className="lift">
                        <div className="sheet">
                            <div className="card-head">
                                <div>
                                    <span className="label">{number} · {category}</span>
                                    <h2 className="mt-1 md:mt-2">{name}</h2>
                                    {stage && <p className="stage">{stage}</p>}
                                </div>
                                <div>
                                    <p><Marked text={summary} /></p>
                                    <div className="flex flex-wrap gap-x-7">
                                        <Link href={`${base}/projects/${slug}`} className="link" aria-label={`${t.projects.details}: ${name}`}>{t.projects.details}</Link>
                                        {link && <a href={link} target="_blank" rel="noopener noreferrer" className="link" aria-label={`${linkLabel}: ${name}`}>{linkLabel} ↗</a>}
                                    </div>
                                </div>
                            </div>
                            <ProjectGallery shots={shots} name={name} demoData={demoData} side onOpen={(index) => onOpen({ shots, name, index })} />
                        </div>
                    </div>
                </section>
            ))}
        </div>
    );
}
