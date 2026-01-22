'use client';

import { useState, useEffect } from 'react';
import { useLocale } from 'next-intl';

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

export default function AdminPage() {
  const locale = useLocale();
  const [projects, setProjects] = useState<Project[]>([]);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [isNewProject, setIsNewProject] = useState(false);

  useEffect(() => {
    loadProjects();
  }, [locale]);

  const loadProjects = async () => {
    try {
      const response = await fetch(`/data/projects-${locale}.json`);
      const data = await response.json();
      setProjects(data.projects);
    } catch (error) {
      console.error('Error loading projects:', error);
    }
  };

  const handleEdit = (project: Project) => {
    setEditingProject({ ...project });
    setIsNewProject(false);
  };

  const handleNew = () => {
    setEditingProject({
      id: `project-${Date.now()}`,
      title: '',
      category: '',
      location: '',
      capacity: '',
      status: '',
      description: '',
      image: '/projects/placeholder.jpg',
      features: [''],
      timeline: '',
      carbonReduction: ''
    });
    setIsNewProject(true);
  };

  const handleSave = () => {
    if (!editingProject) return;

    if (isNewProject) {
      setProjects([...projects, editingProject]);
    } else {
      setProjects(projects.map(p => p.id === editingProject.id ? editingProject : p));
    }

    // 여기서 실제로는 서버에 저장해야 합니다
    // 지금은 로컬 상태만 업데이트합니다
    const dataStr = JSON.stringify({ projects: isNewProject ? [...projects, editingProject] : projects.map(p => p.id === editingProject.id ? editingProject : p) }, null, 2);
    
    // 다운로드 링크 생성
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `projects-${locale}.json`;
    a.click();
    
    setEditingProject(null);
    setIsNewProject(false);
    alert('프로젝트가 저장되었습니다. 다운로드된 JSON 파일을 /public/data/ 폴더에 업로드해주세요.');
  };

  const handleDelete = (id: string) => {
    if (!confirm('정말로 삭제하시겠습니까?')) return;
    
    const newProjects = projects.filter(p => p.id !== id);
    setProjects(newProjects);
    
    const dataStr = JSON.stringify({ projects: newProjects }, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `projects-${locale}.json`;
    a.click();
    
    alert('프로젝트가 삭제되었습니다. 다운로드된 JSON 파일을 /public/data/ 폴더에 업로드해주세요.');
  };

  const updateFeature = (index: number, value: string) => {
    if (!editingProject) return;
    const newFeatures = [...editingProject.features];
    newFeatures[index] = value;
    setEditingProject({ ...editingProject, features: newFeatures });
  };

  const addFeature = () => {
    if (!editingProject) return;
    setEditingProject({ ...editingProject, features: [...editingProject.features, ''] });
  };

  const removeFeature = (index: number) => {
    if (!editingProject) return;
    const newFeatures = editingProject.features.filter((_, i) => i !== index);
    setEditingProject({ ...editingProject, features: newFeatures });
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-900">
              프로젝트 관리 ({locale.toUpperCase()})
            </h1>
            <button
              onClick={handleNew}
              className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
            >
              새 프로젝트 추가
            </button>
          </div>

          {/* Projects List */}
          <div className="space-y-4">
            {projects.map((project) => (
              <div key={project.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
                    <div className="text-sm text-gray-600 space-y-1">
                      <div>카테고리: {project.category}</div>
                      <div>위치: {project.location}</div>
                      <div>용량: {project.capacity}</div>
                      <div>상태: {project.status}</div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(project)}
                      className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
                    >
                      수정
                    </button>
                    <button
                      onClick={() => handleDelete(project.id)}
                      className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition-colors"
                    >
                      삭제
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Edit Form */}
        {editingProject && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
            <div className="bg-white rounded-lg shadow-xl p-6 max-w-4xl w-full my-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {isNewProject ? '새 프로젝트' : '프로젝트 수정'}
              </h2>
              
              <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">제목</label>
                  <input
                    type="text"
                    value={editingProject.title}
                    onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">카테고리</label>
                    <input
                      type="text"
                      value={editingProject.category}
                      onChange={(e) => setEditingProject({ ...editingProject, category: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">위치</label>
                    <input
                      type="text"
                      value={editingProject.location}
                      onChange={(e) => setEditingProject({ ...editingProject, location: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">용량</label>
                    <input
                      type="text"
                      value={editingProject.capacity}
                      onChange={(e) => setEditingProject({ ...editingProject, capacity: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">상태</label>
                    <input
                      type="text"
                      value={editingProject.status}
                      onChange={(e) => setEditingProject({ ...editingProject, status: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">설명</label>
                  <textarea
                    value={editingProject.description}
                    onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">타임라인</label>
                    <input
                      type="text"
                      value={editingProject.timeline}
                      onChange={(e) => setEditingProject({ ...editingProject, timeline: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">탄소감축량</label>
                    <input
                      type="text"
                      value={editingProject.carbonReduction}
                      onChange={(e) => setEditingProject({ ...editingProject, carbonReduction: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">주요 특징</label>
                  {editingProject.features.map((feature, index) => (
                    <div key={index} className="flex gap-2 mb-2">
                      <input
                        type="text"
                        value={feature}
                        onChange={(e) => updateFeature(index, e.target.value)}
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                      />
                      <button
                        onClick={() => removeFeature(index)}
                        className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
                      >
                        삭제
                      </button>
                    </div>
                  ))}
                  <button
                    onClick={addFeature}
                    className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 mt-2"
                  >
                    특징 추가
                  </button>
                </div>
              </div>

              <div className="flex justify-end gap-4 mt-6 pt-6 border-t border-gray-200">
                <button
                  onClick={() => {
                    setEditingProject(null);
                    setIsNewProject(false);
                  }}
                  className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  취소
                </button>
                <button
                  onClick={handleSave}
                  className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
                >
                  저장
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
