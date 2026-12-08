import './index.scss';
import { useEffect } from 'react';
import Starfield from '../Starfield';
import Navigation from '../Navigation';

const About = () => {
    useEffect(() => {
        if (!('IntersectionObserver' in window)) {
            document.querySelectorAll('.about-page .reveal').forEach((item) => item.classList.add('is-visible'));
            return undefined;
        }
        const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.target.classList.toggle('is-visible', entry.isIntersecting)), { threshold: .12 });
        document.querySelectorAll('.about-page .reveal').forEach((item) => observer.observe(item));
        return () => observer.disconnect();
    }, []);
    return <main className="about-page"><Starfield /><Navigation className="simple-topbar" /><div className="about-shell">
        <section className="about-hero reveal is-visible"><p className="eyebrow">About Hunter</p><h1>Technical context<br /><span>for better work.</span></h1><p>I&apos;m an Information Systems student who enjoys connecting people, processes, data, and technology to make progress easier to see.</p></section>
        <section className="about-intro reveal"><figure className="about-portrait"><img src="/HunterPotter.PNG" alt="Portrait of Hunter Potter" /></figure><div><p className="eyebrow">How I show up</p><h2>Curious about the problem before choosing the solution.</h2><p>I&apos;m studying Information Systems at Brigham Young University and building experience across AWS application deployment, PostgreSQL, Linux and Docker, web development, and technical support.</p><p>That mix is why I&apos;m exploring cloud infrastructure, DevOps, and technical consulting: I like understanding what people need, making technical tradeoffs clear, and helping useful work reach the finish line.</p><p>During two years of volunteer service in Fortaleza, Brazil, I led and trained peers, coordinated community outreach, and became fluent in Portuguese.</p></div></section>
        <section className="about-cards"><article className="reveal"><span>01</span><h2>Clarify the need</h2><p>I start by listening, asking questions, and understanding the people and process behind a technical request.</p></article><article className="reveal"><span>02</span><h2>Connect the pieces</h2><p>I can work across interfaces, data, infrastructure, and implementation to see how a system fits together.</p></article><article className="reveal"><span>03</span><h2>Make it useful</h2><p>I care about clear communication and practical solutions that help teams make better decisions.</p></article></section>
    </div></main>;
};
export default About;
