import './index.scss';
import { useEffect, useState } from 'react';
import Starfield from '../Starfield';
import Navigation from '../Navigation';

const projects = [
    { title: 'Alumni data experience', date: '2025 — present', type: 'Product delivery', description: 'A user-informed redesign and migration that made core workflows easier to navigate.', details: 'Helped lead the initiation and ongoing process of a React migration for 500+ users across 160 chapters. Outlined project scope and weekly progress plans, used Monday.com to coordinate work, and gathered user input through legacy-site interviews and a Qualtrics survey. The work helped replace an emailed-Excel scholarship workflow with on-site essay review, shared notes, allocation guidance, and automated data cleaning.' },
    { title: 'Personal infrastructure lab', date: '2026', type: 'Technical risk awareness', description: 'A hands-on home server for learning how reliable systems behave.', details: 'Architected a Linux home server with Docker, multiple active environments, a media server, game server, and centralized dashboard.' },
    { title: 'Doctors Lounge website', date: '2025', type: 'Client implementation', description: 'A remote team project translating a consulting business vision into a functioning site.', details: 'Served as product manager and owned quality assurance for a WordPress website built for a medical residency consulting business. Set goals for click-through to key pages, checkout, and SEO, then worked remotely with the client to present a finished site that met their needs. The site reached at least 95/100 in Screaming Frog SEO scoring.' },
    { title: 'Real-time chapter tracking', date: '2025 — present', type: 'Implementation operations', description: 'Operational tools that help distributed teams see what is happening and act on it.', details: 'Connected operational data sources and designed interfaces that make reporting and chapter activity easier to act on.' },
];

const Projects = () => {
    const [selected, setSelected] = useState(null);
    useEffect(() => { if (!selected) return undefined; const close = (event) => event.key === 'Escape' && setSelected(null); document.addEventListener('keydown', close); return () => document.removeEventListener('keydown', close); }, [selected]);
    return <main className="projects-page"><Starfield /><Navigation className="simple-topbar" /><div className="projects-shell">
        <section className="projects-hero"><p className="eyebrow">Projects · A working archive</p><h1>Work that moves<br /><span>from need to delivery.</span></h1><p>A growing catalog of scoped projects, client implementations, and systems built to solve a real problem.</p></section>
        <section className="project-catalog" aria-label="Project catalog">{projects.map((project, index) => <button className="catalog-card reveal is-visible" key={project.title} onClick={() => setSelected(project)}><span className="catalog-number">0{index + 1}</span><span className="catalog-type">{project.type}</span><h2>{project.title}</h2><p>{project.description}</p><span className="catalog-date">{project.date} <b>↗</b></span></button>)}</section>
    </div>{selected && <div className="project-modal-backdrop" role="presentation" onClick={() => setSelected(null)}><section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-title" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setSelected(null)} aria-label="Close project details">×</button><p className="eyebrow">{selected.type} · {selected.date}</p><h2 id="project-title">{selected.title}</h2><p>{selected.details}</p><div className="tag-row"><span>Understand</span><span>Implement</span><span>Improve</span></div></section></div>}</main>;
};
export default Projects;
