export type ProjectCategory = 'fullstack' | 'frontend' | 'iot' | 'ml';
export type ProjectStatus = 'Advanced' | 'Intermediate' | 'Beginner';

export type ProjectDemoType =
  | 'event-management'
  | 'movie-booking'
  | 'sound-monitor'
  | 'sentiment-ml'
  | 'ecommerce'
  | 'calculator';

export type Project = {
  id: string;
  title: string;
  stack: string[];
  description: string;
  detailedDescription: string;
  problemStatement: string;
  architecture: string[];
  highlights: string[];
  role: string;
  duration: string;
  repo: string;
  liveUrl?: string;
  year: string;
  status: ProjectStatus;
  category: ProjectCategory;
  gradient: string;
  icon: string;
  features: string[];
  demoType: ProjectDemoType;
};

export const projects: Project[] = [
  {
    id: 'event-management',
    title: 'Event Management System',
    stack: ['React.js', 'Node.js', 'MongoDB', 'Express', 'JWT', 'Tailwind CSS'],
    description:
      'A complete web platform with authentication, role-based access, real-time scheduling, and admin controls built with MERN stack.',
    detailedDescription:
      'An end-to-end event management platform enabling organizers to publish, schedule, and moderate campus and community events while attendees can discover, RSVP, and receive instant schedule updates. Built on a modular REST API with JWT authentication and strict role-based route guards.',
    problemStatement:
      'Manual event registrations via spreadsheets led to duplicate entries, missed capacity limits, and delayed organizer approvals.',
    architecture: [
      'React SPA with protected routes and role-aware navigation',
      'Express REST API with JWT access tokens & bcrypt password hashing',
      'MongoDB schemas for Users, Events, and Registrations with capacity validation',
    ],
    highlights: [
      'Role-based dashboards for Admin, Organizer, and Attendee',
      'Prevented overbooking via atomic seat-count updates',
      'Instant search, category filters, and registration status tracking',
    ],
    role: 'Full Stack Developer',
    duration: '8 weeks',
    repo: 'https://github.com/karthikeyanr62vk/event-management-system',
    year: '2024',
    status: 'Advanced',
    category: 'fullstack',
    gradient: 'from-purple-500 to-pink-600',
    icon: '📅',
    features: ['User Authentication', 'Role-based Access', 'Real-time Updates'],
    demoType: 'event-management',
  },
  {
    id: 'movie-booking',
    title: 'Movie Ticket Booking System',
    stack: ['React.js', 'Node.js', 'MySQL', 'Express', 'REST API'],
    description:
      'Real-time seat availability, payment gateway integration, and automated booking confirmation system.',
    detailedDescription:
      'A full-stack cinema reservation application featuring interactive theater seat maps, showtime selection, dynamic pricing tiers (Regular vs. VIP), and relational MySQL transaction handling to prevent double-booking during concurrent checkouts.',
    problemStatement:
      'Concurrent users selecting the same seats needed consistent lock handling and clear visual feedback before checkout.',
    architecture: [
      'React interactive seat-map state engine with tier-based pricing',
      'Express backend backed by normalized MySQL tables (Movies, Shows, Seats, Bookings)',
      'Transactional booking pipeline generating unique ticket confirmation codes',
    ],
    highlights: [
      'Interactive multi-row seat selection with live fare summary',
      'Relational DB constraints preventing duplicate seat bookings',
      'Automated booking receipt with downloadable summary',
    ],
    role: 'Full Stack Developer',
    duration: '6 weeks',
    repo: 'https://github.com/karthikeyanr62vk/movie-ticket-booking',
    year: '2024',
    status: 'Advanced',
    category: 'fullstack',
    gradient: 'from-pink-500 to-rose-600',
    icon: '🎬',
    features: ['Real-time Seat Selection', 'Payment Integration', 'Booking Management'],
    demoType: 'movie-booking',
  },
  {
    id: 'sound-monitor',
    title: 'Sound Pollution Monitoring',
    stack: ['Arduino', 'C++', 'Sound Sensors', 'IoT', 'Serial Telemetry'],
    description:
      'IoT system built with Arduino and sensors to detect and respond to high noise levels in real-time.',
    detailedDescription:
      'An embedded IoT monitoring solution using calibrated analog microphone sensors connected to an Arduino microcontroller. It samples ambient sound intensity continuously, converts signal peaks into decibel (dB) estimates, triggers visual/buzzer alerts when thresholds are exceeded, and logs readings for analysis.',
    problemStatement:
      'Hospitals, libraries, and study zones lack low-cost automated systems to detect sustained noise spikes and alert nearby staff.',
    architecture: [
      'Analog sound sensor module sampling ambient acoustic amplitude',
      'Arduino C++ firmware applying moving-average smoothing to reduce false spikes',
      'Threshold comparator driving LED/buzzer alerts and timestamped serial logs',
    ],
    highlights: [
      'Real-time dB monitoring with configurable Safe / Moderate / Critical thresholds',
      'Smoothed signal filtering to avoid transient false alarms',
      'Event log tracking peak noise timestamps',
    ],
    role: 'IoT & Embedded Developer',
    duration: '5 weeks',
    repo: 'https://github.com/karthikeyanr62vk/sound-pollution-monitoring-system',
    year: '2023',
    status: 'Intermediate',
    category: 'iot',
    gradient: 'from-green-500 to-emerald-600',
    icon: '📡',
    features: ['Real-time Monitoring', 'Alert System', 'Data Logging'],
    demoType: 'sound-monitor',
  },
  {
    id: 'movie-review-ml',
    title: 'Movie Review System',
    stack: ['Python', 'SVM', 'Scikit-learn', 'TF-IDF', 'NLP'],
    description:
      'Sentiment analysis using SVM machine learning with a user-friendly prediction interface.',
    detailedDescription:
      'A natural language processing pipeline trained on labeled movie reviews using TF-IDF vectorization and a Support Vector Machine (SVM) classifier. Preprocesses text via tokenization, stop-word removal, and n-gram extraction to classify audience sentiment accurately.',
    problemStatement:
      'Manually reading thousands of unstructured audience reviews makes it difficult to gauge overall film reception quickly.',
    architecture: [
      'Text cleaning pipeline (lowercasing, punctuation removal, stop-word filtering)',
      'TF-IDF vectorizer extracting unigram and bigram features',
      'Linear Support Vector Machine classifier outputting sentiment & confidence',
    ],
    highlights: [
      'Clean NLP preprocessing and TF-IDF feature weighting',
      'Instant positive/negative sentiment prediction with keyword signals',
      'Interactive review tester for live sentiment evaluation',
    ],
    role: 'ML Developer',
    duration: '4 weeks',
    repo: 'https://github.com/karthikeyanr62vk/movie-review-system',
    year: '2023',
    status: 'Advanced',
    category: 'ml',
    gradient: 'from-orange-500 to-red-600',
    icon: '⭐',
    features: ['Sentiment Analysis', 'ML Predictions', 'User Reviews'],
    demoType: 'sentiment-ml',
  },
  {
    id: 'ecommerce-site',
    title: 'E-commerce Website',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'LocalStorage', 'Responsive UI'],
    description:
      'Responsive shopping interface with cart functionality and modern product browsing experience.',
    detailedDescription:
      'A fast, zero-dependency storefront web application built with semantic HTML, modern CSS grid/flexbox, and vanilla JavaScript. Features category filtering, product quick-view, persistent shopping cart backed by LocalStorage, and real-time subtotal calculation.',
    problemStatement:
      'Delivering a smooth, persistent shopping cart experience purely on the client side without requiring user login.',
    architecture: [
      'Modular vanilla JS state store synced with browser LocalStorage',
      'Responsive CSS Grid product catalog adaptable across mobile & desktop',
      'Dynamic cart drawer with quantity controls and instant total updates',
    ],
    highlights: [
      'Zero-reload cart updates with persistent storage',
      'Category filtering and instant price sorting',
      'Mobile-first responsive product cards',
    ],
    role: 'Frontend Developer',
    duration: '3 weeks',
    repo: 'https://github.com/karthikeyanr62vk/ecommerce-website',
    year: '2023',
    status: 'Intermediate',
    category: 'frontend',
    gradient: 'from-blue-500 to-cyan-600',
    icon: '🛒',
    features: ['Product Catalog', 'Shopping Cart', 'Responsive Design'],
    demoType: 'ecommerce',
  },
  {
    id: 'portfolio-calculator',
    title: 'Portfolio & Calculator App',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'DOM API'],
    description:
      'Personal portfolio website and calculator application showcasing HTML/CSS/JS proficiency.',
    detailedDescription:
      'A foundational frontend project combining a clean personal landing page with a fully functional interactive calculator supporting chained arithmetic operations, keyboard shortcuts, clear/backspace controls, and calculation history.',
    problemStatement:
      'Handling edge cases in browser-based arithmetic (chained operators, decimal precision, division by zero) reliably.',
    architecture: [
      'Event-driven JavaScript calculator state machine',
      'CSS Grid keypad layout with accessible focus states',
      'Safe expression parser avoiding eval() security risks',
    ],
    highlights: [
      'Safe operator evaluation without eval()',
      'Keyboard & click support with recent calculation history',
      'Clean responsive layout built from scratch',
    ],
    role: 'Frontend Developer',
    duration: '2 weeks',
    repo: 'https://github.com/karthikeyanr62vk/portfolio-calculator',
    year: '2022',
    status: 'Beginner',
    category: 'frontend',
    gradient: 'from-purple-500 to-violet-600',
    icon: '🧮',
    features: ['Interactive Design', 'Calculator Logic', 'Portfolio Showcase'],
    demoType: 'calculator',
  },
];
