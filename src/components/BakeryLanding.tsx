import Image from 'next/image';
import Link from 'next/link';
import { getProject } from '@/data/projects';
import Header from './Header';
import Footer from './Footer';
import Contact from './Contact';
import ScrollEffects from './ScrollEffects';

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
    { icon: 'ri-shopping-basket-2-line', title: 'Заказы от кофеен', text: 'Точки заказывают со смартфона до дедлайна. После него система заказ не примет, а срочный дозаказ идёт отдельно.' },
    { icon: 'ri-calendar-check-line', title: 'План производства', text: 'Заказы сами превращаются в сводку для цеха на день. Статусы ведёте от «Готовится» до «Доставлен».' },
    { icon: 'ri-store-3-line', title: 'Склад и техкарты', text: 'Остатки по складам, приход, перемещения, инвентаризации. Сырьё списывается по техкартам из фактических заказов.' },
    { icon: 'ri-line-chart-line', title: 'Себестоимость и маржа', text: 'Видите выручку, себестоимость и маржу, а не только оборот. Акты сверок с покупателями и поставщиками.' },
    { icon: 'ri-truck-line', title: 'Накладные и доставка', text: 'Печать накладных на чековой ленте и сводок на A4. Курьер видит маршрут и делает фотоотчёт о доставке.' },
    { icon: 'ri-exchange-line', title: 'Связь с 1С и Telegram', text: 'Заказы уходят в 1С, менеджеры получают уведомления в Telegram, данные не вводят дважды.' },
];

const PRICES = [
    { price: 'от 350 000 ₸', title: 'Каталог, запись, заявки', text: 'Точки видят каталог и оформляют заказ, вы получаете заявки в одном месте.' },
    { price: 'от 700 000 ₸', title: 'Личный кабинет, оплата', text: 'У каждой точки свой кабинет с историей заказов и оплатой.' },
    { price: 'от 900 000 ₸', title: 'CRM, интеграции, отчёты', text: 'Склад, техкарты, интеграция с 1С, отчёты по марже.' },
];

const CASES = ['fabrika-erp', 'pastry-studio'] as const;

export default function BakeryLanding() {
    return (
        <div className="bg-transparent text-black font-sans min-h-screen transition-colors duration-300 relative">
            <ScrollEffects />
            <Header />

            <main className="relative z-10 px-4 md:px-6 pt-4 md:pt-6">
                <section className="grid-border bg-white p-6 min-[400px]:p-8 md:p-12 xl:p-20 mb-8 fade-in-section">
                    <p className="text-sm font-bold uppercase tracking-widest opacity-50 mb-4">Разработка для производства</p>
                    <h1 className="text-3xl md:text-5xl xl:text-6xl font-bold uppercase leading-none tracking-tighter max-w-4xl">
                        ERP для пекарни и цеха выпечки
                    </h1>
                    <p className="mt-6 md:mt-8 text-lg md:text-2xl leading-relaxed font-medium max-w-3xl">
                        Заказы от кофеен, план производства, склад и маржа в одной системе. Делаю под ваш процесс, а не подгоняю вас под коробочную программу.
                    </p>
                    <p className="mt-4 text-base md:text-lg leading-relaxed font-medium opacity-70 max-w-3xl">
                        Я Абзал Толемби, разработчик из Алматы. Работаю с клиентами по всему Казахстану. Моя ERP ведёт цех выпечки в Астане, а через мой портал каждый день заказывают 70+ точек.
                    </p>
                    <a href="#contact" className="mt-8 inline-flex items-center gap-2 bg-black text-white px-8 py-4 text-base md:text-lg font-bold uppercase tracking-widest rounded-full hover:opacity-80 transition-opacity">
                        Обсудить проект <i className="ri-arrow-down-line"></i>
                    </a>
                </section>

                <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 grid-border bg-white mb-8 overflow-hidden fade-in-section">
                    {MODULES.map((m, i) => (
                        <div key={m.title} className={`p-6 md:p-8 lg:p-10 border-b-grid ${i % 3 !== 2 ? 'lg:border-r-grid' : ''} ${i % 2 === 0 ? 'md:border-r-grid lg:border-r-grid' : ''}`}>
                            <i className={`${m.icon} text-3xl block mb-4 leading-none`}></i>
                            <h2 className="text-lg md:text-xl font-bold uppercase mb-2">{m.title}</h2>
                            <p className="text-sm md:text-base opacity-80 leading-relaxed font-medium">{m.text}</p>
                        </div>
                    ))}
                </section>

                <section className="grid-border bg-white p-6 md:p-12 mb-8 fade-in-section">
                    <h2 className="text-2xl md:text-4xl font-bold uppercase tracking-tighter mb-6">Когда нужна своя система, а когда хватит готовой</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 text-base md:text-lg leading-relaxed font-medium">
                        <div className="p-5 md:p-6 bg-black/5 rounded-2xl">
                            <h3 className="text-sm font-bold uppercase tracking-widest mb-3">Хватит готового (iiko, 1С)</h3>
                            <p>Одна точка или несколько, простые процессы, нет оптовых заказов от кофеен. Тогда разработка с нуля будет дороже, чем лицензии, и я скажу вам об этом на первом разборе.</p>
                        </div>
                        <div className="p-5 md:p-6 bg-black text-white rounded-2xl">
                            <h3 className="text-sm font-bold uppercase tracking-widest mb-3 opacity-70">Нужна своя система</h3>
                            <p>Цех поставляет продукцию точкам, заказы идут в WhatsApp, есть дедлайны, свои техкарты и нужны личные кабинеты для клиентов. Готовые программы под это подстраивают с трудом.</p>
                        </div>
                    </div>
                </section>

                <section className="grid-border bg-white mb-8 overflow-hidden fade-in-section">
                    <h2 className="p-6 md:px-12 md:py-8 border-b-grid text-xl md:text-2xl font-bold uppercase tracking-tighter">Что я уже сделал для производств</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2">
                        {CASES.map((slug, i) => {
                            const p = getProject(slug, 'ru')!;
                            return (
                                <Link
                                    key={slug}
                                    href={`/projects/${slug}`}
                                    className={`group p-6 md:p-10 flex flex-col gap-5 hover:bg-black/5 transition-colors ${i === 0 ? 'border-b-grid md:border-b-0 md:border-r-grid' : ''}`}
                                >
                                    <div className="relative aspect-video rounded-lg overflow-hidden border border-black/10 bg-zinc-100">
                                        <Image src={p.images[0]} alt={`${p.titleLines.join(' ')}: ${p.category}`} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-top group-hover:scale-105 transition-transform duration-500" />
                                    </div>
                                    <div>
                                        <span className="block text-xs font-bold uppercase tracking-widest opacity-50 mb-2">{p.category}</span>
                                        <span className="flex items-center justify-between gap-4 text-2xl font-bold uppercase tracking-tight">
                                            {p.titleLines.join(' ')}
                                            <i className="ri-arrow-right-line group-hover:translate-x-1 transition-transform"></i>
                                        </span>
                                        <p className="mt-3 text-sm md:text-base opacity-80 leading-relaxed font-medium">{p.description}</p>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </section>

                <section className="grid-border bg-white mb-8 overflow-hidden fade-in-section">
                    <h2 className="p-6 md:px-12 md:py-8 border-b-grid text-xl md:text-2xl font-bold uppercase tracking-tighter">Сколько стоит и сколько времени</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3">
                        {PRICES.map((p, i) => (
                            <div key={p.title} className={`p-6 md:p-10 ${i < PRICES.length - 1 ? 'border-b-grid md:border-b-0 md:border-r-grid' : ''}`}>
                                <p className="text-3xl md:text-4xl font-bold tracking-tighter mb-3 whitespace-nowrap">{p.price}</p>
                                <h3 className="text-base font-bold uppercase mb-2">{p.title}</h3>
                                <p className="text-sm md:text-base opacity-80 leading-relaxed font-medium">{p.text}</p>
                            </div>
                        ))}
                    </div>
                    <p className="p-6 md:px-12 md:py-6 border-t-grid text-base font-medium opacity-80">
                        Первая версия от 2 недель, результат показываю каждую неделю. Точную цену называю после бесплатного разбора процесса.
                    </p>
                </section>

                <section className="grid-border bg-white p-6 md:p-12 mb-8 fade-in-section">
                    <h2 className="text-2xl md:text-4xl font-bold uppercase tracking-tighter mb-6">Частые вопросы</h2>
                    <div className="divide-y divide-black/10">
                        {BAKERY_FAQ.map((item) => (
                            <details key={item.q} className="group py-4">
                                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none text-lg md:text-xl font-bold">
                                    {item.q}
                                    <i className="ri-add-line text-2xl shrink-0 group-open:rotate-45 transition-transform"></i>
                                </summary>
                                <p className="mt-3 text-base md:text-lg leading-relaxed font-medium opacity-80 max-w-3xl">{item.a}</p>
                            </details>
                        ))}
                    </div>
                </section>

                <Contact />
            </main>

            <Footer />
        </div>
    );
}
