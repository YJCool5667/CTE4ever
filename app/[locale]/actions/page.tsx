'use client';

import { useTranslations } from 'next-intl';

export default function ActionsPage() {
  const t = useTranslations();

  const activities = [
    {
      date: '2024.12',
      title: '라오스 에너지부 협력 MOU 체결',
      description: '재생에너지 개발 및 탄소감축 사업 협력을 위한 양해각서 체결',
      image: '🤝'
    },
    {
      date: '2024.11',
      title: '우돔싸이 100MW 태양광 프로젝트 착공',
      description: '라오스 최대 규모 태양광 발전소 건설 시작',
      image: '🏗️'
    },
    {
      date: '2024.09',
      title: 'EV 충전 인프라 확장',
      description: '비엔티안 지역 50개소 급속 충전소 설치 완료',
      image: '🔌'
    },
    {
      date: '2024.07',
      title: '바이오가스 플랜트 준공',
      description: '20개 친환경 농장 연계 바이오가스 발전 시스템 가동',
      image: '🌱'
    },
    {
      date: '2024.05',
      title: '탄소감축 인증 획득',
      description: 'VCS(Verified Carbon Standard) 인증 획득',
      image: '✅'
    },
    {
      date: '2024.03',
      title: '지역사회 교육 프로그램 시작',
      description: '재생에너지 기술 교육 및 인력 양성 프로그램 개시',
      image: '🎓'
    }
  ];

  return (
    <div className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {t('actions.title')}
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('actions.description')}
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-green-200" />

          {/* Activities */}
          <div className="space-y-12">
            {activities.map((activity, index) => (
              <div
                key={index}
                className={`flex flex-col md:flex-row items-center gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Content */}
                <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                  <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
                    <div className="text-sm text-green-600 font-semibold mb-2">
                      {activity.date}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {activity.title}
                    </h3>
                    <p className="text-gray-700">
                      {activity.description}
                    </p>
                  </div>
                </div>

                {/* Center dot */}
                <div className="hidden md:block relative z-10">
                  <div className="w-16 h-16 bg-white border-4 border-green-500 rounded-full flex items-center justify-center text-2xl shadow-lg">
                    {activity.image}
                  </div>
                </div>

                {/* Spacer */}
                <div className="hidden md:block w-5/12" />
              </div>
            ))}
          </div>
        </div>

        {/* Gallery Section */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Photo Gallery
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="aspect-video bg-gradient-to-br from-green-100 to-blue-100 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow flex items-center justify-center"
              >
                <div className="text-5xl">📸</div>
              </div>
            ))}
          </div>
        </div>

        {/* Partnership */}
        <div className="mt-20 bg-white rounded-xl p-12">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
            Our Partners
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            정부기관, 국제기구, 민간기업과 함께 지속가능한 미래를 만들어갑니다
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {['🏛️', '🌍', '🏢', '🤝'].map((emoji, i) => (
              <div
                key={i}
                className="aspect-square bg-gray-50 rounded-lg flex items-center justify-center text-6xl hover:bg-gray-100 transition-colors"
              >
                {emoji}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
