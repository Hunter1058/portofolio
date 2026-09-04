import './index.scss';
import { useEffect, useState } from 'react';
import Starfield from '../Starfield';
import logo from '../../assets/images/mylogo.png';

const projects = [
    { title: 'Alumni data experience', date: '2025 — present', type: 'Data + frontend', description: 'A clearer way to plan events, understand finances, and track chapter activity.', details: 'Leading a site-wide React migration for 500+ users across 160 chapters. The work brings MySQL and Dremio data into real-time tracking tools and reusable workflows.' },
    { title: 'Personal infrastructure lab', date: '2026', type: 'Cloud + infrastructure', description: 'A hands-on home server for learning how reliable systems behave.', details: 'Architected a Linux home server with Docker, multiple active environments, a media server, game server, and centralized dashboard.' },
    { title: 'Doctors Lounge website', date: '2025', type: 'Implementation', description: 'From Figma flows and a messy brief to a launched client experience.', details: 'Managed the site end-to-end through WordPress implementation, simplifying checkout and applying SEO-informed improvements.' },
    { title: 'Real-time chapter tracking', date: '2025 — present', type: 'Data systems', description: 'Data-backed tools that help distributed teams see what is happening.', details: 'Connected operational data sources and designed interfaces that make reporting and chapter activity easier to act on.' },
];

const Projects = () => {
    const [selected, setSelected] = useState(null);
    useEffect(() => { if (!selected) return undefined; const close = (event) => event.key === 'Escape' && setSelected(null); document.addEventListener('keydown', close); return () => document.removeEventListener('keydown', close); }, [selected]);
    return <main className="projects-page"><Starfield /><header className="simple-topbar"><a className="brand" href="/" aria-label="Hunter Potter home"><img src={logo} alt="" /><span>Hunter Potter<span className="brand-dot">.</span></span></a><a className="text-link" href="/">Back to portfolio <span>↗</span></a></header><div className="projects-shell">
        <section className="projects-hero"><p className="eyebrow">Projects · A working archive</p><h1>Things I&apos;ve<br /><span>made useful.</span></h1><p>A growing catalog of experiments, client work, and systems built to solve a real problem.</p></section>
        <section className="project-catalog" aria-label="Project catalog">{projects.map((project, index) => <button className="catalog-card reveal is-visible" key={project.title} onClick={() => setSelected(project)}><span className="catalog-number">0{index + 1}</span><span className="catalog-type">{project.type}</span><h2>{project.title}</h2><p>{project.description}</p><span className="catalog-date">{project.date} <b>↗</b></span></button>)}</section>
    </div>{selected && <div className="project-modal-backdrop" role="presentation" onClick={() => setSelected(null)}><section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-title" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setSelected(null)} aria-label="Close project details">×</button><p className="eyebrow">{selected.type} · {selected.date}</p><h2 id="project-title">{selected.title}</h2><p>{selected.details}</p><div className="tag-row"><span>Research</span><span>Build</span><span>Iterate</span></div></section></div>}</main>;
};
export default Projects;
