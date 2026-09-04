import './index.scss';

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

const Starfield = () => <div className="shared-starfield" aria-hidden="true">
    {stars.map((star, index) => <i key={index} style={{ '--x': `${star.x}%`, '--y': `${star.y}%`, '--size': `${star.size}px`, '--delay': `${star.delay}s` }} />)}
</div>;

export default Starfield;
