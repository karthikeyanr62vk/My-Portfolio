const strengths = [
  {
    icon: <span className="text-3xl font-bold text-white">&lt;/&gt;</span>,
    gradient: 'from-blue-500 to-cyan-500',
    title: 'Full-Stack Proficiency',
    description: 'Comfortable working across the entire technology stack from responsive UIs to backend APIs and databases.',
  },
  {
    icon: (
      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    gradient: 'from-purple-500 to-pink-500',
    title: 'Problem-Solving Mindset',
    description: 'Enjoy breaking down complex engineering challenges and delivering clean, maintainable solutions.',
  },
  {
    icon: (
      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    gradient: 'from-green-500 to-blue-500',
    title: 'Continuous Learning',
    description: 'Always exploring new technologies across web, cloud, IoT, and ML to stay sharp and adaptable.',
  },
];

export default function KeyStrengths() {
  return (
    <section
      id="strengths"
      className="min-h-screen flex items-center px-4 py-20 bg-gradient-to-b from-white/70 to-slate-50/70 dark:from-slate-900/50 dark:to-slate-950/50"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Key <span className="text-blue-600 dark:text-blue-400 underline decoration-blue-200 dark:decoration-blue-800 decoration-4">Strengths</span>
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            What sets me apart as a developer
          </p>
        </div>

        {/* Strength Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {strengths.map((strength) => (
            <div
              key={strength.title}
              className="bg-white dark:bg-slate-900 rounded-2xl shadow-lg p-8 border border-slate-100 dark:border-slate-800 hover:shadow-xl transition-all transform hover:-translate-y-2"
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${strength.gradient} rounded-2xl flex items-center justify-center mb-6 shadow-lg`}>
                {strength.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{strength.title}</h3>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{strength.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
