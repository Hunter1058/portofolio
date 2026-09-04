import './index.scss';
import { useEffect } from 'react';
import Starfield from '../Starfield';
import Navigation from '../Navigation';

const About = () => {
    useEffect(() => {
        if (!('IntersectionObserver' in window)) return undefined;
        const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.target.classList.toggle('is-visible', entry.isIntersecting)), { threshold: .12 });
        document.querySelectorAll('.about-page .reveal').forEach((item) => observer.observe(item));
        return () => observer.disconnect();
    }, []);
    return <main className="about-page"><Starfield /><Navigation className="simple-topbar" /><div className="about-shell">
        <section className="about-hero reveal is-visible"><p className="eyebrow">About Hunter</p><h1>Technical context<br /><span>for confident delivery.</span></h1><p>I&apos;m an Information Systems student focused on connecting people, processes, and technology to reduce delivery risk and make progress easier to manage.</p></section>
        <section className="about-intro reveal"><div className="photo-placeholder"><span>Professional photo coming soon</span><small>Drop your headshot here</small></div><div><p className="eyebrow">How I show up</p><h2>Curious about the problem before choosing the solution.</h2><p>I&apos;m studying Information Systems at Brigham Young University and building experience across project coordination, product implementation, user research, quality assurance, and technical systems.</p><p>That mix is why I&apos;m pursuing technical project and product management, technology risk, and implementation consulting: I like understanding what people need, making technical tradeoffs clear, and helping teams deliver with fewer surprises.</p></div></section>
        <section className="about-cards"><article className="reveal"><span>01</span><h2>Structure the work</h2><p>I use scope, goals, Agile practices, and clear communication to help teams turn an open-ended request into an actionable plan.</p></article><article className="reveal"><span>02</span><h2>Surface the risks</h2><p>I ask how users, processes, and technical constraints could affect delivery before a solution is treated as finished.</p></article><article className="reveal"><span>03</span><h2>Deliver with confidence</h2><p>I care about quality assurance, stakeholder alignment, and practical implementations that teams can actually use.</p></article></section>
    </div></main>;
};
export default About;
