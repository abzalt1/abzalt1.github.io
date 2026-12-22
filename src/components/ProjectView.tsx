'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getProjects, getProject } from '@/data/projects';
import { useLocale } from '@/i18n/LocaleProvider';
import Header from './Header';
import Footer from './Footer';
import Contact from './Contact';
import Lightbox from './Lightbox';
import ScrollEffects from './ScrollEffects';
import ProjectGallery from './ProjectGallery';
import StackList from './StackList';

export default function ProjectView({ slug }: { slug: string }) {
    const { locale, t, base } = useLocale();
    const project = getProject(slug, locale)!;
    const { number, titleLines, category, images, demoData, tasks, result, link, linkLabel = t.projects.siteLabel, stack, challenge, testimonial, stage } = project;
    const [lightboxData, setLightboxData] = useState<{ images: string[]; index: number } | null>(null);
    const [isGalleryHovered, setIsGalleryHovered] = useState(false);
    const others = getProjects(locale).filter((p) => p.slug !== slug);

    return (
        <div className="bg-transparent text-black font-sans min-h-screen transition-colors duration-300 relative">
            <ScrollEffects />
            <Lightbox data={lightboxData} onClose={() => setLightboxData(null)} />

            <Header />

            <main className="relative z-10 px-4 md:px-6 pt-4 md:pt-6">
                <div className="px-6 md:px-10 py-6">
                    <Link href={`${base || '/'}#projects`} className="inline-flex items-center gap-2 text-sm font-bold uppercase hover:opacity-60 transition-opacity">
                        <i className="ri-arrow-left-line"></i> {t.project.allProjects}
                    </Link>
                </div>

                {/* Same layout as the homepage card: title, buttons and stack on the left; screenshots and the story on the right.
                    On phones the column wrappers become `contents`, so `order` moves the stack to the end. */}
                <article className="flex flex-col lg:grid lg:grid-cols-12 grid-border bg-white overflow-hidden mb-8">
                    <div className="contents lg:block lg:col-span-4 lg:p-10 xl:p-12 lg:border-r-grid">
                        <header className="order-1 lg:order-none p-6 md:p-10 lg:p-0 border-b-grid lg:border-b-0">
                            <span className="block text-sm font-bold uppercase tracking-widest mb-4">{number} {t.project.caseLabel}</span>
                            <h1 className="text-4xl md:text-5xl lg:text-4xl xl:text-5xl font-bold uppercase leading-tight tracking-tight">
                                {titleLines.map((line, i) => (
                                    <span key={i}>{i > 0 && <br />}{line}</span>
                                ))}
                            </h1>
                            <p className="mt-4 text-base font-bold uppercase tracking-tighter underline opacity-80">{category}</p>
                            {stage && <div><span className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 border border-black rounded-full text-xs font-bold uppercase tracking-widest w-fit"><span className="w-2 h-2 rounded-full bg-green-500"></span>{stage}</span></div>}
                            <div className="flex flex-wrap items-center gap-2 md:gap-3 mt-6">
                                {link && (
                                    <a href={link} target="_blank" className="inline-flex items-center gap-2 font-bold uppercase bg-black text-white px-4 py-2.5 md:px-6 md:py-3 text-sm md:text-base hover:opacity-80 transition-opacity rounded-full whitespace-nowrap" rel="noopener noreferrer">
                                        {linkLabel} <i className="ri-arrow-right-up-line"></i>
                                    </a>
                                )}
                            </div>
                        </header>

                        <div className="order-4 lg:order-none p-6 md:p-10 lg:p-0 lg:mt-12">
                            <StackList stack={stack} />
                        </div>
                    </div>

                    <div className="contents lg:block lg:col-span-8">
                        <div className="order-2 lg:order-none" onMouseEnter={() => setIsGalleryHovered(true)} onMouseLeave={() => setIsGalleryHovered(false)}>
                            <ProjectGallery
                                images={images}
                                priority
                                label={category.split(' / ')[0]}
                                title={titleLines.join(' ')}
                                demoData={demoData}
                                isHovered={isGalleryHovered}
                                onImageClick={(imgs, index) => setLightboxData({ images: imgs, index })}
                            />
                        </div>

                        <div className="order-3 lg:order-none p-6 md:p-12 border-b-grid lg:border-b-0">
                            <div className="max-w-2xl w-full">
                                {challenge && (
                                    <section className="mb-8">
                                        <h2 className="text-lg font-bold uppercase mb-3">{t.project.challenge}</h2>
                                        <p className="text-base md:text-lg leading-relaxed font-medium">{challenge}</p>
                                    </section>
                                )}
                                <div className="mb-8 p-5 md:p-6 bg-black/5 rounded-2xl">
                                    <h2 className="text-xs font-bold uppercase mb-2 text-black/60 tracking-widest">{t.projects.result}</h2>
                                    <p className="text-base font-medium leading-relaxed text-black">{result}</p>
                                </div>
                                <h2 className="text-lg font-bold uppercase mb-3">{t.projects.tasks}</h2>
                                <ul className="list-disc list-outside ml-4 text-base leading-relaxed font-medium text-gray-600 space-y-2">
                                    {tasks.map((task, i) => (
                                        <li key={i}>{task}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>

                    {testimonial && (
                        <figure className="order-5 lg:order-none lg:col-span-12 p-6 md:p-12 border-t-grid bg-black text-white">
                            <blockquote className="text-xl md:text-3xl font-medium leading-snug tracking-tight max-w-4xl">«{testimonial.quote}»</blockquote>
                            <figcaption className="mt-6 text-sm font-bold uppercase tracking-widest opacity-60">{testimonial.author}</figcaption>
                        </figure>
                    )}
                </article>

                <Contact />

                <section className="grid-border bg-white overflow-hidden">
                    <h2 className="p-8 md:px-16 md:py-10 border-b-grid text-xl font-bold uppercase tracking-widest">{t.project.otherProjects}</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3">
                        {others.map((p, i) => (
                            <Link
                                key={p.slug}
                                href={`${base}/projects/${p.slug}`}
                                className={`group p-8 md:p-10 flex flex-col gap-6 hover:bg-black/5 transition-colors ${i < others.length - 1 ? 'border-b-grid md:border-b-0 md:border-r-grid' : ''}`}
                            >
                                <div className="relative aspect-video rounded-lg overflow-hidden border border-black/10 bg-zinc-100">
                                    <Image src={p.images[0]} alt={p.titleLines.join(' ')} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover object-top group-hover:scale-105 transition-transform duration-500" />
                                </div>
                                <div>
                                    <span className="block text-xs font-bold uppercase tracking-widest opacity-50 mb-2">{p.number} {p.category.split(' / ')[0]}</span>
                                    <span className="flex items-center justify-between gap-4 text-2xl font-bold uppercase tracking-tight">
                                        {p.titleLines.join(' ')}
                                        <i className="ri-arrow-right-line group-hover:translate-x-1 transition-transform"></i>
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
