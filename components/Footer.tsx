'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useTranslations, useLocale } from 'next-intl';

export default function Footer() {
  const t = useTranslations();
  const locale = useLocale();

  return (
    <footer className="bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="mb-4">
              <Image
                src="/CTE_White.png"
                alt="CTE Logo"
                width={120}
                height={24}
                className="h-6 w-auto"
              />
            </div>
            <p className="text-gray-300 mb-4">{t('footer.tagline')}</p>
          </div>

          {/* Business Areas */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{t('footer.business.title')}</h3>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link href={`/${locale}/business`} className="hover:text-green-400 transition-colors">
                  {t('footer.business.clean_energy')}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/business`} className="hover:text-green-400 transition-colors">
                  {t('footer.business.mitigation')}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/business`} className="hover:text-green-400 transition-colors">
                  {t('footer.business.ev')}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/actions`} className="hover:text-green-400 transition-colors">
                  {t('footer.business.actions')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Key Projects */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{t('footer.projects.title')}</h3>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link href={`/${locale}/projects`} className="hover:text-green-400 transition-colors">
                  {t('footer.projects.oudomxay')}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/projects`} className="hover:text-green-400 transition-colors">
                  {t('footer.projects.biogas')}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/projects`} className="hover:text-green-400 transition-colors">
                  {t('footer.projects.mitigation')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{t('footer.contact.title')}</h3>
            <div className="space-y-2 text-gray-300">
              <p className="flex items-center">
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
                <a href={`mailto:${t('footer.contact.email')}`} className="hover:text-green-400 transition-colors">
                  {t('footer.contact.email')}
                </a>
              </p>
              <p className="flex items-start">
                <svg className="w-5 h-5 mr-2 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                <span>{t('footer.contact.address')}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>{t('footer.copyright')}</p>
        </div>
      </div>
    </footer>
  );
}
