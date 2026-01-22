'use client';

import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';

export default function HomePage() {
  const t = useTranslations();
  const locale = useLocale();

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-50 to-blue-50 min-h-screen flex items-center">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-10" 
          style={{ backgroundImage: "url('https://page.gensparksite.com/slides_images/feffa2bab82e52cc821141d5f0d2c594.jpg')" }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
          <div className="mb-8">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-4">
              <span className="text-green-600">{t('home.title')}</span>
            </h1>
            <p className="text-xl text-gray-600 mb-2">{t('home.subtitle')}</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8 whitespace-pre-line">
              {t('home.heading')}
            </h2>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="text-3xl font-bold text-green-600 mb-2">
                {t('home.stats.solar.value')}
              </div>
              <div className="text-gray-700">{t('home.stats.solar.label')}</div>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="text-3xl font-bold text-green-600 mb-2">
                {t('home.stats.farms.value')}
              </div>
              <div className="text-gray-700">{t('home.stats.farms.label')}</div>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="text-3xl font-bold text-green-600 mb-2">
                {t('home.stats.carbon.value')}
              </div>
              <div className="text-gray-700">{t('home.stats.carbon.label')}</div>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="text-3xl font-bold text-green-600 mb-2">
                {t('home.stats.ev.value')}
              </div>
              <div className="text-gray-700">{t('home.stats.ev.label')}</div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={`/${locale}/about`}
              className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors inline-block"
            >
              {t('home.cta.about')}
            </Link>
            <Link
              href={`/${locale}/projects`}
              className="bg-white text-green-600 border-2 border-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors inline-block"
            >
              {t('home.cta.projects')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
