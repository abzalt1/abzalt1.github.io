'use client';

import { useLocale } from '@/i18n/LocaleProvider';

export default function Expertise() {
    const { title, steps } = useLocale().t.process;

    return (
        <section id="process" data-tint="#f6f6f6" className="wrap doc">
            <h2>{title}</h2>
            <div className="steps">
                <span className="rail" aria-hidden="true"></span>
                <span className="rail rail-fill" aria-hidden="true"></span>
                {steps.map((step, i) => (
                    <div key={step.title} className="step">
                        <span className="step-no" aria-hidden="true">{i + 1}</span>
                        <h3>{step.title}</h3>
                        <p>{step.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
