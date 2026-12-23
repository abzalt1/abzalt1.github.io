'use client';

import { useLocale } from '@/i18n/LocaleProvider';

export default function Services() {
    const { t } = useLocale();

    return (
        <section id="services" data-tint="#f5faf6" className="wrap doc">
            <h2>{t.servicesTitle}</h2>
            <div className="rows">
                {t.services.map((service) => (
                    <div key={service.title}>
                        <h3>{service.title}</h3>
                        <p>{service.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
