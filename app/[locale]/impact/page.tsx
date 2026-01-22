'use client';

import { useTranslations } from 'next-intl';

export default function ImpactPage() {
  const t = useTranslations();

  return (
    <div className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {t('impact.title')}
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('impact.description')}
          </p>
        </div>

        {/* Environmental Impact */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Environmental Impact
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-green-50 p-8 rounded-lg text-center">
              <div className="text-5xl mb-4">🌱</div>
              <div className="text-3xl font-bold text-green-600 mb-2">150k tCO₂</div>
              <div className="text-gray-700">Annual Carbon Reduction</div>
            </div>
            <div className="bg-blue-50 p-8 rounded-lg text-center">
              <div className="text-5xl mb-4">⚡</div>
              <div className="text-3xl font-bold text-blue-600 mb-2">300MW+</div>
              <div className="text-gray-700">Clean Energy Capacity</div>
            </div>
            <div className="bg-yellow-50 p-8 rounded-lg text-center">
              <div className="text-5xl mb-4">🏡</div>
              <div className="text-3xl font-bold text-yellow-600 mb-2">60,000+</div>
              <div className="text-gray-700">Households Powered</div>
            </div>
            <div className="bg-purple-50 p-8 rounded-lg text-center">
              <div className="text-5xl mb-4">🌳</div>
              <div className="text-3xl font-bold text-purple-600 mb-2">750k</div>
              <div className="text-gray-700">Trees Equivalent</div>
            </div>
          </div>
        </div>

        {/* Social Impact */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Social Impact
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white border-2 border-gray-200 p-8 rounded-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">🤝 Job Creation</h3>
              <p className="text-gray-700 mb-4">
                500+ 직접 고용, 2,000+ 간접 고용 창출로 지역 경제 발전에 기여
              </p>
              <ul className="space-y-2 text-gray-600">
                <li>• 기술 인력 양성</li>
                <li>• 현지 채용 우선</li>
                <li>• 지속적인 교육 프로그램</li>
              </ul>
            </div>
            <div className="bg-white border-2 border-gray-200 p-8 rounded-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">👥 Community</h3>
              <p className="text-gray-700 mb-4">
                지역사회와 함께 성장하는 지속가능한 발전 모델 구축
              </p>
              <ul className="space-y-2 text-gray-600">
                <li>• 지역 파트너십</li>
                <li>• 교육 지원</li>
                <li>• 인프라 개선</li>
              </ul>
            </div>
            <div className="bg-white border-2 border-gray-200 p-8 rounded-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">🎓 Education</h3>
              <p className="text-gray-700 mb-4">
                재생에너지 전문 인력 양성 및 기술 이전 프로그램 운영
              </p>
              <ul className="space-y-2 text-gray-600">
                <li>• 기술 교육</li>
                <li>• 인턴십 프로그램</li>
                <li>• 장학금 지원</li>
              </ul>
            </div>
          </div>
        </div>

        {/* UN SDGs */}
        <div>
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
            UN Sustainable Development Goals
          </h2>
          <p className="text-center text-gray-600 mb-12">
            CTE는 UN의 지속가능발전목표(SDGs) 달성에 기여합니다
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-green-400 to-green-600 p-6 rounded-lg text-white text-center">
              <div className="text-3xl font-bold mb-2">7</div>
              <div className="text-sm">Affordable & Clean Energy</div>
            </div>
            <div className="bg-gradient-to-br from-blue-400 to-blue-600 p-6 rounded-lg text-white text-center">
              <div className="text-3xl font-bold mb-2">8</div>
              <div className="text-sm">Decent Work & Economic Growth</div>
            </div>
            <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 p-6 rounded-lg text-white text-center">
              <div className="text-3xl font-bold mb-2">11</div>
              <div className="text-sm">Sustainable Cities</div>
            </div>
            <div className="bg-gradient-to-br from-purple-400 to-purple-600 p-6 rounded-lg text-white text-center">
              <div className="text-3xl font-bold mb-2">13</div>
              <div className="text-sm">Climate Action</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
