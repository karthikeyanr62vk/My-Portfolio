export type SkillItem = {
  name: string;
  level: number;
  note: string;
  barGradient: string;
};

export type SkillCategory = {
  id: string;
  title: string;
  iconGradient: string;
  items: SkillItem[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    iconGradient: 'from-orange-400 to-red-500',
    items: [
      { name: 'Java', level: 90, note: 'Core Java, OOP, Spring Boot', barGradient: 'from-blue-500 to-cyan-500' },
      { name: 'JavaScript', level: 85, note: 'Modern ES6+ & async flows', barGradient: 'from-orange-400 to-red-500' },
      { name: 'TypeScript', level: 80, note: 'Strict typing & React apps', barGradient: 'from-sky-500 to-indigo-500' },
    ],
  },
  {
    id: 'frameworks',
    title: 'Frameworks & Databases',
    iconGradient: 'from-purple-400 to-pink-500',
    items: [
      { name: 'React.js', level: 88, note: 'Component architecture & hooks', barGradient: 'from-blue-500 to-cyan-500' },
      { name: 'Node.js & Express', level: 82, note: 'REST APIs & auth middleware', barGradient: 'from-green-400 to-emerald-500' },
      { name: 'MongoDB & MySQL', level: 84, note: 'Schema design & queries', barGradient: 'from-purple-500 to-pink-500' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    iconGradient: 'from-pink-400 to-rose-500',
    items: [
      { name: 'Git & GitHub', level: 90, note: 'Version control & workflows', barGradient: 'from-blue-500 to-cyan-500' },
      { name: 'Tailwind CSS', level: 88, note: 'Responsive UI systems', barGradient: 'from-cyan-400 to-teal-500' },
      { name: 'VS Code & Postman', level: 95, note: 'Debugging & API testing', barGradient: 'from-indigo-500 to-blue-500' },
    ],
  },
  {
    id: 'soft',
    title: 'Engineering & Soft Skills',
    iconGradient: 'from-cyan-400 to-teal-500',
    items: [
      { name: 'Problem Solving', level: 92, note: 'Data structures & analytical thinking', barGradient: 'from-blue-500 to-cyan-500' },
      { name: 'Self Learning', level: 95, note: 'Fast adaptation to new stacks', barGradient: 'from-emerald-400 to-teal-500' },
      { name: 'Team Collaboration', level: 88, note: 'Clear communication & ownership', barGradient: 'from-violet-500 to-purple-500' },
    ],
  },
];

export const totalSkillCount = skillCategories.reduce((sum, cat) => sum + cat.items.length, 0);
