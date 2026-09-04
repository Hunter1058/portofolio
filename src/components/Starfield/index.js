import './index.scss';
import { useEffect, useState } from 'react';

const random = (seed) => {
    const value = Math.sin(seed * 12.9898) * 43758.5453;
    return value - Math.floor(value);
};

const stars = Array.from({ length: 82 }, (_, index) => ({
    x: Math.round(random(index + 1) * 96 * 10) / 10,
    y: Math.round(random(index + 101) * 94 * 10) / 10,
    size: 1 + Math.round(random(index + 201) * 2 * 10) / 10,
    delay: Math.round(random(index + 301) * 9 * 10) / 10,
}));

const distance = (first, second) => Math.hypot(
    (first.x - second.x) * window.innerWidth / 100,
    (first.y - second.y) * window.innerHeight / 100,
);
const isTooClose = (position, activeStars) => activeStars.some((star) => distance(star, position) < 30);

const Starfield = () => {
    const [shootingStars, setShootingStars] = useState([]);

    useEffect(() => {
        let mounted = true;
        const active = [];
        const removalTimers = new Set();
        const launch = () => {
            if (!mounted || active.length >= 5) return;
            let position;
            let attempts = 0;
            do {
                position = { x: 5 + Math.random() * 85, y: 8 + Math.random() * 72 };
                attempts += 1;
            } while (isTooClose(position, active) && attempts < 30);
            const id = `${Date.now()}-${Math.random()}`;
            const angle = -70 + Math.random() * 140;
            const distance = 25 + Math.random() * 75;
            const curve = -140 + Math.random() * 280;
            const duration = .9 + Math.random() * 1.6;
            const trail = 42 + Math.random() * 48;
            active.push({ id, ...position, angle, distance, curve, duration, trail });
            setShootingStars([...active]);
            const removalTimer = window.setTimeout(() => {
                const index = active.findIndex((star) => star.id === id);
                if (index !== -1) active.splice(index, 1);
                removalTimers.delete(removalTimer);
                if (mounted) setShootingStars([...active]);
            }, duration * 1000);
            removalTimers.add(removalTimer);
        };
        const interval = window.setInterval(launch, 2000);
        return () => {
            mounted = false;
            window.clearInterval(interval);
            removalTimers.forEach((timer) => window.clearTimeout(timer));
        };
    }, []);

    return <div className="shared-starfield" aria-hidden="true">
        {stars.map((star, index) => <i key={index} style={{ '--x': `${star.x}%`, '--y': `${star.y}%`, '--size': `${star.size}px`, '--delay': `${star.delay}s` }} />)}
        {shootingStars.map((star) => <b className="shooting-star" key={star.id} style={{ '--x': `${star.x}%`, '--y': `${star.y}%`, '--angle': `${star.angle}deg`, '--distance': `${star.distance}vw`, '--curve': `${star.curve}px`, '--duration': `${star.duration}s`, '--trail': `${star.trail}px` }} />)}
    </div>;
};

export default Starfield;
