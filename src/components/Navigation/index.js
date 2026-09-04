import './index.scss';
import logo from '../../assets/images/mylogo.png';

const Navigation = ({ className = '' }) => {
    const isHome = window.location.pathname === '/';
    const sectionLink = (section) => isHome ? `#${section}` : `/#${section}`;

    return (
        <header className={`site-topbar ${className}`}>
            <a className="brand" href="/" aria-label="Hunter Potter home">
                <img src={logo} alt="" />
                <span>Hunter Potter<span className="brand-dot">.</span></span>
            </a>
            <nav className="site-nav" aria-label="Main navigation">
                <a href={sectionLink('work')}>Work</a>
                <a href="/projects">Projects</a>
                <a href="/about">About</a>
                <a href="/experience">Resume</a>
                <a href={sectionLink('story')}>Story</a>
                <a href={sectionLink('contact')}>Contact</a>
            </nav>
            <a className="site-availability" href="mailto:hunterpotter1058@gmail.com">
                <span className="status-dot" /> Open to opportunities
            </a>
        </header>
    );
};

export default Navigation;
