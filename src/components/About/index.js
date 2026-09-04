import './index.scss';
import { useEffect } from 'react';
import Starfield from '../Starfield';
import logo from '../../assets/images/mylogo.png';

const About = () => {
    useEffect(() => {
        if (!('IntersectionObserver' in window)) return undefined;
        const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.target.classList.toggle('is-visible', entry.isIntersecting)), { threshold: .12 });
        document.querySelectorAll('.about-page .reveal').forEach((item) => observer.observe(item));
        return () => observer.disconnect();
    }, []);
    return <main className="about-page"><Starfield /><header className="simple-topbar"><a className="brand" href="/" aria-label="Hunter Potter home"><img src={logo} alt="" /><span>Hunter Potter<span className="brand-dot">.</span></span></a><a className="text-link" href="/">Back to portfolio <span>↗</span></a></header><div className="about-shell">
        <section className="about-hero reveal is-visible"><p className="eyebrow">About Hunter</p><h1>More than<br /><span>the résumé.</span></h1><p>I&apos;m a curious person who likes understanding how things work, making useful things, and finding the fun in the details.</p></section>
        <section className="about-intro reveal"><div className="photo-placeholder"><span>Personal photo coming soon</span><small>Drop a hobby or travel photo here</small></div><div><p className="eyebrow">A little more personal</p><h2>Where I&apos;m from, what I&apos;m into, and what keeps me curious.</h2><p>I grew up in [your hometown / region] and now call Provo, Utah home. Placeholder copy lives here for the story you want to tell: the people and places that shaped you, the way you approach learning, and the things that make you feel most like yourself.</p><p>Outside of work, I enjoy [hobby one], [hobby two], and [hobby three]. Whether I&apos;m exploring somewhere new, working on a personal project, or spending time with friends and family, I&apos;m usually collecting ideas for the next thing to build.</p></div></section>
        <section className="about-cards"><article className="reveal"><span>01</span><h2>Always learning</h2><p>Currently exploring cloud architecture, data systems, and the tools that make teams more effective.</p></article><article className="reveal"><span>02</span><h2>Hands-on by default</h2><p>I learn best by making: tinkering with infrastructure, testing an idea, and improving it one pass at a time.</p></article><article className="reveal"><span>03</span><h2>People matter</h2><p>The best technical work starts with listening. I care about clarity, empathy, and making technology feel approachable.</p></article></section>
    </div></main>;
};
export default About;
