const projects = [
  {
    title: 'Intex · Solomon Rise & Care', date: '2026', type: 'Full-stack application',
    description: 'A public website and staff platform for a nonprofit serving families in the Solomon Islands, with tools for partner inquiries, project management, and field reporting.',
    details: [
      'My BYU INTEX team built this platform for Solomon Rise & Care Association, which supports education, home repairs, clean water, and emergency assistance in the Solomon Islands. We wanted to make it easier for people to learn about the work and get involved, while giving staff a shared place to manage projects and review updates from the field.',
      'I set up the initial Express and EJS site structure and built the user management tools. Administrators could review access requests, set up accounts, and assign roles that controlled what people could access. I also built the workflow for tracking and following up on partner inquiries and integrated the Gemini API to flag possible spam or scams for staff review.',
      'I worked on offline drafts and sync for the mobile field workspace so staff could write reports when they had limited internet access. I connected report photos to private Amazon S3 storage and built review tools that let staff approve reports or send them back with feedback. I also helped troubleshoot sign-in and PostgreSQL permissions during the AWS deployment.',
    ],
    tags: ['Node.js', 'PostgreSQL', 'AWS', 'Express', 'EJS', 'Amazon S3', 'Role-based access', 'Gemini API', 'Offline sync'],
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
    title: 'Gather · Local events', date: 'IS 401 coursework', type: 'Product discovery & delivery',
    description: 'A campus events site that brings together listings from five BYU sources so students can find activities and make plans with friends.',
    details: [
      'My team of four wanted to make it easier for students to find things to do on campus and invite friends along. We compared a few ideas, wrote a product requirements document, and built Gather in weekly Scrum sprints. Students can browse campus events, bookmark them, RSVP, and send events to friends.',
      'I worked on mobile layouts, event filters, and the sharing flow, including sending events to friends within Gather. I also added tracking for event views and shares so our team could measure how people used those features. We built the site with Node.js and Supabase and used Cheerio to import event listings.',
    ],
    tags: ['Node.js', 'Supabase', 'Scrum', 'PostgreSQL', 'Cheerio', 'JavaScript', 'Product discovery', 'PRD'],
    images: [
      { src: '/gather-discover.jpg', alt: 'Gather Discover page with a featured event and recommendations' },
      { src: '/gather-events.jpg', alt: 'Gather Events page with search, filters, and upcoming BYU events' },
      { src: '/gather-calendar.jpg', alt: 'Gather Calendar page showing campus events in a monthly grid' },
    ],
    url: 'https://github.com/Hunter1058/Gather-IS401Product',
  },
  {
    title: 'Alumni Tools Site', date: '2025 — present', type: 'Product delivery',
    description: 'A redesign of BYU’s chapter tools in React, supporting 500+ users across 160+ alumni chapters.',
    details: [
      'I helped scope and plan the migration, interviewed users across five chapters, and ran a Qualtrics survey to learn where the old site slowed them down. I used that feedback and mapped how data reached the dashboard to help redesign it around the tools people used most.',
      'I integrated three data sources using MySQL and Dremio to support event planning, financial reporting, and chapter analytics. I also helped move scholarship review out of emailed Excel spreadsheets and into the site, where reviewers could read essays, share notes, and get guidance on award allocations. We automated data cleanup as part of that workflow.',
    ],
    tags: ['React', 'MySQL', 'Dremio', 'Figma', 'Qualtrics', 'Lucidchart'],
    images: [
      { src: '/alumni-dashboard.jpg', alt: 'Alumni Tools chapter dashboard with finances, progress, and quick links' },
      { src: '/alumni-grant-review.jpg', alt: 'Alumni Tools grant review page with essay filters and review instructions' },
      { src: '/alumni-user-management.jpg', alt: 'Alumni Tools user management page with account summaries and a searchable directory' },
    ],
  },
  {
    title: 'Doctors Lounge website', date: 'Sep — Dec 2025', type: 'Client implementation',
    description: 'A WordPress launch for a medical residency consulting business, with a simpler checkout and tools to track site performance.',
    details: [
      'As the technical product manager, I coordinated the project with the client over three months and owned quality assurance before launch. I turned their requirements into Figma mockups and helped simplify checkout so customers had fewer steps to complete a purchase.',
      'I set goals for how easily visitors could reach key pages and checkout, audited the site with Screaming Frog, and set up tracking with Google Analytics and Search Console.',
    ],
    tags: ['WordPress', 'Figma', 'Quality assurance', 'Screaming Frog', 'SEO', 'Google Analytics', 'Search Console'],
  },
  {
    title: 'AWS application deployment', date: 'IS 404 coursework', type: 'Cloud infrastructure labs',
    description: 'The infrastructure behind CougarCalc’s deployment, from load balancing and HTTPS to a managed PostgreSQL database.',
    details: [
      'I deployed CougarCalc to a load-balanced Elastic Beanstalk environment and connected it to Amazon RDS PostgreSQL over verified TLS. I configured DNS and an ACM certificate for browser HTTPS, and used IAM and Secrets Manager to provide the app with database credentials.',
      'I configured the environment to stream logs to CloudWatch and used separate checks to tell whether the app was running and whether it could reach its database.',
    ],
    tags: ['AWS', 'Elastic Beanstalk', 'RDS PostgreSQL', 'IAM', 'ACM', 'Secrets Manager', 'CloudWatch', 'Node.js'],
  },
  {
    title: 'CougarCalc', date: 'IS 404 coursework', type: 'Course project',
    description: 'A browser calculator with saved history that I used to practice collaborating in Git, deploying to AWS, and checking that the app worked end to end.',
    details: [
      'I started with the Express calculator provided in IS 404. It evaluates arithmetic expressions and saves a separate calculation history for each browser. That gave me a simple way to check the full setup after deployment: enter an expression, get the right answer, and see it show up in the saved history.',
      'For the Git lab, I updated the calculator’s header to identify our team. A classmate and I made overlapping edits on separate branches, worked through the merge conflicts, and combined our changes through pull requests. It was a chance to practice what happens when two people edit the same part of a shared codebase.',
      'On AWS, I configured the app’s PostgreSQL role to read and add history entries. I used the app’s health checks to tell whether the web server was running and whether the database was ready. The distinction mattered because the calculator could still return an answer when it couldn’t save the result.',
    ],
    tags: ['Git', 'Express', 'PostgreSQL', 'GitHub', 'Node.js', 'AWS'],
    images: [{ src: '/cougarCalc.png', alt: 'CougarCalc calculator interface with calculation history' }],
  },
  {
    title: 'Personal infrastructure lab', date: '2026', type: 'Independent practice',
    description: 'A Linux home server where I run everyday services and practice managing infrastructure.',
    details: 'I set up a Linux server and use Docker to run media and game servers alongside a dashboard that gives me one place to find them. I also use the lab to practice PostgreSQL administration by running migrations, creating roles, and configuring what each role can access.',
    tags: ['Linux', 'Docker', 'PostgreSQL', 'Access controls'],
  },

];

export default projects;
