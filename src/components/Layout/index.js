import './index.scss';
import { useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowDown, faArrowUpRightFromSquare, faCode } from '@fortawesome/free-solid-svg-icons';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import Starfield from '../Starfield';
import Navigation from '../Navigation';

const Layout = () => {
    useEffect(() => {
        const sectionId = window.location.hash.slice(1);
        if (sectionId) document.getElementById(sectionId)?.scrollIntoView();
    }, []);
    useEffect(() => {
        if (!('IntersectionObserver' in window)) {
            document.querySelectorAll('.reveal').forEach((item) => item.classList.add('is-visible'));
            return undefined;
        }
        const revealItems = document.querySelectorAll('.reveal');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => entry.target.classList.toggle('is-visible', entry.isIntersecting));
        }, { threshold: 0.12 });
        revealItems.forEach((item) => observer.observe(item));
        return () => observer.disconnect();
    }, []);
    const skillGroups = [
        { label: 'Build + communicate', skills: ['React', 'Python / Pandas', 'JavaScript / Node.js', 'Git'] },
        { label: 'Understand data', skills: ['SQL / PostgreSQL', 'MySQL', 'Dremio', 'Tableau'] },
        { label: 'Implement systems', skills: ['AWS', 'Docker', 'Linux', 'WordPress'] },
    ];

    return (
        <main className="portfolio">
            <Starfield />
            <Navigation className="topbar" />

            <div className="page">
                <section className="hero" id="top">
                    <div className="hero-copy">
                        <p className="eyebrow">Information Systems student · BYU Marriott School of Business</p>
                        <h1>Designing<br /><em>Solutions</em></h1>
                        <p className="hero-intro">I&apos;m Hunter Potter, an Information Systems student building practical experience in cloud infrastructure, DevOps, and technical consulting.</p>
                        <div className="role-list"><span>CLOUD INFRASTRUCTURE |</span><span> DEVOPS |</span><span> TECHNICAL CONSULTING</span></div>
                        <div className="hero-actions">
                            <a className="button button-primary" href="#work">See what I&apos;ve built <FontAwesomeIcon icon={faArrowDown} /></a>
                            <a className="text-link" href="mailto:hunterpotter1058@gmail.com">Let&apos;s talk <span>↗</span></a>
                        </div>
                    </div>
                    <div className="hero-art" aria-label="Cloud, data, and systems">
                        <div className="orbit orbit-one" />
                        <div className="orbit orbit-two" />
                        <div className="hero-photo-placeholder">
                            <img className="hero-portrait" src="/HunterPotter.PNG" alt="Portrait of Hunter Potter" />
                            <div className="hero-photo-caption">
                                <span className="photo-placeholder-label">Built on curiosity</span>
                                <strong>Cloud. Data. Systems.</strong>
                                <span className="photo-placeholder-hint">From application to infrastructure</span>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="skills-section reveal" aria-labelledby="skills-heading">
                    <div className="section-label"><span>01</span> How I contribute</div>
                    <div className="skills-content">
                        <h2 id="skills-heading">A practical toolkit for <span>better decisions.</span></h2>
                        <div className="skill-groups">
                            {skillGroups.map((group) => <div className="skill-group" key={group.label}><span className="skill-group-label">{group.label}</span><div>{group.skills.map((skill) => <span className="skill-pill" key={skill}>{skill}</span>)}</div></div>)}
                        </div>
                    </div>
                </section>

                <section className="intro-section reveal" id="story">
                    <div className="section-label"><span>02</span> My story</div>
                    <div>
                        <h2>Curiosity brought me here.<br /><span>People give the work purpose.</span></h2>
                        <p className="body-copy">I&apos;m Hunter, an Information Systems student at BYU&apos;s Marriott School of Business. I enjoy understanding how things work and finding ways to make them more useful for the people who depend on them.</p>
                        <p className="body-copy">From 2022 to 2024, I served as a volunteer representative in Fortaleza, Brazil. Learning Portuguese, mentoring others, and working with people from different backgrounds helped shape how I listen, communicate, and approach unfamiliar challenges.</p>
                        <p className="body-copy">Back at BYU, that curiosity has taken me from helping people troubleshoot IT issues to developing websites and learning cloud infrastructure. Outside of coursework, I keep experimenting with my Linux and Docker home lab. I&apos;m still learning where that path will lead, and I&apos;m drawn to work that brings people and technology together.</p>
                        <a className="text-link" href="https://www.linkedin.com/in/hpotter0" target="_blank" rel="noreferrer">More on LinkedIn <FontAwesomeIcon icon={faArrowUpRightFromSquare} /></a>
                    </div>
                </section>

                <section className="work-section reveal" id="work">
                    <div className="section-heading">
                        <div className="section-label"><span>03</span> Selected delivery work</div>
                        <p>Examples of translating needs into systems, interfaces, and shipped experiences.</p>
                    </div>
                    <div className="project-grid">
                        <article className="project-card project-featured">
                            <div className="project-visual dashboard-visual"><div className="window-bar"><i /><i /><i /></div><div className="chart chart-a" /><div className="chart chart-b" /><div className="mini-panel" /></div>
                            <div className="project-meta"><span>01 / Product + Frontend</span><span>2025 — now</span></div>
                            <h3>Alumni Tools Site</h3>
                            <p>Helping lead a user-informed React migration for 500+ people across 160 alumni chapters, integrating three data sources with MySQL and Dremio and streamlining scholarship review to replace emailed spreadsheets.</p>
                            <div className="tag-row"><span>React</span><span>MySQL</span><span>Dremio</span></div>
                        </article>
                        <article className="project-card project-dark">
                            <div className="project-visual server-visual"><div className="server-rack"><i /><i /><i /><i /></div><div className="server-orbit" /></div>
                            <div className="project-meta"><span>02 / Infrastructure</span><span>2026</span></div>
                            <h3>Understanding infrastructure, hands-on.</h3>
                            <p>Built a Linux and Docker home lab with media and game services, a centralized dashboard, and PostgreSQL practice covering roles, migrations, and permissions.</p>
                            <div className="tag-row"><span>Docker</span><span>Linux</span><span>PostgreSQL</span></div>
                        </article>
                        <article className="project-card project-small">
                            <div className="project-icon"><FontAwesomeIcon icon={faCode} /></div>
                            <div className="project-meta"><span>03 / Client delivery</span><span>2025</span></div>
                            <h3>From client brief to shipped site.</h3>
                            <p>As product manager, owned QA and helped set click-through and SEO goals for a remote client’s WordPress launch, reaching at least 95/100 in Screaming Frog.</p>
                            <div className="tag-row"><span>WordPress</span><span>Figma</span><span>SEO</span></div>
                        </article>
                        <article className="project-card project-cloud">
                            <div className="project-meta"><span>04 / AWS coursework · IS 404</span><span>Hands-on labs</span></div>
                            <h3>From application to cloud deployment.</h3>
                            <p>Deployed a Node.js app to Elastic Beanstalk with RDS PostgreSQL. Configured IAM, environment variables, DNS, ACM TLS, and health-check endpoints.</p>
                            <div className="tag-row"><span>Elastic Beanstalk</span><span>RDS</span><span>IAM / ACM</span></div>
                            <a className="text-link project-details-link" href="/projects">Explore all projects ↗</a>
                        </article>
                    </div>
                </section>

                <section className="experience-section reveal">
                    <div className="section-label"><span>04</span> Experience in delivery</div>
                    <div className="experience-list">
                        <div className="experience-item"><span className="experience-date">NOV 2025 — NOW</span><div><h3>Web Developer <small>BYU Alumni Relations</small></h3><p>Helped scope and coordinate a user-informed redesign and migration, streamlining scholarship review and automating data cleaning.</p></div></div>
                        <div className="experience-item"><span className="experience-date">SEP — DEC 2025</span><div><h3>Technical Product Manager Intern <small>Into the Doctors Lounge</small></h3><p>Owned QA, set click-through and SEO goals, and communicated remotely with a client to launch a functioning WordPress site.</p></div></div>
                        <div className="experience-item"><span className="experience-date">JUL — NOV 2025</span><div><h3>IT Specialist <small>BYU FHSS Computing Services</small></h3><p>Supported users across four buildings, deployed standardized system images, and resolved device, application, and network-access issues.</p></div></div>
                    </div>
                </section>

                <section className="contact-section" id="contact">
                    <div className="contact-mark">Hunter Potter<span>.</span></div>
                    <div><p className="eyebrow">Looking for a technical partner?</p><h2>Let&apos;s move<br /><em>the work forward.</em></h2><a className="button button-light contact-email" href="mailto:hunterpotter1058@gmail.com">hunterpotter1058@gmail.com <span>↗</span></a></div>
                    <div className="contact-footer"><span>© 2026 Hunter Potter</span><span>Built with curiosity in Provo, UT</span><div><a href="https://github.com/Hunter1058" aria-label="GitHub"><FontAwesomeIcon icon={faGithub} /></a><a href="https://www.linkedin.com/in/hpotter0" aria-label="LinkedIn"><FontAwesomeIcon icon={faLinkedin} /></a></div></div>
                </section>
            </div>
        </main>
    );
};

export default Layout