import React from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy policy | abzalt1.dev',
  alternates: { canonical: '/en/privacy', languages: { ru: '/privacy', en: '/en/privacy' } },
};

export default function PrivacyPolicy() {
  return (
    <>
      <Header />

      <main className="wrap max-w-4xl pt-6 pb-16">
        <div className="mb-6">
          <Link href="/en" className="link">
            ← Back to home
          </Link>
        </div>

        <h1 className="text-[clamp(28px,5vw,56px)] mb-10 break-words">Privacy policy</h1>
        
        <div className="sheet p-6 md:p-12 space-y-8">
          <section>
            <h2 className="text-2xl mb-3">1. General</h2>
            <p>
              This privacy policy explains how personal data is processed and protected on abzalt1.dev (the “Operator”).
            </p>
          </section>

          <section>
            <h2 className="text-2xl mb-3">2. What data is collected</h2>
            <p>
              If you give consent, the following data may be collected through Meta Pixel on the English pages (the Russian pages also use Yandex Metrica):
            </p>
            <ul className="list-disc pl-5 mt-4 space-y-2">
              <li>Your IP address;</li>
              <li>Browser type and operating system;</li>
              <li>Actions on the site (clicks on messenger buttons, page views);</li>
              <li>Cookies.</li>
            </ul>
            <p className="mt-4">
              Your name, phone number or other identifying data are not collected directly unless you share them yourself when contacting me via a messenger.
            </p>
          </section>

          <section>
            <h2 className="text-2xl mb-3">3. Why the data is processed</h2>
            <p>
              The collected anonymised data is used only to:
            </p>
            <ul className="list-disc pl-5 mt-4 space-y-2">
              <li>Improve the site and its content;</li>
              <li>Analyse traffic;</li>
              <li>Optimise targeted advertising (retargeting).</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl mb-3">4. Cookies and pixels</h2>
            <p>
              On the English pages, cookies and Meta Pixel load only after you click “Accept” in the banner shown on your first visit. If you decline or ignore the banner, no analytics or advertising scripts are loaded. You can change your choice at any time by clearing this site’s data (localStorage) in your browser settings.
            </p>
          </section>

          <section>
            <h2 className="text-2xl mb-3">5. Contact</h2>
            <p>
              For any questions about how your personal data is processed, contact the Operator on Telegram: <strong>@abzalt1</strong> or WhatsApp.
            </p>
          </section>
        </div>
      </main>
      
      <Footer />
    </>
  );
}
