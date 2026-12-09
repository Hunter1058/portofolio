import './index.scss';
import { useEffect, useRef, useState } from 'react';
import projects from '../../data/projects';
import Starfield from '../Starfield';
import Navigation from '../Navigation';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCloud, faServer, faLaptopCode, faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons';

const projectIcons = {
    'Cloud infrastructure labs': faCloud,
    'Independent practice': faServer,
};
const ProjectPreview = ({ project }) => {
    const projectIndex = projects.indexOf(project);
    const image = project.images?.[0];
    return <div className={`catalog-preview preview-${projectIndex % 4}`} aria-hidden="true">
        {image ? <img className="preview-image" src={image.src} alt="" /> : <>
            <span className="preview-grid" />
            <FontAwesomeIcon icon={projectIcons[project.type] ?? faLaptopCode} />
            <span className="preview-label">{project.tags[0]} / {project.tags[1]}</span>
        </>}
    </div>;
};

const ScreenshotCarousel = ({ images }) => {
    const [index, setIndex] = useState(0);
    const current = images[index];
    const move = (direction) => setIndex((previous) => (previous + direction + images.length) % images.length);

    return (
        <section className="project-screenshots" aria-label="Screenshots">
            <figure>
                <img className="screenshot-slide" src={current.src} alt={current.alt} />
                <figcaption className="screenshot-controls">
                    <button type="button" onClick={() => move(-1)} aria-label="Previous screenshot">
                        <FontAwesomeIcon icon={faChevronLeft} />
                    </button>
                    <span role="status">{index + 1} / {images.length} · {current.alt}</span>
                    <button type="button" onClick={() => move(1)} aria-label="Next screenshot">
                        <FontAwesomeIcon icon={faChevronRight} />
                    </button>
                </figcaption>
            </figure>
        </section>
    );
};

const Projects = () => {
    const [selected, setSelected] = useState(null);
    const [query, setQuery] = useState('');
    const [category, setCategory] = useState('All projects');
    const categories = ['All projects', ...new Set(projects.map((project) => project.type))];
    const visibleProjects = projects.filter((project) => (category === 'All projects' || project.type === category) && [project.title, project.description, ...project.tags].join(' ').toLowerCase().includes(query.toLowerCase()));
    const hasGallery = selected?.images?.length > 1;
    const dialogRef = useRef(null);
    useEffect(() => {
        if (!selected) return undefined;
        const previousFocus = document.activeElement;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        dialogRef.current.querySelector('button').focus();
        const handleKey = (event) => {
            if (event.key === 'Escape') setSelected(null);
            if (event.key === 'Tab') {
                const controls = dialogRef.current.querySelectorAll('button, a[href]');
                const first = controls[0];
                const last = controls[controls.length - 1];
                if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
                else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
            }
        };
        document.addEventListener('keydown', handleKey);
        return () => {
            document.removeEventListener('keydown', handleKey);
            document.body.style.overflow = previousOverflow;
            previousFocus?.focus();
        };
    }, [selected]);
    return <main className="projects-page">
        <Starfield /><Navigation className="simple-topbar" />
        <div className="projects-shell">
            <section className="projects-hero"><p className="eyebrow">The project collection</p><h1>Built. Tested.<br /><span>Always learning.</span></h1><p>Browse client work, cloud labs, and experiments. Open a project to see the context, tools, and work behind it.</p></section>
            <div className="catalog-toolbar">
                <label className="catalog-search">Search projects<input type="search" placeholder="Try AWS, Python, or React" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
                <label className="catalog-filter">Browse by category<select value={category} onChange={(event) => setCategory(event.target.value)}>{categories.map((item) => <option key={item}>{item}</option>)}</select></label>
            </div>
            <p className="catalog-count" role="status">{visibleProjects.length} of {projects.length} projects · Select a card to explore</p>
            <section className="project-catalog" aria-label="Project catalog">
                {visibleProjects.map((project) => <button className="catalog-card" key={project.title} aria-haspopup="dialog" onClick={() => setSelected(project)}>
                    <ProjectPreview project={project} />
                    <div className="catalog-card-content"><span className="catalog-type">{project.type}</span><h2>{project.title}</h2><p>{project.description}</p><div className="catalog-tags">{project.tags.slice(0, 3).map((tag) => <span key={tag}>{tag}</span>)}</div><span className="catalog-date">{project.date}</span><span className="catalog-open">View project <span>↗</span></span></div>
                </button>)}
            </section>
            {!visibleProjects.length && <p className="catalog-empty">No matching projects. Try another search or category.</p>}
        </div>
        {selected && <div className="project-modal-backdrop" role="presentation" onClick={() => setSelected(null)}>
            <section className={hasGallery ? 'project-modal project-modal-gallery' : 'project-modal'} ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="project-title" onClick={(event) => event.stopPropagation()}>
                <button className="modal-close" onClick={() => setSelected(null)} aria-label="Close project details">×</button>
                {!hasGallery && <ProjectPreview project={selected} />}
                <div className="modal-content">
                    <p className="eyebrow">{selected.type} · {selected.date}</p>
                    <h2 id="project-title">{selected.title}</h2>
                    <p className="modal-summary">{selected.description}</p>
                    {hasGallery && <ScreenshotCarousel key={selected.title} images={selected.images} />}
                    <h3>About the project</h3>
                    {[].concat(selected.details).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    <h3>Tools & skills</h3>
                    <div className="tag-row">{selected.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                    {selected.url && <a className="modal-source" href={selected.url} target="_blank" rel="noreferrer">View source on GitHub ↗</a>}
                </div>
            </section>
        </div>}
    </main>;
};
export default Projects;
