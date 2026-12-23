'use client';

import { useState } from 'react';
import { getProject } from '@/data/projects';
import { useLocale } from '@/i18n/LocaleProvider';
import Header from './Header';
import Hero from './Hero';
import Services from './Services';
import Projects from './Projects';
import Expertise from './Expertise';
import Contact from './Contact';
import Footer from './Footer';
import PageMotion from './PageMotion';
import Lightbox, { type LightboxData } from './Lightbox';

export default function HomeView() {
    const { locale } = useLocale();
    const [lightbox, setLightbox] = useState<LightboxData | null>(null);
    // The first-screen summary is a live copy of this Fabrika screen
    const openLive = () => {
        const { shots, name } = getProject('fabrika-erp', locale)!;
        setLightbox({ shots, name, index: shots.findIndex((s) => s.src === '/fabrika-demo1.webp') });
    };

    return (
        <>
            <PageMotion />
            <Lightbox data={lightbox} onClose={() => setLightbox(null)} />
            <Header />
            <main className="overflow-x-clip">
                <Hero onOpenLive={openLive} />
                <Services />
                <Projects onOpen={setLightbox} />
                <Expertise />
                <Contact />
            </main>
            <Footer />
        </>
    );
}
