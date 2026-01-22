'use client';

import { useTranslations, useLocale } from 'next-intl';
import { useState, useEffect } from 'react';
import Image from 'next/image';

interface Project {
  id: string;
  title: string;
  category: string;
  location: string;
  capacity: string;
  status: string;
  description: string;
  image: string;
  features: string[];
  timeline: string;
  carbonReduction: string;
}

export default function ProjectsPage() {
  const t = useTranslations();
  const locale = useLocale();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load projects based on locale
    fetch(`/data/projects-${locale}.json`)
      .then(res => res.json())
      .then(data => {
        setProjects(data.projects);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error loading projects:', err);
        setLoading(false);
      });
  }, [locale]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {t('projects.title')}
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('projects.description')}
          </p>
        </div>

        <div className="space-y-16">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className={`flex flex-col ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              } gap-8 items-center bg-gray-50 rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow`}
            >
              {/* Project Image */}
              <div className="w-full md:w-1/2">
                <div className="relative h-64 md:h-80 bg-gradient-to-br from-green-100 to-blue-100 rounded-lg overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-6xl">{project.category.includes('Solar') || project.category.includes('แສง') ? '☀️' : project.category.includes('Biogas') || project.category.includes('ໄບໂອ') ? '🌱' : '🚗'}</div>
                  </div>
                </div>
              </div>

              {/* Project Info */}
              <div className="w-full md:w-1/2 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold">
                    {project.category}
                  </span>
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">
                    {project.status}
                  </span>
                </div>

                <h2 className="text-3xl font-bold text-gray-900">
                  {project.title}
                </h2>

                <p className="text-gray-700 leading-relaxed">
                  {project.description}
                </p>

                <div className="grid grid-cols-2 gap-4 py-4">
                  <div>
                    <div className="text-sm text-gray-600">📍 Location</div>
                    <div className="font-semibold text-gray-900">{project.location}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">⚡ Capacity</div>
                    <div className="font-semibold text-gray-900">{project.capacity}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">📅 Timeline</div>
                    <div className="font-semibold text-gray-900">{project.timeline}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">🌿 CO₂ Reduction</div>
                    <div className="font-semibold text-green-600">{project.carbonReduction}</div>
                  </div>
                </div>

                <ul className="space-y-2">
                  {project.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <svg className="w-5 h-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Impact Summary */}
        <div className="mt-20 bg-gradient-to-r from-green-500 to-blue-600 rounded-xl p-12 text-white text-center">
          <h3 className="text-3xl font-bold mb-4">Total Impact</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
            <div>
              <div className="text-4xl font-bold mb-2">300MW+</div>
              <div className="text-lg opacity-90">Renewable Energy Capacity</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">150k tCO₂</div>
              <div className="text-lg opacity-90">Annual Carbon Reduction</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">60k+</div>
              <div className="text-lg opacity-90">Households Powered</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
