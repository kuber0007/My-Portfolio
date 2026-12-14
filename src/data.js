export const portfolioData = {
  site: {
    brandName: 'Kuber Sondhi',
    logoSrc: '/assets/ks-logo.png',
    logoAlt: 'KS Logo',
    resumeUrl:
      'https://drive.google.com/file/d/100cJwMlAIg9_vDhDd9z8YcDksHyAxDoP/view?usp=sharing',
    navResumeLabel: 'Resume',
  },

  navLinks: [
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'achievement', label: 'Achievement' },
    { id: 'contact', label: 'Contact' },
  ],

  hero: {
    status: 'Open to Software Developer roles',
    headingPrefix: "Hi, I'm Kuber. I build ",
    headingHighlight: 'full stack web apps',
    headingSuffix: '.',
    subtitle: 'Fresher skilled in React, Node.js and MongoDB.',
    primaryCta: {
      label: 'View Projects',
      href: '#projects',
    },
    secondaryCta: {
      label: 'Download Resume',
      href: '/assets/resume.pdf',
    },
    socials: {
      github: {
        label: 'GitHub profile',
        url: 'https://github.com/kuber0007',
      },
      linkedin: {
        label: 'LinkedIn profile',
        url: 'https://linkedin.com/in/learner-kuber',
      },
    },
    portrait: {
      src: '/assets/portrait.jpg',
      alt: 'Portrait of Kuber Sondhi, Software Developer',
    },
  },

  about: {
    id: 'about',
    title: 'About',
    bgImage: '/assets/about-bg.jpg',
    bio: 'I am a Computer Science graduate focused on building reliable, maintainable web applications with clean architecture. I enjoy turning complex product requirements into fast React interfaces backed by structured REST APIs and MongoDB schemas. I am ready to contribute to engineering teams at multinational companies where code quality and ownership matter.',
    highlights: [
      {
        icon: 'deployed_code',
        title: 'Full Stack Apps',
        subtitle: 'Built & shipped on GitHub',
      },
      {
        icon: 'emoji_events',
        title: 'BFCET Hack 1.0',
        subtitle: '3rd Prize · React.js Frontend',
      },
      {
        icon: 'layers',
        title: 'MERN Stack',
        subtitle: 'MongoDB, Express.js, React, Node.js',
      },
    ],
  },

  projects: {
    id: 'projects',
    title: 'Featured Projects',
    subtitle:
      'Production-ready builds demonstrating full-stack architecture, role-based security, and clean UI.',
    items: [
      {
        id: 'projectflow',
        theme: 'blue',
        badge: 'Full Stack · Deployed Live',
        title: 'ProjectFlow',
        description: 'MERN project management app with JWT login and role-based access.',
        bullets: [
          'Workspaces, projects, tasks, teams and invitations',
          'Secure login with JWT authentication',
          'Role-based access: Owner, Admin, Member, Viewer',
        ],
        tech: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB'],
        image: '/assets/projectflow.png',
        imageAlt: 'ProjectFlow full stack project management application interface',
        liveUrl: 'https://project-flow-1-zwv5.onrender.com/',
        liveLabel: 'Live Demo',
        githubUrl: 'https://github.com/kuber0007/Project-Flow',
      },
      {
        id: 'victory-zone',
        theme: 'green',
        badge: 'Full Stack · Render & GitHub',
        title: 'Victory Zone',
        description: 'Tournament Management Platform for organizers and players.',
        bullets: [
          'Built a tournament platform on Render covering 3 core workflows - creation, search, and registration for organizers and players.',
          'Designed RESTful APIs & MySQL schema for tournaments, users, and registrations; integrated Cloudinary, Aiven.',
          'Applied client-side validation with AngularJS/jQuery and used Postman to verify request/response behavior across core API endpoints.',
        ],
        tech: ['Node.js', 'Express.js', 'AngularJS', 'MySQL', 'Cloudinary', 'Aiven'],
        image: '/assets/victory-zone.jpg',
        imageAlt: 'Victory Zone tournament management platform interface',
        liveUrl: 'https://github.com/kuber0007/Victory-Zone',
        liveLabel: 'Live Demo',
        githubUrl: 'https://github.com/kuber0007/Victory-Zone',
      },
    ],
    moreBanner: {
      title: 'Want to see more?',
      description:
        'Explore more full stack builds, frontend experiments, and source code on my GitHub.',
      ctaLabel: 'Visit GitHub',
      ctaUrl: 'https://github.com/kuber0007',
    },
  },

  skills: {
    id: 'skills',
    title: 'Skills',
    categories: [
      {
        id: 'languages',
        title: 'Languages',
        theme: 'blue',
        watermark: 'code',
        items: [
          { name: 'JavaScript (ES6+)', icon: 'js' },
          { name: 'TypeScript', icon: 'ts' },
          { name: 'Python', icon: 'python' },
          { name: 'HTML5', icon: 'html5' },
          { name: 'CSS3', icon: 'css3' },
        ],
      },
      {
        id: 'frameworks',
        title: 'Frameworks & Libraries',
        theme: 'slate',
        watermark: 'react',
        items: [
          { name: 'React', icon: 'react' },
          { name: 'React Router', icon: 'router' },
          { name: 'Node.js', icon: 'node' },
          { name: 'Express.js', icon: 'express' },
          { name: 'AngularJS', icon: 'angular' },
          { name: 'Tailwind CSS', icon: 'tailwind' },
          { name: 'Vite', icon: 'vite' },
        ],
      },
      {
        id: 'databases',
        title: 'Databases & Cloud',
        theme: 'green',
        watermark: 'database',
        items: [
          { name: 'MongoDB', icon: 'mongodb' },
          { name: 'Mongoose', icon: 'mongoose' },
          { name: 'MySQL', icon: 'mysql' },
          { name: 'Cloudinary', icon: 'cloudinary' },
          { name: 'Aiven', icon: 'aiven' },
        ],
      },
      {
        id: 'concepts',
        title: 'Concepts & Tools',
        theme: 'blue',
        watermark: 'wrench',
        items: [
          { name: 'OOP', icon: 'oop' },
          { name: 'RESTful APIs', icon: 'api' },
          { name: 'JWT', icon: 'jwt' },
          { name: 'bcrypt', icon: 'bcrypt' },
          { name: 'Git', icon: 'git' },
          { name: 'GitHub', icon: 'github' },
          { name: 'MS Excel', icon: 'excel' },
        ],
      },
    ],
  },

  achievement: {
    id: 'achievement',
    badge: '3rd Prize',
    title: 'BFCET Hack 1.0',
    image: '/assets/hackathon.jpg',
    imageAlt: 'BFCET Hack 1.0 3rd Prize winning team on stage',
    paragraphs: [
      "Built the React.js frontend for our team's Blockchain Real Estate platform, winning 3rd prize among competing teams.",
      'Designed property listing views, wallet-connected transaction flows, and interactive React components under hackathon sprint deadlines.',
    ],
  },

  contact: {
    id: 'contact',
    title: "Let's work together",
    subtitle: 'Available for full-time Software Developer roles and engineering interviews.',
    email: 'sondhikuber@gmail.com',
    cards: [
      {
        id: 'github',
        label: 'GitHub',
        value: 'github.com/kuber0007',
        href: 'https://github.com/kuber0007',
        icon: 'github',
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        value: 'linkedin.com/in/learner-kuber',
        href: 'https://linkedin.com/in/learner-kuber',
        icon: 'linkedin',
      },
      {
        id: 'location',
        label: 'Location',
        value: 'Bathinda, India',
        href: null,
        icon: 'location',
      },
    ],
  },

  footer: {
    left: 'Kuber Sondhi · 2026',
    right: 'Made with ❤️ by Kuber Sondhi',
  },
};
