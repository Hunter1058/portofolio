import './index.scss';
import { useEffect } from 'react';
import Starfield from '../Starfield';
import Navigation from '../Navigation';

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
            'Build reusable UI patterns and connect MySQL and Dremio data to event planning, financial reporting, and analytics workflows.',
        ],
    },
    {
        dates: 'SEP 2025 — DEC 2025',
        title: 'Technical Product Manager Intern',
        company: 'Into the Doctors Lounge · Remote',
        bullets: [
            'Served as product manager on a team launching a WordPress website for a medical residency consulting business.',
            'Owned quality assurance for the finished website and set goals for efficient click-through to key pages and checkout.',
            'Worked remotely with the client to communicate requirements, present the functioning site, and refine the product around their vision; the site reached at least 95/100 in Screaming Frog SEO scoring.',
        ],
    },
    {
        dates: 'JUL 2025 — NOV 2025',
        title: 'IT Specialist',
        company: 'BYU FHSS Computing Services · Provo, UT',
        bullets: [
            'Supported faculty, staff, and students across the largest college on campus.',
            'Diagnosed hardware, software, account, and network issues while communicating clearly with non-technical users.',
            'Balanced urgent support requests with dependable documentation and repeatable solutions.',
        ],
    },
];

const Experience = () => {
    useEffect(() => {
        if (!('IntersectionObserver' in window)) return undefined;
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
                <p>Information Systems student focused on technical project and product management, technology risk, and implementation consulting.</p>
                <div className="resume-contact"><a href="mailto:hunterpotter1058@gmail.com">hunterpotter1058@gmail.com</a><a href="https://www.linkedin.com/in/hpotter0" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://github.com/Hunter1058" target="_blank" rel="noreferrer">GitHub ↗</a></div>
            </section>
            <section className="resume-section">
                <div className="resume-label">01 / Experience in delivery</div>
                <div className="resume-roles">{roles.map((role) => <article className="resume-role reveal" key={role.title}><div className="resume-date">{role.dates}</div><div><h2>{role.title}</h2><p className="resume-company">{role.company}</p><ul>{role.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul></div></article>)}</div>
            </section>
            <section className="resume-section resume-grid">
                <div><div className="resume-label">02 / Education</div><h2>Brigham Young University</h2><p>Bachelor of Science · Information Systems</p><p>Coursework and practice across software development, databases, data visualization, systems analysis, and user-centered product work.</p></div>
                <div><div className="resume-label">03 / Working toolkit</div><div className="resume-capabilities"><span>Monday.com</span><span>SCRUM</span><span>Agile management</span><span>Project scoping</span><span>Stakeholder communication</span><span>User research</span><span>Quality assurance</span><span>Risk awareness</span><span>React</span><span>SQL / MySQL</span><span>Dremio</span><span>AWS</span><span>Docker</span><span>Linux</span><span>Figma</span><span>Git</span><span>WordPress</span></div></div>
            </section>
            <section className="resume-section resume-projects">
                <div className="resume-label">04 / Project + product work</div>
                <div><article><h2>Alumni data experience</h2><p>React migration and data-backed dashboards for event planning, financial reporting, and chapter analytics.</p></article><article><h2>Personal infrastructure lab</h2><p>Linux home server with Docker, multiple active environments, media and game services, and a centralized dashboard.</p></article></div>
            </section>
        </div>
    </main>
    );
};

export default Experience;
