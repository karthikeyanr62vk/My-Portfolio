import { useEffect } from 'react';
import { profile } from '../data/profile';
import { skillCategories } from '../data/skills';
import { projects } from '../data/projects';

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function ResumeModal({ open, onClose }: Props) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar */}
        <div className="no-print sticky top-0 z-10 flex items-center justify-between gap-3 px-6 py-4 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b border-slate-200 dark:border-slate-800">
          <div>
            <h3 id="resume-modal-title" className="text-lg font-bold text-slate-900 dark:text-white">
              Resume Preview
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Use Print / Save as PDF to export a clean copy
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="px-4 py-2 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:shadow-md transition"
            >
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Resume Document Body */}
        <div className="p-6 sm:p-8 space-y-6 text-slate-800 dark:text-slate-200">
          {/* Header */}
          <div className="border-b border-slate-200 dark:border-slate-800 pb-5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {profile.name}
            </h2>
            <p className="text-blue-600 dark:text-blue-400 font-semibold mt-1">{profile.role}</p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600 dark:text-slate-400 mt-3">
              <span>{profile.email}</span>
              <span>•</span>
              <span>{profile.phone}</span>
              <span>•</span>
              <span>{profile.location}</span>
              <span>•</span>
              <a href={profile.github} target="_blank" rel="noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">
                GitHub
              </a>
              <span>•</span>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">
                LinkedIn
              </a>
            </div>
          </div>

          {/* Summary */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-1.5">
              Summary
            </h4>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {profile.tagline}. Experienced across Java Full Stack, MERN stack, IoT prototyping, and applied machine learning.
            </p>
          </div>

          {/* Education */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-2.5">
              Education
            </h4>
            <div className="space-y-2.5">
              {profile.education.map((edu) => (
                <div key={edu.degree} className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                  <div>
                    <strong className="text-slate-900 dark:text-white">{edu.degree}</strong> — {edu.institution}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {edu.period} ({edu.score})
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-2.5">
              Technical Skills
            </h4>
            <div className="grid sm:grid-cols-2 gap-3 text-sm">
              {skillCategories.map((cat) => (
                <div key={cat.id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                  <div className="font-semibold text-slate-900 dark:text-white text-xs mb-1">
                    {cat.title}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300">
                    {cat.items.map((i) => i.name).join(' • ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Key Projects */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-2.5">
              Selected Projects
            </h4>
            <div className="space-y-3">
              {projects.slice(0, 4).map((proj) => (
                <div key={proj.id} className="text-sm">
                  <div className="flex items-baseline justify-between gap-2">
                    <strong className="text-slate-900 dark:text-white">{proj.title}</strong>
                    <span className="text-xs text-slate-500 dark:text-slate-400">{proj.year}</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{proj.description}</p>
                  <p className="text-[11px] text-blue-600 dark:text-blue-400 mt-0.5">
                    Tech: {proj.stack.join(', ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
