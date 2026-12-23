'use client';

import { useLocale } from '@/i18n/LocaleProvider';

export default function Footer() {
    const { t, base, locale } = useLocale();
    const link = 'inline-block py-2 underline-offset-4 hover:underline';

    return (
        <footer className="wrap flex flex-wrap items-center gap-x-7 pb-7 text-[15px] font-medium text-mut">
            <p>© {new Date().getFullYear()} <a href={base || '/'} className={link}>abzalt1.dev</a></p>
            {locale === 'ru' && <a href="/erp-dlya-pekarni" className={link}>ERP для пекарни</a>}
            <a href={`${base}/privacy`} className={link}>{t.footer.privacy}</a>
            <a href="https://instagram.com/abzalt1.dev" target="_blank" rel="noopener noreferrer" className={link}>Instagram</a>
            <p className="py-2 md:ml-auto">{t.footer.location}</p>
        </footer>
    );
}
