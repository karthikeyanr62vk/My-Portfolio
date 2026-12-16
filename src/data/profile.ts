import vkPhoto from '../assets/vk.jpeg';

export type EducationItem = {
  degree: string;
  institution: string;
  period: string;
  score: string;
  badge: string;
  dotColor: string;
  cardBg: string;
  badgeStyle: string;
};

export const profile = {
  name: 'Karthikeyan R',
  initials: 'KR',
  role: 'Java Full Stack Developer',
  tagline: 'Passionate about building real-world tech solutions that make a meaningful impact in people\'s lives',
  location: 'Tamil Nadu, India',
  availability: 'Available for hire',
  email: 'karthikeyanr62vk@gmail.com',
  phone: '+91-6374166165',
  linkedin: 'https://www.linkedin.com/in/karthikeyan0611/',
  github: 'https://github.com/karthikeyanr62vk',
  resumePath: '/assets/Karthikeyan-R-Resume.pdf',
  photo: vkPhoto,
  fallbackPhoto: '/assets/karthikeyan-profile.jpg',
  cgpa: '7.78',
  yearsLearning: '3+',
  education: [
    {
      degree: 'B.Tech - Information Technology',
      institution: 'PSNA College of Engineering and Technology',
      period: '2022 – 2026',
      score: 'CGPA: 7.78',
      badge: "UG'26",
      dotColor: 'bg-blue-500',
      cardBg: 'from-blue-50 to-cyan-50 border-blue-100 dark:from-blue-950/40 dark:to-cyan-950/30 dark:border-blue-900/60',
      badgeStyle: 'bg-blue-100 text-blue-700 dark:bg-blue-900/60 dark:text-blue-300',
    },
    {
      degree: 'Higher Secondary Certificate (HSC)',
      institution: 'Secondary Education',
      period: '2021',
      score: '84.6%',
      badge: 'Completed',
      dotColor: 'bg-purple-500',
      cardBg: 'from-purple-50 to-pink-50 border-purple-100 dark:from-purple-950/40 dark:to-pink-950/30 dark:border-purple-900/60',
      badgeStyle: 'bg-purple-100 text-purple-700 dark:bg-purple-900/60 dark:text-purple-300',
    },
    {
      degree: 'Secondary School Leaving Certificate (SSLC)',
      institution: 'Secondary Education',
      period: '2019',
      score: '77.8%',
      badge: 'Completed',
      dotColor: 'bg-emerald-500',
      cardBg: 'from-green-50 to-emerald-50 border-green-100 dark:from-emerald-950/40 dark:to-teal-950/30 dark:border-emerald-900/60',
      badgeStyle: 'bg-green-100 text-green-700 dark:bg-emerald-900/60 dark:text-emerald-300',
    },
  ] as EducationItem[],
};
