'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useTranslations, useLocale } from 'next-intl';
import { useState } from 'react';

export default function Header() {
  const t = useTranslations();
  const locale = useLocale();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = [
    { name: t('nav.home'), href: `/${locale}` },
    { name: t('nav.about'), href: `/${locale}/about` },
    { name: t('nav.business'), href: `/${locale}/business` },
    { name: t('nav.projects'), href: `/${locale}/projects` },
    { name: t('nav.impact'), href: `/${locale}/impact` },
    { name: t('nav.actions'), href: `/${locale}/actions` },
    { name: t('nav.contact'), href: `/${locale}/contact` },
  ];

  const languages = [
    { code: 'ko', flag: '/flag_kr.png', name: '한국어' },
    { code: 'en', flag: '/flag_us.png', name: 'English' },
    { code: 'lo', flag: '/flag_la.png', name: 'ລາວ' },
  ];

  return (
    <nav className="bg-white shadow-lg fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href={`/${locale}`} className="flex items-center">
              <Image
                src="/CTE_blue_ver2.png"
                alt="CTE Logo"
                width={120}
                height={24}
                className="h-6 w-auto"
              />
              <span className="ml-2 text-sm text-gray-600 hidden lg:inline">
                {t('common.company_name')}
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-gray-700 hover:text-green-600 transition-colors font-medium"
              >
                {item.name}
              </Link>
            ))}

            {/* Language Switcher */}
            <div className="flex items-center space-x-3">
              {languages.map((lang) => (
                <Link
                  key={lang.code}
                  href={`/${lang.code}`}
                  title={lang.name}
                  className={`${
                    locale === lang.code ? 'ring-2 ring-green-600 rounded' : ''
                  }`}
                >
                  <Image
                    src={lang.flag}
                    alt={lang.code.toUpperCase()}
                    width={24}
                    height={16}
                    className="flag"
                  />
                </Link>
              ))}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-700 hover:text-green-600"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {mobileMenuOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block px-3 py-2 text-gray-700 hover:text-green-600 hover:bg-gray-50 rounded-md"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="flex items-center space-x-3 px-3 pt-3">
                {languages.map((lang) => (
                  <Link
                    key={lang.code}
                    href={`/${lang.code}`}
                    title={lang.name}
                    className={`${
                      locale === lang.code ? 'ring-2 ring-green-600 rounded' : ''
                    }`}
                  >
                    <Image
                      src={lang.flag}
                      alt={lang.code.toUpperCase()}
                      width={24}
                      height={16}
                      className="flag"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
