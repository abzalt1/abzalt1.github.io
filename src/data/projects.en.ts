import type { Project } from './projects';

// English copy for each case. Fields left out fall back to the Russian original;
// `stackInfo` and `shotTitles` follow the order of the project's `stack` and `shots`.
export type ProjectTranslation = Partial<Pick<Project, 'category' | 'description' | 'summary' | 'result' | 'tasks' | 'challenge' | 'linkLabel' | 'stage'>> & {
    stackInfo?: string[];
    shotTitles?: string[];
};

export const projectsEn: Record<string, ProjectTranslation> = {
    'fabrika-erp': {
        category: 'ERP system / Food production',
        description: 'Custom ERP for a bakery and ready-meal kitchen: coffee-shop orders, production planning, multi-warehouse inventory, recipe cards, invoices, couriers and real-time margin.',
        shotTitles: ['Dashboard', 'Orders', 'Recipe write-offs', 'Recipe card', 'Purchases by period', 'Reconciliation', 'Outlets and courier', 'Phone: orders and kitchen'],
        summary: 'A custom ERP for a bakery and ready-meal kitchen in Astana replaced an off-the-shelf system and order-taking over WhatsApp. Orders turn into a production plan automatically, ingredients are written off by recipe cards, and ==the owner sees revenue, cost and margin in real time==.',
        result: 'A custom ERP for a bakery and ready-meal kitchen in Astana replaced an off-the-shelf system and order-taking over WhatsApp. The whole cycle, from a coffee shop placing an order to flour leaving the warehouse, now runs in one system: orders turn into a production plan automatically, ingredients are written off by recipe cards, and the owner sees revenue, cost and margin in real time.',
        tasks: [
            'Role-based PWA: separate interfaces for coffee-shop managers, the kitchen, couriers, the accountant and admins, with flexible permissions.',
            'Order intake with cut-offs: the main order for tomorrow closes at 22:00, plus urgent same-day top-ups, with server-side time checks in the local timezone.',
            'Production plan: an automatic daily summary of items across all orders for the kitchen, and order tracking from “In preparation” to “Delivered”.',
            'Inventory: stock across several warehouses, goods receipts, transfers, stock-takes and write-offs, with printing and Excel export for audits.',
            'Recipe cards: the composition of every product and semi-finished item, so raw materials are written off automatically based on actual orders.',
            'Financial reporting: reconciliation statements with customers and suppliers, stock movement, and a cost-vs-revenue report with margin.',
            'Documents: bulk printing of invoices on 58/80 mm receipt printers and A4 summaries via server-side PDF generation.',
            'Courier module: a daily delivery route and photo proof of handover, with automatic image compression.',
            'Production infrastructure: own VPS, zero-downtime blue/green deploys, a watchdog, automatic backups and external uptime monitoring.',
        ],
        challenge: 'The kitchen supplies baked goods and ready meals to 50+ outlets. Accounting ran in a boxed system, orders came in over WhatsApp, and there was no reporting on deliveries at all. The boxed software was built for everyone at once, and bending the kitchen’s workflow around it was painful. The owner needed a tool that fits exactly how this business works.',
        stackInfo: [
            'App Router, Server Actions and a standalone build for a self-hosted server.',
            'PostgreSQL + Auth + Row Level Security for role-based access.',
            'Responsive admin panel and mobile accounts.',
            'Installable on phones, offline mode and push notifications for orders.',
            'Storage for product photos and courier photo reports.',
            'Server-side generation of invoices and reports for printing.',
            'Self-hosted, blue/green deploys via systemd and rate limiting in nginx.',
        ],
    },
    'urban-origin-erp': {
        category: 'Order management system / Garment manufacturing',
        stage: 'Phase 1 live · phase 2 in development',
        description: 'Order management system for a garment factory in Almaty: cost calculation, quotes, contracts and closing documents in one click, production stages, print film layout, expenses via Telegram and a link to MoySklad.',
        shotTitles: ['Deal costing', 'Production', 'Print film layout', 'Deals', 'On a phone'],
        summary: 'A deal lives in one app from the first estimate to the closing documents. Prices come from reference data, ==the contract, invoice and waybill build themselves==, and the order reaches MoySklad without retyping.',
        result: 'A deal now lives in one app from the first estimate to the closing documents. Prices come from reference data, the contract, invoice and waybill build themselves, and the order reaches MoySklad without retyping. The workshop tracks its stages in the same place, and logos from different deals are laid out on print film automatically.',
        tasks: [
            'Costing from reference data: fabric, sewing shop, printing and trims give the unit cost, markup and price with and without VAT. Anything the app filled in itself is flagged, and prices can’t be approved until a person has checked it.',
            'DTF print layout: logos from different deals share strips of film, small ones fill the gaps beside large ones. The app calculates two layouts, keeps the one that uses less film and exports a full-size PDF.',
            'Documents in one click: PDF quote, contract and specification in Word, invoice, waybill and acceptance act in Excel. No duplicate numbers, amounts in words, two legal entities: with and without VAT.',
            'Production: stages from purchasing to delivery, owner and deadline edited right in the table, everyone has their own task list.',
            'Expenses via Telegram: an employee messages the bot “fabric at 3000, 500 m”, the bot works out the total and records it in the deal.',
            'MoySklad: a deal creates an order there with the same number, status changes go there automatically, payments and debt are read back. The link runs through a separate service that only lets approved actions through and can’t delete anything.',
            'History: 270+ orders from MoySklad and 300+ old specifications with sketches moved into the app. The archive is searchable, and an old order can be repeated.',
            'Mobile: the app installs to the home screen, and tables turn into cards.',
            'Reliability: roles with different access, an action log, a server in Kazakhstan, nightly backups with tested restores and about a thousand automated tests.',
        ],
        challenge: 'One deal lived in several places: prices were calculated in a copy of a Google Sheet, the contract and specification were typed in Word by hand (numbers and amounts in words too, with mistakes), the order was re-entered in MoySklad, and production was tracked in Asana. Logos were laid out on print film by hand in Corel. Repeating an old order meant hunting through 300+ specification sheets. The owner needed one app built around how the factory actually works.',
        stackInfo: [
            'App Router and Server Actions: UI and server logic in one app.',
            'Linked data client → deal → items → documents, transactions and migrations in the repo.',
            'Orders, statuses and payments with rate limiting and an exchange log.',
            'A CRM deal is carried over into the app.',
            'Contracts, invoices, waybills and quotes are generated on the server.',
            'The bot takes expenses as messages and replies about cash advances.',
            'Server in Kazakhstan, automatic HTTPS, nightly backups with restic.',
        ],
    },
    'pastry-studio': {
        category: 'B2B portal / Food production',
        description: 'Wholesale B2B ordering portal for 70+ partner outlets: orders from a phone before the cut-off, two-way integration with the accounting system (1C), Telegram notifications and analytics.',
        shotTitles: ['Order from a message', 'New order', 'Office account', 'Order adjustment', 'Summary and invoices'],
        summary: 'Outlets place orders from their phones before the evening cut-off, every order goes straight into 1C, the accounting system, and the kitchen’s consolidated sheet builds itself. ==70+ outlets order through the portal every day==, and nobody re-types orders by hand anymore.',
        result: 'Outlets place orders from their phones before the evening cut-off, every order goes straight into 1C, the accounting system, and the kitchen’s consolidated sheet builds itself. 70+ outlets order through the portal every day, and nobody re-types orders by hand anymore.',
        tasks: [
            'Two-way integration with 1C: orders go there automatically and statuses come back to the portal. If 1C doesn’t respond, the portal retries every 15 minutes, up to five times, and reports the error in Telegram.',
            'Order from a message: an outlet pastes text or an image with the order, and the portal recognizes the items and fills in the quantities. Anything it can’t match is listed separately.',
            'Rules enforced by the database: intake closes at 21:00 (22:00 in Karaganda and Temirtau), prices come from the catalog, and a second order for the same day is rejected.',
            'Order adjustments: an admin changes quantities and gives a reason, which is printed on the invoice. The corrected order goes to 1C again.',
            'Printing for the kitchen: a summary of all orders for the day, a note for the bakers, and invoices, up to four per A4 sheet.',
            'No developer needed: the owner adds outlets and products, sets prices by city and resets passwords.',
            'Roles and access: a barista sees their own coffee shop, a manager sees their chain of outlets, the office and admins have separate accounts.',
            'Analytics: sales by product and outlet for any period, with Excel exports for accounting.',
        ],
        challenge: 'Partner coffee shops sent their orders over WhatsApp, and collecting them from chats was a mess. Everything after that was manual: orders were re-entered into 1C, and a staff member put together the summary for the kitchen. The goal was a portal where outlets place orders themselves before the cut-off, orders go straight into 1C, and the kitchen summary is generated automatically.',
        stackInfo: [
            'App Router, SSR and API routes for server logic.',
            'PostgreSQL + Auth + Row Level Security for a multi-tenant architecture.',
            'Utility-first, mobile-first styling.',
            'REST API for sending orders to 1C and receiving statuses back.',
            'Automated notifications about order statuses (sent to 1C, errors).',
            'Hosting and auto-deploys from GitHub.',
        ],
    },
    'urban-origin': {
        category: 'Landing page / Merch manufacturing',
        description: 'Landing page for a merch and corporate uniform manufacturer in Almaty: an order quiz-calculator, a catalog of 31 models, leads with UTM tags in Bitrix24 and conversions for Meta and Google Ads.',
        shotTitles: ['First screen', 'Catalog', 'Case studies', 'Comparison', 'Audiences', 'Quality', 'Quiz-calculator'],
        summary: 'A redesign of the landing page for a garment factory that makes merch and uniforms wholesale from 50 units. Instead of a “name and phone” form, the client answers three questions, and ==the manager gets a ready request in Bitrix24==.',
        result: 'A redesign of the landing page for a garment factory that makes merch and uniforms wholesale from 50 units. Instead of a “name and phone” form, the client answers three questions: what to make, how many and by when. The manager gets a ready request in Bitrix24, and Meta and Google ads learn from real leads, not clicks.',
        tasks: [
            'A two-step quiz-calculator: products, quantity and deadline first, then contacts. Requests under 50 units are flagged as low priority right away.',
            'Lead analytics: every lead goes to Google Ads and Meta with its own ID, a WhatsApp click counts as a separate conversion, and first-visit UTM tags and gclid/fbclid are saved with the request.',
            'Catalog: 31 models in four categories, each with its own swipeable gallery.',
            'A “sample first, then the run” block and a “how it usually goes” vs “with Urban Origin” comparison answer a buyer’s main fears.',
            'Tabs for four audiences: IT companies, retail chains, schools and universities, events.',
            'Production videos load only when scrolled into view, so the first screen opens fast.',
            'SEO: headings for merch and corporate apparel searches, LocalBusiness markup for search engines.',        ],
        stackInfo: [
            'Static build: the page arrives as ready HTML and opens fast even on mobile data.',
            'Quiz leads reach the CRM through a server-side /api/lead together with the answers and UTM tags.',
            'Lead and Contact events with the request ID to optimize Instagram and Facebook ads.',
            'Two conversions: a quiz lead and a WhatsApp click.',
            'Background production videos without loading the site’s own server.',
            'Own server with automatic HTTPS.',
        ],
    },
};
