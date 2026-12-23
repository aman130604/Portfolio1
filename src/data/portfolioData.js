import profilePortrait from '../assets/hero-cutout.png'
import aboutPhoto from '../assets/about-portrait.jpg'
import wheelWingsImg from '../assets/WheelWings.png'
import driveSutraGoImg from '../assets/driveSutraGo.png'
import movieManiaImg from '../assets/MovieMania.png'
import iitRoparCert from '../assets/IIT ROPAR.png'

export const PROFILE = {
  firstName: 'AMAN',
  lastName: 'VERMA',
  fullName: 'Aman Verma',
  monogram: 'AV',
  role: 'Full Stack Developer',
  tagline: 'Full Stack Developer · DSA Enthusiast · AI & MERN Builder',
  secondaryRole: 'MERN Stack & DSA Enthusiast',
  heroIntro:
    'B.Tech CSE student (graduating 2027) building real-time MERN applications, AI-integrated web experiences, and clean, scalable software backed by strong C++ DSA fundamentals.',
  location: 'Gaya, Bihar, India',
  university: 'Lovely Professional University',
  universityLocation: 'Punjab, India',
  email: 'amanverma130604@gmail.com',
  phone: '+91-9523878059',
  phoneHref: 'tel:+919523878059',
  resumeUrl: '/MockInterviewCV.pdf',
  resumeFileName: 'Aman_Verma_CV.pdf',
  portraitImage: profilePortrait,
  aboutImage: aboutPhoto,
  socials: {
    github: 'https://github.com/aman130604',
    linkedin: 'https://www.linkedin.com/in/aman-0w12',
    hackerrank: 'https://www.hackerrank.com/profile/amanverma130604',
    email: 'mailto:amanverma130604@gmail.com',
  },
}

export const MARQUEE_TECH = [
  'React.js',
  'Node.js',
  'Express.js',
  'MongoDB',
  'Socket.io',
  'Gemini API',
  'Generative AI',
  'Tailwind CSS',
  'JavaScript (ES6+)',
  'C++',
  'Geolocation API',
  'RESTful APIs',
  'MySQL',
  'HTML5',
  'CSS3',
  'Git',
  'GitHub',
  'Vite',
]

export const SKILL_CATEGORIES = [
  {
    index: '01',
    title: 'Programming Languages',
    description: 'Core languages used for software engineering and competitive problem-solving.',
    items: ['C++', 'JavaScript (ES6+)', 'C', 'PHP'],
  },
  {
    index: '02',
    title: 'Frontend Development',
    description: 'Building responsive, accessible interfaces with modern component architectures.',
    items: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Responsive Web Design'],
  },
  {
    index: '03',
    title: 'Backend Development',
    description: 'Structuring RESTful APIs, real-time sockets, and server-side workflows.',
    items: ['Node.js', 'Express.js', 'RESTful APIs', 'Socket.io (WebSockets)', 'Laravel'],
  },
  {
    index: '04',
    title: 'Databases',
    description: 'Designing relational and document schemas for reliable data storage.',
    items: ['MongoDB', 'MySQL'],
  },
  {
    index: '05',
    title: 'AI, APIs & Integrations',
    description: 'Integrating generative AI workflows, live browser APIs, and intelligent features.',
    items: ['Gemini API', 'Generative AI Apps (No-Code)', 'Geolocation API'],
  },
  {
    index: '06',
    title: 'Core CS & Tools',
    description: 'Algorithmic foundations paired with modern version control and build tooling.',
    items: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming (OOPs)',
      'Git',
      'GitHub',
      'Vite',
      'VS Code',
      'Firebase',
    ],
  },
]

export const PROJECTS = [
  {
    id: 1,
    number: '01',
    title: 'WheelWings',
    subtitle: 'Tour Managing Platform',
    description:
      'A full-featured tour managing website enabling users to explore destinations, manage bookings, and view personalized itineraries with a 25% speed improvement.',
    technologies: ['React.js', 'Tailwind CSS', 'Node.js', 'MongoDB'],
    date: 'Nov 2025 — Dec 2025',
    category: 'Full Stack',
    image: wheelWingsImg,
    liveUrl: 'https://travel-planner123.netlify.app/',
    githubUrl: 'https://github.com/aman130604/WheelWings',
    features: [
      'Destination Explorer',
      'Booking Management',
      'Real-time Dashboard',
      'Payment Integration',
    ],
    featured: true,
  },
  {
    id: 2,
    number: '02',
    title: 'driveSutraGo',
    subtitle: 'Gamified Eco-Driving Platform (MERN)',
    description:
      'A full-stack MERN eco-driving platform that tracks driving behavior in real time via Geolocation API and Socket.io, rewarding sustainable habits through eco-scores, an AI driving coach, challenges, leaderboards, and a virtual community forest.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.io', 'Tailwind CSS'],
    date: 'Nov 2025 — Dec 2025',
    category: 'Full Stack · AI',
    image: driveSutraGoImg,
    liveUrl: 'https://drivesutrago.vercel.app/',
    githubUrl: null,
    features: [
      'Live Geolocation & Socket.io',
      'AI Driving Coach',
      'Challenges & Leaderboards',
      'Virtual Community Forest',
    ],
    featured: false,
  },
  {
    id: 3,
    number: '03',
    title: 'MovieMania',
    subtitle: 'Online Movie Ticket Booking Platform',
    description:
      'Web-based theatre ticket booking system that models the theatre layout as a 2D array (matrix) to prevent duplicate reservations, enforce seat limits, calculate dynamic pricing, and sync UI state via DOM manipulation.',
    technologies: ['JavaScript', 'HTML/CSS', 'Data Structures'],
    date: 'Feb 2025 — Mar 2025',
    category: 'Frontend',
    image: movieManiaImg,
    liveUrl: 'https://moviemania69.netlify.app/',
    githubUrl: null,
    features: [
      '2D Array Seat Matrix',
      'Dynamic Pricing',
      'Duplicate-Prevention Logic',
      'Booking Confirmation',
    ],
    featured: false,
  },
]

export const SERVICES = [
  {
    number: '01',
    title: 'Web Development',
    description:
      'Modern, responsive web applications engineered with React.js, Node.js, and clean web standards.',
  },
  {
    number: '02',
    title: 'Full Stack Solutions',
    description:
      'End-to-end delivery spanning intuitive frontend interfaces, Express/Node REST APIs, real-time Socket.io features, and MongoDB/MySQL databases.',
  },
  {
    number: '03',
    title: 'AI & API Integrations',
    description:
      'Integrating Gemini API, Geolocation API, and generative AI capabilities into interactive web products.',
  },
  {
    number: '04',
    title: 'Database Design',
    description:
      'Structured schemas and efficient queries across MongoDB and MySQL for dependable applications.',
  },
  {
    number: '05',
    title: 'UI/UX Implementation',
    description:
      'Interactive, user-friendly layouts with thoughtful motion, typography, and responsive precision.',
  },
  {
    number: '06',
    title: 'Performance Optimization',
    description:
      'Faster load times and smoother interactions through code splitting, lazy loading, and runtime tuning.',
  },
]

export const EDUCATION = [
  {
    id: 1,
    duration: 'Aug 2023 — Expected 2027',
    degree: 'B.Tech Computer Science and Engineering',
    institution: 'Lovely Professional University',
    score: 'CGPA: 7.70',
    location: 'Punjab, India',
    description:
      'Building a strong foundation in Data Structures, Algorithms, OOPs, and modern full-stack MERN web technologies.',
  },
  {
    id: 2,
    duration: 'Apr 2021 — Mar 2022',
    degree: 'Intermediate (Class XII)',
    institution: 'Sunshine Residential Public School',
    score: '79%',
    location: 'Bihar, India',
    description: 'Focused on Science and Mathematics.',
  },
  {
    id: 3,
    duration: 'Apr 2019 — Mar 2020',
    degree: 'Matriculation (Class X)',
    institution: 'Manav Bharti National School',
    score: '86%',
    location: 'Bihar, India',
    description: 'Strong academic performance with excellence in STEM subjects.',
  },
]

export const ACHIEVEMENTS = [
  {
    id: 1,
    title: "1st Position — Full Throttle (ADVITIYA'24)",
    organization: 'IIT Ropar · Team KYB',
    description:
      "Secured 1st position in the 'Full Throttle' event at ADVITIYA'24, IIT Ropar, as part of team KYB, demonstrating strong teamwork, technical skills, and competitive problem-solving.",
    link: 'https://drive.google.com/file/d/1puYyVPc51OnVBmAmvD3SsVrD-tXIzFib/view?usp=drive_link',
    linkLabel: 'View Certificate',
    previewImage: iitRoparCert,
    tag: 'Winner',
  },
  {
    id: 2,
    title: '5-Star C++ Badge',
    organization: 'HackerRank',
    description:
      'Achieved a 5-Star rating in C++ on HackerRank, showcasing strong command of language fundamentals and competitive programming.',
    link: 'https://www.hackerrank.com/profile/amanverma130604',
    linkLabel: 'View Profile',
    previewImage: null,
    tag: '5★ C++',
  },
  {
    id: 3,
    title: '5-Star Problem Solving Badge',
    organization: 'HackerRank',
    description:
      'Earned the 5-Star Problem Solving badge on HackerRank through consistent performance in algorithmic coding challenges.',
    link: 'https://www.hackerrank.com/profile/amanverma130604',
    linkLabel: 'View Profile',
    previewImage: null,
    tag: '5★ DSA',
  },
]

export const CERTIFICATIONS = [
  {
    id: 1,
    title: 'Full Stack Web Development',
    provider: 'Udemy',
    date: 'Mar 2026',
    description: null,
    link: null,
  },
  {
    id: 2,
    title: 'Build Generative AI Apps with No Code Tools',
    provider: 'Infosys',
    date: 'Sep 2025',
    description: null,
    link: 'https://drive.google.com/file/d/1g84WiKoIspu2gTz5xGIl6lhtRuNjmtWD/view?usp=drive_link',
  },
  {
    id: 3,
    title: 'Fundamentals of DSA',
    provider: 'Lovely Professional University',
    date: 'Jun 2025 — Jul 2025',
    description:
      'Implemented arrays, linked lists, stacks, queues, trees, graphs, sorting and searching, with time and space complexity analysis.',
    link: 'https://drive.google.com/file/d/1RIMwjSaKfha0ugzBEwdkZd6dSwO8D9Gj/view?usp=drive_link',
  },
]

export const REPOSITORIES = [
  {
    name: 'WheelWings',
    description: 'Tour management platform (GitHub)',
    link: 'https://github.com/aman130604/WheelWings',
  },
  {
    name: 'driveSutraGo',
    description: 'Gamified eco-driving MERN platform (Live App)',
    link: 'https://drivesutrago.vercel.app/',
  },
]
