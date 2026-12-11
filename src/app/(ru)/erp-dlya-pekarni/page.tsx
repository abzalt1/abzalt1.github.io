import type { Metadata } from 'next';
import BakeryLanding, { BAKERY_FAQ, BAKERY_PATH } from '@/components/BakeryLanding';

const SITE_URL = 'https://abzalt1.dev';
const URL = `${SITE_URL}${BAKERY_PATH}`;
const TITLE = 'ERP для пекарни и цеха выпечки в Казахстане | Абзал Толемби';
const DESCRIPTION = 'Разрабатываю ERP для пекарен и цехов: заказы от кофеен, план производства, склад, техкарты, маржа и интеграция с 1С. Цены от 350 000 ₸, первая версия от 2 недель. Алматы и весь Казахстан.';

export const metadata: Metadata = {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: BAKERY_PATH },
    openGraph: {
        title: TITLE,
        description: DESCRIPTION,
        url: URL,
        siteName: 'abzalt1.dev',
        locale: 'ru_RU',
        type: 'website',
        images: [{ url: `${SITE_URL}/og.png`, width: 1200, height: 630, alt: 'ERP для пекарни и цеха выпечки' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: TITLE,
        description: DESCRIPTION,
        creator: '@abzalt1',
        images: [`${SITE_URL}/og.png`],
    },
};

const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'Service',
            '@id': `${URL}#service`,
            name: 'Разработка ERP для пекарни и цеха выпечки',
            serviceType: 'Разработка ERP-систем для пищевого производства',
            description: DESCRIPTION,
            url: URL,
            provider: { '@id': `${SITE_URL}/#person` },
            areaServed: { '@type': 'Country', name: 'Казахстан' },
        },
        {
            '@type': 'FAQPage',
            mainEntity: BAKERY_FAQ.map((f) => ({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
        },
        {
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'abzalt1.dev', item: `${SITE_URL}/` },
                { '@type': 'ListItem', position: 2, name: 'ERP для пекарни', item: URL },
            ],
        },
    ],
};

export default function Page() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <BakeryLanding />
        </>
    );
}
