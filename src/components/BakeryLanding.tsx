import { getProject } from '@/data/projects';
import Header from './Header';
import Footer from './Footer';
import Contact from './Contact';
import LiveSummary from './LiveSummary';
import PageMotion from './PageMotion';
import ProjectTile from './ProjectTile';

export const BAKERY_PATH = '/erp-dlya-pekarni';

// Visible FAQ and the FAQPage JSON-LD in the page file are built from the same list, so they can't drift apart.
export const BAKERY_FAQ = [
    {
        q: 'Сколько стоит ERP для пекарни?',
        a: 'Мои ориентиры: приём заявок и каталог от 350 000 ₸, личный кабинет с оплатой от 700 000 ₸, CRM с интеграциями и отчётами от 900 000 ₸. Точную цену называю после бесплатного разбора вашего процесса.',
    },
    {
        q: 'Сколько времени занимает разработка?',
        a: 'Первая версия от 2 недель. Результат показываю каждую неделю, вы пробуете систему на своих данных и говорите, что поправить.',
    },
    {
        q: 'Нужно ли платить абонентскую плату за пользователей?',
        a: 'Нет. Система принадлежит вам, платы за каждого сотрудника, как в конструкторах и SaaS, нет. Хостинг оплачивается отдельно по факту.',
    },
    {
        q: 'Можно ли связать систему с 1С?',
        a: 'Да. В портале Pastry Studio я сделал двустороннюю интеграцию с 1С: заказ уходит в базу, а статус из 1С возвращается на портал.',
    },
    {
        q: 'Где хранятся данные?',
        a: 'Для ERP Fabrika я использовал собственный сервер в Казахстане с автоматическими резервными копиями. Где разместить вашу систему, решаем вместе.',
    },
    {
        q: 'А если мне хватит готовой программы?',
        a: 'Скажу прямо. Если у вас одна точка и простые процессы, часто хватает готового решения вроде iiko или 1С, и я не стану продавать вам разработку. Своя система нужна, когда готовые программы не подходят под ваши процессы: опт для кофеен, дедлайны заказов, собственные техкарты, личные кабинеты для клиентов.',
    },
];

const MODULES = [
    { title: 'Заказы от кофеен', text: 'Точки заказывают со смартфона до дедлайна. После него система заказ не примет, а срочный дозаказ идёт отдельно.' },
    { title: 'План производства', text: 'Заказы сами превращаются в сводку для цеха на день. Статусы ведёте от «Готовится» до «Доставлен».' },
    { title: 'Склад и техкарты', text: 'Остатки по складам, приход, перемещения, инвентаризации. Сырьё списывается по техкартам из фактических заказов.' },
    { title: 'Себестоимость и маржа', text: 'Видите выручку, себестоимость и маржу, а не только оборот. Акты сверок с покупателями и поставщиками.' },
    { title: 'Накладные и доставка', text: 'Печать накладных на чековой ленте и сводок на A4. Курьер видит маршрут и делает фотоотчёт о доставке.' },
    { title: 'Связь с 1С и Telegram', text: 'Заказы уходят в 1С, менеджеры получают уведомления в Telegram, данные не вводят дважды.' },
];

const PRICES = [
    { price: 'от 350 000 ₸', title: 'Каталог, запись, заявки', text: 'Точки видят каталог и оформляют заказ, вы получаете заявки в одном месте.' },
    { price: 'от 700 000 ₸', title: 'Личный кабинет, оплата', text: 'У каждой точки свой кабинет с историей заказов и оплатой.' },
    { price: 'от 900 000 ₸', title: 'CRM, интеграции, отчёты', text: 'Склад, техкарты, интеграция с 1С, отчёты по марже.' },
];

const CASES = ['fabrika-erp', 'pastry-studio'] as const;

export default function BakeryLanding() {
    return (
        <>
            <PageMotion />
            <Header />

            <main className="overflow-x-clip">
                <section data-tint="#f5faf6" className="wrap pt-[22px] pb-[84px] md:pt-11 md:pb-[120px]">
                    <p className="label">Разработка для производства</p>
                    <h1 className="mt-2 max-w-[950px]">ERP для пекарни и цеха выпечки</h1>
                    <div className="grid min-[961px]:grid-cols-[5fr_6fr] gap-11 min-[961px]:gap-[72px] items-center mt-[22px] md:mt-11">
                        <div className="lead">
                            <p>
                                Заказы от кофеен, план производства, склад и маржа в одной системе. Делаю <mark>под ваш процесс</mark>, а не подгоняю вас под коробочную программу.
                            </p>
                            <p className="mt-4 md:mt-[22px]">
                                Я Абзал Толемби, разработчик из Алматы. Работаю с клиентами по всему Казахстану. Моя ERP ведёт цех выпечки в Астане, а через мой портал <mark>каждый день заказывают 70+ точек</mark>.
                            </p>
                            <a href="#contact" className="btn w-full md:w-auto mt-8">Обсудить проект</a>
                        </div>
                        <LiveSummary />
                    </div>
                </section>

                <section data-tint="#f5faf6" className="wrap pb-[84px] md:pb-[130px]">
                    <div className="rows">
                        {MODULES.map((m) => (
                            <div key={m.title}>
                                <h2 className="text-[21px] leading-[1.35] tracking-[-0.018em]">{m.title}</h2>
                                <p>{m.text}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section data-tint="#fff9f5" className="wrap pb-[84px] md:pb-[130px]">
                    <h2 className="max-w-[760px]">Когда нужна своя система, а когда хватит готовой</h2>
                    <div className="grid md:grid-cols-2 gap-5 md:gap-7 mt-7 md:mt-10">
                        <div className="sheet p-6 md:p-9">
                            <h3 className="mb-3">Хватит готового (iiko, 1С)</h3>
                            <p>Одна точка или несколько, простые процессы, нет оптовых заказов от кофеен. Тогда разработка с нуля будет дороже, чем лицензии, и <mark>я скажу вам об этом на первом разборе</mark>.</p>
                        </div>
                        <div className="sheet p-6 md:p-9">
                            <h3 className="mb-3">Нужна своя система</h3>
                            <p>Цех поставляет продукцию точкам, заказы идут в WhatsApp, есть дедлайны, свои техкарты и нужны личные кабинеты для клиентов. Готовые программы под это подстраивают с трудом.</p>
                        </div>
                    </div>
                </section>

                <section data-tint="#f5f9ff" className="wrap pb-[84px] md:pb-[130px]">
                    <h2>Что я уже сделал для производств</h2>
                    <div className="grid md:grid-cols-2 gap-5 md:gap-7 mt-7 md:mt-10">
                        {CASES.map((slug) => <ProjectTile key={slug} project={getProject(slug, 'ru')!} href={`/projects/${slug}`} withText />)}
                    </div>
                </section>

                <section data-tint="#fcf7ff" className="wrap doc">
                    <div>
                        <h2>Сколько стоит и сколько времени</h2>
                        <p className="mt-5">Первая версия от 2 недель, результат показываю каждую неделю. Точную цену называю после бесплатного разбора процесса.</p>
                    </div>
                    <div className="rows">
                        {PRICES.map((p) => (
                            <div key={p.title}>
                                <p className="text-[26px] leading-tight font-bold tracking-[-0.026em] whitespace-nowrap">{p.price}</p>
                                <div>
                                    <h3>{p.title}</h3>
                                    <p className="mt-1">{p.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <section data-tint="#f6f6f6" className="wrap doc">
                    <h2>Частые вопросы</h2>
                    <div className="border-b border-ink/15">
                        {BAKERY_FAQ.map((item) => (
                            <details key={item.q} className="group border-t border-ink/15">
                                <summary className="flex items-center justify-between gap-4 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden text-[19px] md:text-[21px] leading-snug font-bold">
                                    {item.q}
                                    <svg viewBox="0 0 24 24" aria-hidden="true" className="w-7 shrink-0 stroke-blue stroke-[2.5] group-open:rotate-45 transition-transform" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                                </summary>
                                <p className="pb-6 max-w-3xl">{item.a}</p>
                            </details>
                        ))}
                    </div>
                </section>

                <Contact />
            </main>

            <Footer />
        </>
    );
}
