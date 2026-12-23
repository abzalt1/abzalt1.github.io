'use client';

import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import useContactLinks from './useContactLinks';
import { useLocale } from '@/i18n/LocaleProvider';
import { getProject } from '@/data/projects';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
 const [isFloating, setIsFloating] = useState(false);
 const [isHidden, setIsHidden] = useState(false);
 const lastScrollY = useRef(0);
 const contactLinks = useContactLinks();
 const { locale, t, base } = useLocale();
 const pathname = usePathname() || '/';

 useEffect(() => {
 // Scroll handling
 const handleScroll = () => {
 const scrollY = window.scrollY;
 const delta = scrollY - lastScrollY.current;

 // Smart Header Hide/Show: ignore tiny jitters (trackpad inertia, iOS bounce)
 if (scrollY <= 50) {
 setIsHidden(false);
 lastScrollY.current = scrollY;
 } else if (Math.abs(delta) > 8) {
 setIsHidden(delta > 0);
 lastScrollY.current = scrollY;
 }

 // Floating effect
 setIsFloating(scrollY > 50);
 };

 window.addEventListener('scroll', handleScroll, { passive: true });
 return () => window.removeEventListener('scroll', handleScroll);
 }, []);

 // `${base}#…` rather than `${base}/#…`: on GitHub Pages /en is en.html, while /en/ would 404.
 const home = base || '/';
 const navLinks = [
 { href: `${home}#services`, label: t.nav.services },
 { href: `${home}#projects`, label: t.nav.projects },
 { href: `${home}#process`, label: t.nav.process },
 ];

 // Same page in the other language; a case hidden there falls back to that language's homepage.
 const otherLocale = locale === 'en' ? 'ru' : 'en';
 const ruPath = locale === 'en' ? (pathname.replace(/^\/en(?=\/|$)/, '') || '/') : pathname;
 const slug = ruPath.match(/^\/projects\/([^/]+)/)?.[1];
 // Pages that exist only in Russian (e.g. the bakery ERP landing) send the switcher to the English homepage.
 const ruOnly = ruPath === '/erp-dlya-pekarni';
 const targetRuPath = ruOnly || (slug && !getProject(slug, otherLocale)) ? '/' : ruPath;
 const switchHref = otherLocale === 'en' ? (targetRuPath === '/' ? '/en' : `/en${targetRuPath}`) : targetRuPath;

 const linkClass = 'hover:text-blue transition-colors';

 return (
 <>
 {/* Holds the place of the fixed header */}
 <div aria-hidden="true" className="h-[70px] md:h-[84px]"></div>
 <header
 id="main-header"
 className={`fixed top-0 inset-x-0 z-40 transition-[transform,background-color,box-shadow] duration-300
 ${isFloating ? 'bg-white/90 backdrop-blur-md shadow-[0_1px_0_#29353c1f]' : ''}
 ${isHidden ? '-translate-y-full' : 'translate-y-0'}`}
 >
 <div className={`wrap flex items-center gap-4 md:gap-[30px] text-[17px] font-medium transition-[height] duration-300 ${isFloating ? 'h-[64px]' : 'h-[70px] md:h-[84px]'}`}>
 <Link href={home} className="mr-auto text-[20px] md:text-[22px] font-bold">
 abzalt1.dev
 </Link>
 <nav className="hidden lg:flex gap-[30px]">
 {navLinks.map(link => (
 <a key={link.href} href={link.href} className={linkClass}>
 {link.label}
 </a>
 ))}
 </nav>
 <a href={switchHref} hrefLang={otherLocale} aria-label={t.switcher.aria} className={`${linkClass} py-2`}>
 {t.switcher.label}
 </a>
 <a
 href={contactLinks.telegram}
 onClick={() => window.fbq?.('track', 'Contact')}
 target="_blank"
 rel="noopener noreferrer"
 className="btn btn-sm hidden min-[360px]:inline-flex"
 >
 {t.nav.write}
 </a>
 <button
 type="button"
 onClick={() => setIsMenuOpen(true)}
 className="lg:hidden -mr-2 grid place-items-center w-11 h-11"
 aria-label={t.nav.openMenu}
 >
 <svg viewBox="0 0 24 24" aria-hidden="true" className="w-7 stroke-current stroke-2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
 </button>
 </div>
 </header>

 {/* Mobile menu; `invisible` keeps its links out of the tab order while closed */}
 <div
 className={`fixed inset-0 bg-white z-[60] flex flex-col justify-center items-center gap-6 text-[28px] font-bold transition-[transform,visibility] duration-300 lg:hidden ${isMenuOpen ? 'translate-x-0' : 'translate-x-full invisible'}`}
 >
 <button
 type="button"
 onClick={() => setIsMenuOpen(false)}
 className="absolute top-3 right-3 grid place-items-center w-12 h-12"
 aria-label={t.nav.closeMenu}
 >
 <svg viewBox="0 0 24 24" aria-hidden="true" className="w-8 stroke-current stroke-2" strokeLinecap="round"><path d="M5 5l14 14M19 5L5 19" /></svg>
 </button>
 {navLinks.map(link => (
 <a key={link.href} href={link.href} className="py-2" onClick={() => setIsMenuOpen(false)}>
 {link.label}
 </a>
 ))}
 </div>
 </>
 );
}
