'use client';

import { useTranslations } from 'next-intl';

export default function BusinessPage() {
  const t = useTranslations();

  const businessAreas = [
    {
      title: '청정에너지 개발',
      description: '태양광, 바이오가스 등 재생에너지 프로젝트 개발 및 운영',
      icon: '☀️',
      features: [
        '태양광 발전소 개발 (300MW+)',
        '바이오가스 에너지 시스템',
        'ESS 에너지 저장 시스템',
        '스마트 그리드 솔루션'
      ]
    },
    {
      title: '국제감축사업',
      description: '온실가스 감축 및 탄소배출권 거래',
      icon: '🌍',
      features: [
        '탄소감축 프로젝트 개발',
        'CDM/VCS 방법론 적용',
        '탄소배출권 발행 및 거래',
        'MRV 시스템 구축'
      ]
    },
    {
      title: 'EV 전환 사업',
      description: '전기차 보급 및 충전 인프라 구축',
      icon: '🚗',
      features: [
        '전기차 전환 프로그램',
        '충전 인프라 구축',
        '탄소감축 인증',
        '지속가능한 모빌리티'
      ]
    }
  ];

  return (
    <div className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {t('business.title')}
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('business.description')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {businessAreas.map((area, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow">
              <div className="text-5xl mb-4 text-center">{area.icon}</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3 text-center">
                {area.title}
              </h3>
              <p className="text-gray-600 mb-6 text-center">
                {area.description}
              </p>
              <ul className="space-y-2">
                {area.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <svg className="w-5 h-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
