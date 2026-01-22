'use client';

import { useTranslations } from 'next-intl';

export default function AboutPage() {
  const t = useTranslations();

  return (
    <div className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {t('about.title')}
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('about.description')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-16">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Our Mission</h2>
            <p className="text-gray-700 leading-relaxed">
              CTE는 기후변화 대응과 지속가능한 에너지 전환을 선도하는 기업입니다. 
              라오스를 중심으로 청정에너지 개발, 탄소감축 사업, EV 전환 프로그램을 
              통해 탄소중립 실현에 기여하고 있습니다.
            </p>
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Our Vision</h2>
            <p className="text-gray-700 leading-relaxed">
              우리는 혁신적인 기후기술과 지속가능한 에너지 솔루션을 통해 
              더 나은 미래를 만들어갑니다. 환경 보호와 경제 발전이 조화를 
              이루는 세상을 목표로 합니다.
            </p>
          </div>
        </div>

        {/* Core Values */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Core Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-green-50 p-8 rounded-lg text-center">
              <div className="text-4xl mb-4">🌱</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Sustainability
              </h3>
              <p className="text-gray-700">
                지속가능한 에너지 솔루션으로 환경을 보호합니다
              </p>
            </div>

            <div className="bg-blue-50 p-8 rounded-lg text-center">
              <div className="text-4xl mb-4">🔬</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Innovation
              </h3>
              <p className="text-gray-700">
                혁신적인 기술로 기후변화에 대응합니다
              </p>
            </div>

            <div className="bg-yellow-50 p-8 rounded-lg text-center">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Partnership
              </h3>
              <p className="text-gray-700">
                지역사회와 함께 성장하는 가치를 창출합니다
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
