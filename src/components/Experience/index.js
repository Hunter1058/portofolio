import './index.scss';
import { useEffect } from 'react';
import Starfield from '../Starfield';
import Navigation from '../Navigation';
import projects from '../../data/projects';

const roles = [
    {
        dates: 'NOV 2025 — PRESENT',
        title: 'Web Developer',
        company: 'BYU Alumni Relations · Provo, UT',
        bullets: [
            'Helped lead the initiation and ongoing process of a site redesign and React migration supporting 500+ users across 160 alumni chapters.',
            'Outlined project scope and weekly plans, using Monday.com to coordinate work and consistently track progress toward target goals.',
            'Met with legacy-site users and created a Qualtrics survey to understand user needs, satisfaction, and use cases before redesigning processes.',
            'Helped redesign the dashboard around frequently used web apps so new users could navigate the system more quickly.',
            'Helped replace an emailed-Excel scholarship workflow with an on-site essay review, annotation, shared-notes, allocation, and automated data-cleaning process.',
            'Integrated three data sources using Oracle MySQL and Dremio; mapped dashboard data flows with Figma and Lucidchart.',
            'Debugged legacy code and application logic to support the site migration.',
            'Build reusable UI patterns for event planning, financial reporting, and analytics workflows.',
        ],
    },
    {
        dates: 'SEP 2025 — DEC 2025',
        title: 'Technical Product Manager Intern',
        company: 'Into the Doctors Lounge · Remote',
        bullets: [
            'Served as product manager on a team launching a WordPress website for a medical residency consulting business.',
            'Translated requirements into Figma mockups, reduced checkout steps, and implemented technical SEO and analytics tracking.',
            'Owned quality assurance for the finished website and set goals for efficient click-through to key pages and checkout.',
            'Worked remotely with the client to communicate requirements, present the functioning site, and refine the product around their vision; the site reached at least 95/100 in Screaming Frog SEO scoring.',
        ],
    },
    {
        dates: 'JUL 2025 — NOV 2025',
        title: 'IT Specialist',
        company: 'BYU FHSS Computing Services · Provo, UT',
        bullets: [
            'Supported faculty, staff, and students across four buildings in BYU’s largest college.',
            'Diagnosed hardware, software, account, and network issues while communicating clearly with non-technical users.',
            'Deployed standardized system images, configured devices, and supported computing labs and endpoint readiness.',
            'Balanced urgent support requests with dependable documentation and repeatable solutions.',
        ],
    },
    {
        dates: 'MAR 2022 — MAR 2024',
        title: 'Volunteer Representative',
        company: 'The Church of Jesus Christ of Latter-day Saints · Fortaleza, Brazil',
        bullets: ['Led and trained diverse groups of peer missionaries.', 'Used fluent Portuguese to mentor individuals and coordinate community outreach.'],
    },
];

const Experience = () => {
    useEffect(() => {
        if (!('IntersectionObserver' in window)) {
            document.querySelectorAll('.resume-page .reveal').forEach((item) => item.classList.add('is-visible'));
            return undefined;
        }
        const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.target.classList.toggle('is-visible', entry.isIntersecting)), { threshold: 0.12 });
        document.querySelectorAll('.resume-page .reveal').forEach((item) => observer.observe(item));
        return () => observer.disconnect();
    }, []);

    return (
    <main className="resume-page">
        <Starfield />
        <Navigation className="resume-topbar" />
        <div className="resume-shell">
            <section className="resume-hero reveal is-visible">
                <p className="eyebrow">Work experience · Resume</p>
                <h1>The work behind<br /><span>the work.</span></h1>
                <p>Information Systems student and technical builder pursuing cloud infrastructure, DevOps, and technical consulting internships, with hands-on experience in AWS deployment, databases, and systems troubleshooting.</p>
                <div className="resume-contact"><a href="mailto:hunterpotter1058@gmail.com">hunterpotter1058@gmail.com</a><a href="https://www.linkedin.com/in/hpotter0" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://github.com/Hunter1058" target="_blank" rel="noreferrer">GitHub ↗</a></div>
            </section>
            <section className="resume-section">
                <div className="resume-label">01 / Experience in delivery</div>
                <div className="resume-roles">{roles.map((role) => <article className="resume-role reveal" key={role.title}><div className="resume-date">{role.dates}</div><div><h2>{role.title}</h2><p className="resume-company">{role.company}</p><ul>{role.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul></div></article>)}</div>
            </section>
            <section className="resume-section resume-grid">
                <div><div className="resume-label">02 / Education</div><h2>Brigham Young University</h2><p>Bachelor of Science · Information Systems<br />Marriott School of Business · Expected April 2028 · GPA 3.80</p><p>Relevant coursework: AWS Cloud Infrastructure (IS 404), PostgreSQL / SQL (IS 402), Python (IS 303), Web Development, and Statistics.</p></div>
                <div><div className="resume-label">03 / Working toolkit</div><div className="resume-capabilities"><span>React</span><span>Python / Pandas</span><span>Node.js</span><span>PostgreSQL</span><span>JavaScript</span><span>SQL / MySQL</span><span>Dremio</span><span>AWS · Elastic Beanstalk / RDS / IAM / ACM</span><span>Docker</span><span>Linux</span><span>Tableau</span><span>Figma / Lucidchart</span><span>DNS / TLS</span><span>Portuguese · fluent</span><span>Git</span><span>WordPress</span></div></div>
            </section>
            <section className="resume-section resume-projects">
                <div className="resume-label">04 / Selected delivery work</div>
                <div>{projects.map((project) => <article key={project.title}><h2>{project.title}</h2><p>{project.description}</p></article>)}<a className="text-link" href="/projects">Explore project details ↗</a></div>
            </section>
        </div>
    </main>
    );
};

export default Experience;
