import React from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Политика конфиденциальности | abzalt1.dev',
  alternates: { canonical: '/privacy', languages: { ru: '/privacy', en: '/en/privacy' } },
};

export default function PrivacyPolicy() {
  return (
    <>
      <Header />

      <main className="wrap max-w-4xl pt-6 pb-16">
        <div className="mb-6">
          <Link href="/" className="link">
            ← На главную
          </Link>
        </div>

        <h1 className="text-[clamp(28px,5vw,56px)] mb-10 break-words">Политика конфиденциальности</h1>
        
        <div className="sheet p-6 md:p-12 space-y-8">
          <section>
            <h2 className="text-2xl mb-3">1. Общие положения</h2>
            <p>
              Настоящая политика конфиденциальности составлена в соответствии с требованиями законодательства и определяет порядок обработки персональных данных и меры по обеспечению безопасности персональных данных на сайте abzalt1.dev (далее — Оператор).
            </p>
          </section>

          <section>
            <h2 className="text-2xl mb-3">2. Какие данные мы собираем</h2>
            <p>
              На сайте могут собираться следующие данные с помощью сервисов веб-аналитики (например, Meta Pixel, Yandex Metrica, Google Analytics):
            </p>
            <ul className="list-disc pl-5 mt-4 space-y-2">
              <li>IP-адрес пользователя;</li>
              <li>Данные о типе браузера и операционной системе;</li>
              <li>Информация о действиях на сайте (клики по кнопкам мессенджеров, переходы между страницами);</li>
              <li>Файлы cookie (куки).</li>
            </ul>
            <p className="mt-4">
              Мы не собираем ваше имя, номер телефона или другие идентифицирующие данные напрямую, если вы сами не передали их при обращении в мессенджеры.
            </p>
          </section>

          <section>
            <h2 className="text-2xl mb-3">3. Цели обработки данных</h2>
            <p>
              Собранные обезличенные данные используются исключительно для:
            </p>
            <ul className="list-disc pl-5 mt-4 space-y-2">
              <li>Улучшения работы сайта и его содержания;</li>
              <li>Аналитики посещаемости;</li>
              <li>Оптимизации таргетированной рекламы (ретаргетинг).</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl mb-3">4. Использование файлов Cookie и Пикселей</h2>
            <p>
              Сайт использует файлы cookie и аналогичные технологии отслеживания (Meta Pixel, Yandex Metrica). При первом посещении сайта вам показывается баннер, в котором вы можете отказаться от использования этих технологий — после отказа скрипты аналитики и рекламных пикселей не загружаются. Вы можете изменить своё решение в любой момент, очистив данные сайта (localStorage) в настройках браузера.
            </p>
          </section>

          <section>
            <h2 className="text-2xl mb-3">5. Обратная связь</h2>
            <p>
              Пользователь может получить любые разъяснения по интересующим вопросам, касающимся обработки его персональных данных, обратившись к Оператору через Telegram: <strong>@abzalt1</strong> или WhatsApp.
            </p>
          </section>
        </div>
      </main>
      
      <Footer />
    </>
  );
}
