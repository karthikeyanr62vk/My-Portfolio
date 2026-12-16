import type { Project } from '../data/projects';

type Props = {
  project: Project;
  onOpenDetails: (project: Project) => void;
};

const statusColors = {
  Advanced: 'bg-red-500/85',
  Intermediate: 'bg-orange-500/85',
  Beginner: 'bg-purple-500/85',
};

export default function ProjectCard({ project, onOpenDetails }: Props) {
  return (
    <article className="bg-white dark:bg-slate-900 rounded-2xl shadow-lg overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-xl transition-all transform hover:-translate-y-1.5 flex flex-col">
      {/* Gradient Header */}
      <button
        type="button"
        onClick={() => onOpenDetails(project)}
        className={`h-48 w-full bg-gradient-to-br ${project.gradient} p-6 relative flex items-center justify-center text-left focus:outline-none focus:ring-2 focus:ring-blue-500`}
        aria-label={`Open details and demo for ${project.title}`}
      >
        <div className="absolute top-4 right-4 flex gap-2">
          <span className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs font-medium rounded-full">
            Interactive Demo
          </span>
          <span className={`px-3 py-1 backdrop-blur-sm text-white text-xs font-medium rounded-full ${statusColors[project.status]}`}>
            {project.status}
          </span>
        </div>
        <div className="text-6xl opacity-40 transition-transform duration-300 hover:scale-110">
          {project.icon}
        </div>
        <div className="absolute bottom-4 left-4 text-white text-sm font-semibold">{project.year}</div>
      </button>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2.5">{project.title}</h3>
        <p className="text-slate-600 dark:text-slate-300 mb-4 leading-relaxed text-sm flex-1">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.stack.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-medium rounded-full"
            >
              {tech}
            </span>
          ))}
          {project.stack.length > 3 && (
            <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-medium rounded-full">
              +{project.stack.length - 3} more
            </span>
          )}
        </div>

        {/* Key Features */}
        <div className="mb-5 space-y-1.5">
          {project.features.map((feature) => (
            <div key={feature} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
              <span>{feature}</span>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 mt-auto">
          <button
            type="button"
            onClick={() => onOpenDetails(project)}
            className={`flex-1 px-4 py-2.5 bg-gradient-to-r ${project.gradient} text-white font-medium rounded-lg text-center hover:shadow-lg transition-all flex items-center justify-center gap-2`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            View Demo & Details
          </button>
          <a
            href={project.repo}
            target="_blank"
            rel="noreferrer"
            className="w-11 h-11 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg flex items-center justify-center transition-colors text-slate-600 dark:text-slate-300"
            aria-label={`GitHub repository for ${project.title}`}
            title="View source on GitHub"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
          </a>
        </div>
      </div>
    </article>
  );
}
