'use client';

import { useState } from 'react';
import useContactLinks from './useContactLinks';
import { useLocale } from '@/i18n/LocaleProvider';

export default function Contact() {
    const contactLinks = useContactLinks();
    const { t } = useLocale();
    const [copied, setCopied] = useState(false);

    // No preventDefault: Instagram's browser and Safari open the Telegram deep link only from a native click.
    const handleTelegramClick = () => {
        window.fbq?.('track', 'Contact');
        navigator.clipboard?.writeText('@abzalt1').then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }).catch(() => {});
    };

    return (
        <section id="contact" className="wrap pb-9 md:pb-[70px]">
            <div className="closing reveal">
                <div>
                    <h2>{t.contact.title}</h2>
                    <p className="lead mt-3.5 max-w-[600px]">{t.contact.text}</p>
                </div>
                <div className="flex flex-wrap gap-3">
                    <a href={contactLinks.telegram} onClick={handleTelegramClick} target="_blank" rel="noopener noreferrer" className="btn btn-white">
                        {copied ? t.contact.nickCopied : 'Telegram'}
                    </a>
                    <a href={contactLinks.whatsapp} onClick={() => window.fbq?.('track', 'Contact')} target="_blank" rel="noopener noreferrer" className="btn btn-white">
                        WhatsApp
                    </a>
                </div>
            </div>
        </section>
    );
}
