'use client';

import { useState } from 'react';
import Link from 'next/link';
import { getProjects, getProject } from '@/data/projects';
import { useLocale } from '@/i18n/LocaleProvider';
import Header from './Header';
import Footer from './Footer';
import Contact from './Contact';
import Lightbox, { type LightboxData } from './Lightbox';
import PageMotion from './PageMotion';
import ProjectGallery from './ProjectGallery';
import ProjectTile from './ProjectTile';

// "Heading: details" tasks become a row with a heading; the rest stay a plain paragraph.
function splitTask(task: string) {
    const at = task.indexOf(': ');
    if (at < 0 || at > 60) return { text: task };
    const text = task.slice(at + 2);
    return { title: task.slice(0, at), text: text[0].toUpperCase() + text.slice(1) };
}

export default function ProjectView({ slug }: { slug: string }) {
    const { locale, t, base } = useLocale();
    const { number, name, category, shots, demoData, tasks, result, link, linkLabel = t.projects.siteLabel, stack, challenge, testimonial, stage } = getProject(slug, locale)!;
    const [lightbox, setLightbox] = useState<LightboxData | null>(null);
    const others = getProjects(locale).filter((p) => p.slug !== slug);

    return (
        <>
            <PageMotion />
            <Lightbox data={lightbox} onClose={() => setLightbox(null)} />
            <Header />

            <main className="overflow-x-clip">
                <article>
                    <header data-tint="#f5faf6" className="wrap pb-9 md:pb-14">
                        <Link href={`${base || '/'}#projects`} className="link">← {t.project.allProjects}</Link>
                        <div className="grid min-[961px]:grid-cols-[4fr_7fr] gap-5 min-[961px]:gap-16 mt-4 md:mt-7">
                            <div>
                                <span className="label">{number} · {category}</span>
                                <h1 className="mt-2 text-[clamp(38px,4.6vw,60px)]">{name}</h1>
                                {stage && <p className="stage">{stage}</p>}
                                {link && <a href={link} target="_blank" rel="noopener noreferrer" className="btn mt-6">{linkLabel} ↗</a>}
                            </div>
                            <div className="lead">
                                <h2 className="label">{t.projects.result}</h2>
                                <p className="mt-2">{result}</p>
                            </div>
                        </div>
                    </header>

                    <div data-tint="#f5f9ff" className="w-full max-w-[1240px] mx-auto px-4 md:px-14 pb-[84px] md:pb-[110px]">
                        <div className="sheet px-3 pt-3 pb-6 md:px-0 md:pt-10 md:pb-9">
                            <ProjectGallery shots={shots} name={name} demoData={demoData} tabs priority onOpen={(index) => setLightbox({ shots, name, index })} />
                        </div>
                    </div>

                    {challenge && (
                        <section data-tint="#fff9f5" className="wrap doc">
                            <h2>{t.project.challenge}</h2>
                            <p className="lead">{challenge}</p>
                        </section>
                    )}

                    <section data-tint="#fcf7ff" className="wrap doc">
                        <h2>{t.projects.tasks}</h2>
                        <ul className="rows">
                            {tasks.map(splitTask).map(({ title, text }) => (
                                <li key={text}>
                                    {title && <h3>{title}</h3>}
                                    <p>{text}</p>
                                </li>
                            ))}
                        </ul>
                    </section>

                    <section data-tint="#f6f6f6" className="wrap doc">
                        <h2>{t.stack}</h2>
                        <ul className="grid sm:grid-cols-2 gap-x-10 gap-y-7">
                            {stack.map((item) => (
                                <li key={item.name} className="flex gap-4">
                                    <i className={`${item.icon} text-[26px] leading-8 text-blue`} aria-hidden="true"></i>
                                    <div>
                                        <h3>{item.name}</h3>
                                        <p className="mt-0.5 text-base leading-normal text-mut">{item.info}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </section>

                    {testimonial && (
                        <figure className="wrap pb-[84px] md:pb-[110px]">
                            <blockquote className="text-2xl md:text-3xl leading-snug font-semibold max-w-4xl">«{testimonial.quote}»</blockquote>
                            <figcaption className="label mt-4">{testimonial.author}</figcaption>
                        </figure>
                    )}
                </article>

                <Contact />

                <section className="wrap pt-9 pb-14 md:pb-20">
                    <h2>{t.project.otherProjects}</h2>
                    <div className="grid sm:grid-cols-2 gap-5 md:gap-7 mt-7 md:mt-10">
                        {others.map((p) => <ProjectTile key={p.slug} project={p} href={`${base}/projects/${p.slug}`} />)}
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}
