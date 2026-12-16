import { useMemo, useState } from 'react';
import { projects, type Project, type ProjectCategory } from '../data/projects';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';

type FilterId = 'all' | ProjectCategory;

const categoryMeta: { id: FilterId; label: string; icon: string }[] = [
  { id: 'all', label: 'All Projects', icon: '🚀' },
  { id: 'fullstack', label: 'Full Stack', icon: '</>' },
  { id: 'frontend', label: 'Frontend', icon: '🖥️' },
  { id: 'iot', label: 'IoT', icon: '🔌' },
  { id: 'ml', label: 'Machine Learning', icon: '⭐' },
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<FilterId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const categories = useMemo(
    () =>
      categoryMeta.map((cat) => ({
        ...cat,
        count:
          cat.id === 'all'
            ? projects.length
            : projects.filter((p) => p.category === cat.id).length,
      })),
    []
  );

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory = activeCategory === 'all' || project.category === activeCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.stack.some((tech) => tech.toLowerCase().includes(query))
      );
    });
  }, [activeCategory, searchQuery]);

  const selectedIndex = filteredProjects.findIndex((p) => p.id === selectedProjectId);
  const selectedProject: Project | null =
    selectedIndex >= 0 ? filteredProjects[selectedIndex] : null;

  const handlePrev = () => {
    if (filteredProjects.length <= 1 || selectedIndex < 0) return;
    const prevIdx = (selectedIndex - 1 + filteredProjects.length) % filteredProjects.length;
    setSelectedProjectId(filteredProjects[prevIdx].id);
  };

  const handleNext = () => {
    if (filteredProjects.length <= 1 || selectedIndex < 0) return;
    const nextIdx = (selectedIndex + 1) % filteredProjects.length;
    setSelectedProjectId(filteredProjects[nextIdx].id);
  };

  return (
    <section id="projects" className="min-h-screen flex items-center px-4 py-20">
      <div className="max-w-7xl mx-auto w-full">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Featured <span className="text-blue-600 dark:text-blue-400 underline decoration-blue-200 dark:decoration-blue-800 decoration-4">Projects</span>
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Showcasing <strong className="text-blue-600 dark:text-blue-400">real-world solutions</strong> built with modern technologies. Click <strong className="text-slate-900 dark:text-white">View Demo & Details</strong> to inspect architecture or try live previews.
          </p>
        </div>

        {/* Search & Category Filters */}
        <div className="space-y-5 mb-12">
          <div className="max-w-md mx-auto relative">
            <svg
              className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects or tech (e.g., React, Arduino, Python)..."
              aria-label="Search projects"
              className="w-full pl-11 pr-4 py-2.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                  activeCategory === cat.id
                    ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg transform scale-105'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-blue-300 hover:shadow-md'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-xs ${
                    activeCategory === cat.id
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Project Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpenDetails={(proj) => setSelectedProjectId(proj.id)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white/80 dark:bg-slate-900/80 rounded-2xl border border-slate-200 dark:border-slate-800">
            <p className="text-slate-600 dark:text-slate-300 mb-3">
              No projects match "<strong>{searchQuery}</strong>" in this category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="px-4 py-2 rounded-lg text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Project Details & Demo Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
        onPrev={handlePrev}
        onNext={handleNext}
        hasMultiple={filteredProjects.length > 1}
      />
    </section>
  );
}
