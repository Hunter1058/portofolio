import './index.scss';
import { useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowDown, faArrowUpRightFromSquare, faCode } from '@fortawesome/free-solid-svg-icons';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import logo from '../../assets/images/mylogo.png';
import Starfield from '../Starfield';

const Layout = () => {
    useEffect(() => {
        if (!('IntersectionObserver' in window)) return undefined;
        const revealItems = document.querySelectorAll('.reveal');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => entry.target.classList.toggle('is-visible', entry.isIntersecting));
        }, { threshold: 0.12 });
        revealItems.forEach((item) => observer.observe(item));
        return () => observer.disconnect();
    }, []);
    const skillGroups = [
        { label: 'Build', skills: ['React', 'Python', 'JavaScript', 'Git'] },
        { label: 'Move data', skills: ['SQL', 'MySQL', 'Dremio', 'Tableau'] },
        { label: 'Run systems', skills: ['AWS', 'Docker', 'Linux', 'WordPress'] },
    ];

    return (
        <main className="portfolio">
            <Starfield />
            <header className="topbar">
                <a className="brand" href="#top" aria-label="Hunter Potter home">
                    <img src={logo} alt="" />
                    <span>Hunter Potter<span className="brand-dot">.</span></span>
                </a>
                <nav className="topnav" aria-label="Main navigation">
                    <a href="#work">Work</a>
                    <a href="/projects">Projects</a>
                    <a href="/about">About</a>
                    <a href="/experience">Resume</a>
                    <a href="#story">Story</a>
                    <a href="#contact">Contact</a>
                </nav>
                <a className="availability" href="mailto:hunterpotter1058@gmail.com">
                    <span className="status-dot" /> Open to opportunities
                </a>
            </header>

            <div className="page">
                <section className="hero" id="top">
                    <div className="hero-copy">
                        <p className="eyebrow">Information systems specialist · Provo, UT</p>
                        <h1>Making complex<br /><em>systems</em> work better.</h1>
                        <p className="hero-intro">I&apos;m Hunter Potter — a data-minded builder preparing for work in data engineering, AWS infrastructure, and technical implementation consulting.</p>
                        <div className="role-list"><span>DATA ENGINEERING</span><span>AWS INFRASTRUCTURE</span><span>TECHNICAL IMPLEMENTATION</span></div>
                        <div className="hero-actions">
                            <a className="button button-primary" href="#work">See what I&apos;ve built <FontAwesomeIcon icon={faArrowDown} /></a>
                            <a className="text-link" href="mailto:hunterpotter1058@gmail.com">Let&apos;s talk <span>↗</span></a>
                        </div>
                    </div>
                    <div className="hero-art" aria-label="Abstract illustration">
                        <div className="orbit orbit-one" />
                        <div className="orbit orbit-two" />
                        <div className="hero-photo-placeholder">
                            <span className="photo-placeholder-label">Professional photo</span>
                            <strong>Coming soon</strong>
                            <span className="photo-placeholder-hint">Drop your headshot here</span>
                        </div>
                    </div>
                </section>

                <section className="skills-section reveal" aria-labelledby="skills-heading">
                    <div className="section-label"><span>01</span> What I work with</div>
                    <div className="skills-content">
                        <h2 id="skills-heading">A practical toolkit for <span>real systems.</span></h2>
                        <div className="skill-groups">
                            {skillGroups.map((group) => <div className="skill-group" key={group.label}><span className="skill-group-label">{group.label}</span><div>{group.skills.map((skill) => <span className="skill-pill" key={skill}>{skill}</span>)}</div></div>)}
                        </div>
                    </div>
                </section>

                <section className="intro-section reveal" id="story">
                    <div className="section-label"><span>02</span> A little context</div>
                    <div>
                        <h2>Technical enough to build it. Curious enough to understand <span>why it matters.</span></h2>
                        <p className="body-copy">I bring together React development, SQL and database work, cloud infrastructure, and user research. At BYU Alumni Relations, I lead a site-wide React migration for 500+ users across 160 chapters while integrating MySQL and Dremio data into real-time tracking tools.</p>
                        <a className="text-link" href="https://www.linkedin.com/in/hpotter0" target="_blank" rel="noreferrer">More on LinkedIn <FontAwesomeIcon icon={faArrowUpRightFromSquare} /></a>
                    </div>
                </section>

                <section className="work-section reveal" id="work">
                    <div className="section-heading">
                        <div className="section-label"><span>03</span> Selected work</div>
                        <p>Proof that I can move from architecture to a polished experience.</p>
                    </div>
                    <div className="project-grid">
                        <article className="project-card project-featured">
                            <div className="project-visual dashboard-visual"><div className="window-bar"><i /><i /><i /></div><div className="chart chart-a" /><div className="chart chart-b" /><div className="mini-panel" /></div>
                            <div className="project-meta"><span>01 / Product + Frontend</span><span>2025 — now</span></div>
                            <h3>Turning chapter data into decisions.</h3>
                            <p>Leading a React UI/UX migration for event planning, financial reporting, and analytics dashboards used by 500+ people across 160 alumni chapters.</p>
                            <div className="tag-row"><span>React</span><span>MySQL</span><span>Dremio</span></div>
                        </article>
                        <article className="project-card project-dark">
                            <div className="project-visual server-visual"><div className="server-rack"><i /><i /><i /><i /></div><div className="server-orbit" /></div>
                            <div className="project-meta"><span>02 / Infrastructure</span><span>2026</span></div>
                            <h3>Infrastructure, hands-on.</h3>
                            <p>Architected a Linux home server with Docker, multiple active environments, a media server, game server, and centralized dashboard.</p>
                            <div className="tag-row"><span>Docker</span><span>Linux</span><span>AWS</span></div>
                        </article>
                        <article className="project-card project-small">
                            <div className="project-icon"><FontAwesomeIcon icon={faCode} /></div>
                            <div className="project-meta"><span>03 / Client delivery</span><span>2025</span></div>
                            <h3>From messy brief to shipped site.</h3>
                            <p>Managed a client website from Figma mockups through WordPress launch, simplifying checkout and improving organic visibility.</p>
                            <div className="tag-row"><span>WordPress</span><span>Figma</span><span>SEO</span></div>
                        </article>
                    </div>
                </section>

                <section className="experience-section reveal">
                    <div className="section-label"><span>04</span> Experience in practice</div>
                    <div className="experience-list">
                        <div className="experience-item"><span className="experience-date">NOV 2025 — NOW</span><div><h3>Web Developer <small>BYU Alumni Relations</small></h3><p>Owning the front-end of a site-wide React migration and connecting the data behind it.</p></div></div>
                        <div className="experience-item"><span className="experience-date">SEP — DEC 2025</span><div><h3>Technical Product Manager Intern <small>Into the Doctors Lounge</small></h3><p>Managed a client website end-to-end, from Figma flows to SEO-informed launch.</p></div></div>
                        <div className="experience-item"><span className="experience-date">JUL — NOV 2025</span><div><h3>IT Specialist <small>BYU FHSS Computing Services</small></h3><p>Kept people and systems moving across the largest college on campus.</p></div></div>
                    </div>
                </section>

                <section className="contact-section" id="contact">
                    <div className="contact-mark">Hunter Potter<span>.</span></div>
                    <div><p className="eyebrow">Looking for a systems thinker?</p><h2>Let&apos;s make<br /><em>something work.</em></h2><a className="button button-light" href="mailto:hunterpotter1058@gmail.com">hunterpotter1058@gmail.com <span>↗</span></a></div>
                    <div className="contact-footer"><span>© 2026 Hunter Potter</span><span>Built with curiosity in Provo, UT</span><div><a href="https://github.com/Hunter1058" aria-label="GitHub"><FontAwesomeIcon icon={faGithub} /></a><a href="https://www.linkedin.com/in/hpotter0" aria-label="LinkedIn"><FontAwesomeIcon icon={faLinkedin} /></a></div></div>
                </section>
            </div>
        </main>
    );
};

export default Layout