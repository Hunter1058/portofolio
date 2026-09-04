import './index.scss';
import { useEffect } from 'react';
import logo from '../../assets/images/mylogo.png';
import Starfield from '../Starfield';

const roles = [
    {
        dates: 'NOV 2025 — PRESENT',
        title: 'Web Developer',
        company: 'BYU Alumni Relations · Provo, UT',
        bullets: [
            'Lead a site-wide React migration supporting 500+ users across 160 alumni chapters.',
            'Build reusable UI patterns for event planning, financial reporting, and analytics workflows.',
            'Connect MySQL and Dremio data to real-time tracking tools that make distributed operations easier to understand.',
        ],
    },
    {
        dates: 'SEP 2025 — DEC 2025',
        title: 'Technical Product Manager Intern',
        company: 'Into the Doctors Lounge · Remote',
        bullets: [
            'Managed a client website from discovery and Figma flows through WordPress implementation and launch.',
            'Translated business goals into practical product decisions, content structure, and an improved checkout experience.',
            'Applied SEO-informed improvements to strengthen the site’s organic visibility.',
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
        <header className="resume-topbar">
            <a className="brand" href="/" aria-label="Hunter Potter home"><img src={logo} alt="" /><span>Hunter Potter<span className="brand-dot">.</span></span></a>
            <a className="text-link" href="/">Back to portfolio <span>↗</span></a>
        </header>
        <div className="resume-shell">
            <section className="resume-hero reveal is-visible">
                <p className="eyebrow">Work experience · Resume</p>
                <h1>The work behind<br /><span>the work.</span></h1>
                <p>Data-minded developer and systems thinker focused on building clear products, reliable infrastructure, and useful implementations.</p>
                <div className="resume-contact"><a href="mailto:hunterpotter1058@gmail.com">hunterpotter1058@gmail.com</a><a href="https://www.linkedin.com/in/hpotter0" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://github.com/Hunter1058" target="_blank" rel="noreferrer">GitHub ↗</a></div>
            </section>
            <section className="resume-section">
                <div className="resume-label">01 / Experience</div>
                <div className="resume-roles">{roles.map((role) => <article className="resume-role reveal" key={role.title}><div className="resume-date">{role.dates}</div><div><h2>{role.title}</h2><p className="resume-company">{role.company}</p><ul>{role.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul></div></article>)}</div>
            </section>
            <section className="resume-section resume-grid">
                <div><div className="resume-label">02 / Education</div><h2>Brigham Young University</h2><p>Bachelor of Science · Information Systems</p><p>Coursework and practice across software development, databases, data visualization, systems analysis, and user-centered product work.</p></div>
                <div><div className="resume-label">03 / Capabilities</div><div className="resume-capabilities"><span>React</span><span>Python</span><span>JavaScript</span><span>SQL / MySQL</span><span>Dremio</span><span>AWS</span><span>Docker</span><span>Linux</span><span>Tableau</span><span>Figma</span><span>Git</span><span>WordPress</span></div></div>
            </section>
            <section className="resume-section resume-projects">
                <div className="resume-label">04 / Selected projects</div>
                <div><article><h2>Alumni data experience</h2><p>React migration and data-backed dashboards for event planning, financial reporting, and chapter analytics.</p></article><article><h2>Personal infrastructure lab</h2><p>Linux home server with Docker, multiple active environments, media and game services, and a centralized dashboard.</p></article></div>
            </section>
        </div>
    </main>
    );
};

export default Experience;
