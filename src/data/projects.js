const projects = [
  {
    title: 'Intex · Solomon Rise & Care', date: '2026', type: 'Full-stack application',
    description: 'A Node.js and EJS web platform with an Android app, hosted on AWS, featuring role-based user management and Gemini-powered inquiry screening.',
    details: 'Built a full-stack site using Node.js, JavaScript, and EJS alongside a companion Android app, with both hosted on AWS. My primary contribution was building user management and permissions, shaping how accounts and roles control access to the platform. I also integrated the Gemini API into the inquiry form to screen submissions for potential spam, phishing, or scam activity.',
    tags: ['AWS', 'Node.js', 'User management', 'Permissions', 'Gemini API', 'EJS', 'Android', 'JavaScript'],
    images: [
      { src: '/Intex.png', alt: 'Solomon Rise & Care public website homepage' },
      { src: '/Intex2.png', alt: 'About page for Solomon Rise & Care' },
      { src: '/Intex3.png', alt: 'Inquiry form on the Solomon Rise & Care website' },
      { src: '/Intex4.png', alt: 'Admin projects dashboard' },
      { src: '/Intex5.png', alt: 'Admin user management screen showing roles and account permissions' },
      { src: '/IntexMobile.png', alt: 'Mobile view of a Solomon Rise & Care project detail screen' },
    ],
  },
  {
    title: 'CougarCalc', date: '2026', type: 'Independent project',
    description: 'A production-hosted calculator for quick math, with standard arithmetic controls and a calculation history.',
    details: 'Built and deployed a classic calculator interface with standard arithmetic operations, expression entry, and a calculation history panel.',
    tags: ['Calculator', 'Web app', 'Production deployment'],
    images: [{ src: '/cougarCalc.png', alt: 'CougarCalc calculator interface with calculation history' }],
  },
  {
    title: 'Alumni Tools Site', date: '2025 — present', type: 'Product delivery',
    description: 'A user-informed React migration and connected reporting tools for 500+ users across 160+ alumni chapters.',
    details: 'Helped lead the initiation and ongoing process of a React migration, defining scope and weekly plans with Monday.com. Gathered requirements through user interviews and a Qualtrics survey, and mapped dashboard data flows with Figma and Lucidchart. Integrated three data sources using Oracle MySQL and Dremio for event planning, financial reporting, and chapter analytics. Helped replace an emailed-Excel scholarship workflow with on-site essay review, shared notes, allocation guidance, and automated data cleaning. Debugged legacy code and application logic to support the migration.',
    tags: ['React', 'MySQL', 'Dremio', 'Figma', 'Qualtrics'],
  },
  {
    title: 'Personal infrastructure lab', date: '2026', type: 'Independent practice',
    description: 'A Linux and Docker home lab for running services and practicing database administration.',
    details: 'Architected a Linux home server with Docker, multiple active environments, media and game services, and a centralized dashboard. Practiced PostgreSQL administration through roles, migrations, and permissions, building hands-on experience with service configuration and database access controls.',
    tags: ['Linux', 'Docker', 'PostgreSQL', 'Access controls'],
  },
  {
    title: 'Doctors Lounge website', date: 'Sep — Dec 2025', type: 'Client implementation',
    description: 'A three-month client engagement taking a consulting website from requirements to launch.',
    details: 'Served as technical product manager and owned quality assurance for a WordPress website for a medical residency consulting business. Translated client requirements into Figma mockups, improved checkout to reduce customer steps, and coordinated remote delivery. Implemented technical SEO and analytics tracking, set click-through and checkout goals, and helped the site reach at least 95/100 in Screaming Frog SEO scoring.',
    tags: ['WordPress', 'Figma', 'Quality assurance', 'SEO', 'Analytics'],
  },
  {
    title: 'AWS application deployment', date: 'IS 404 coursework', type: 'Cloud infrastructure labs',
    description: 'Deployed a Node.js application on Elastic Beanstalk with an RDS PostgreSQL database.',
    details: 'Completed hands-on AWS Cloud Infrastructure (IS 404) labs deploying a Node.js application to Elastic Beanstalk and connecting it to Amazon RDS PostgreSQL. Configured IAM, application environment variables, DNS, ACM TLS, and health-check endpoints. This coursework connects application deployment, managed databases, access configuration, and HTTPS in a working cloud environment.',
    tags: ['AWS', 'Elastic Beanstalk', 'RDS PostgreSQL', 'IAM', 'ACM', 'Node.js'],
  },
  {
    title: 'Gather · Local events', date: 'IS 401 coursework', type: 'Product discovery & delivery',
    description: 'A local events discovery site designed to help people find activities, be more social, and meet new friends.',
    details: 'Worked in a team of four to identify a pain point: helping people become aware of local activities and events where they can socialize and meet new friends. We proposed possible solutions, selected an approach, and created a product requirements document (PRD) and supporting requirements. Using Scrum with weekly sprints, we built and completed the Gather site to our specification. The implementation brings together listings from five BYU event sources and includes authentication, bookmarks, and RSVPs. Built with a Node.js server, Supabase PostgreSQL and authentication, and Cheerio event-import scripts.',
    tags: ['Product discovery', 'PRD', 'Scrum', 'Node.js', 'Supabase', 'PostgreSQL', 'JavaScript', 'Cheerio'],
    url: 'https://github.com/Hunter1058/Gather-IS401Product',
  },

];

export default projects;
