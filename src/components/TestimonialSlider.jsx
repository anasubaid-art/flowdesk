import { useState, useEffect } from "react";

const testimonials = [
    {
        id: 1,
        quote: 'FlowDesk helped our team organize projects and deliver work in time.',
        name: 'Alex Brown',
        role: 'Projects Manager',
        company: 'Tech Solutions',
        initials: 'AB',
    },
    {
        id: 2,
        quote: 'Our team can easily track tasks and collaborate in one workspace.',
        name: 'Sarah Wilson',
        role: 'Team Lead',
        company: 'Creative Studio',
        initials: 'SW',
    },
    {
        id: 3,
        quote: 'Managing deadlines and tracking projects progress has become much easier.',
        name: 'James Carter',
        role: 'Product Manager',
        company: 'Digital Labs',
        initials: 'JC',
    },
];

export default function TestimonialSlider() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [isHovered, setIsHovered] = useState(false);
    const [reducedMotion, setReducedMotion] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
);
useEffect(() => {
    const media  = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    );
    const handleChange = (event) => {
        setReducedMotion(event.matches);
    };
    media.addEventListener('change', handleChange);
    return () => {
        media.removeEventListener('change', handleChange);
    };
}, []);
const current = testimonials[currentIndex];
function nextSlide() {
    setCurrentIndex((prev) =>
    (prev + 1) % testimonials.length
);
}

function prevSlide() {
    setCurrentIndex((prev) =>
    (prev - 1 + testimonials.length) % testimonials.length
);
}

function handleKeyDown(event) {
    if (event.key === 'ArrowRight') {
        event.preventDefault();
        nextSlide();
    }

    if (event.key === 'ArrowLeft') {
        event.preventDefault();
        prevSlide();
    }
}

useEffect(() => {
    if (isPaused || isHovered || reducedMotion) return;
    const interval = setInterval(() => {
        setCurrentIndex((prev) =>
        (prev + 1) % testimonials.length
    );
   }, 5000);

   return () => clearInterval(interval);
}, [isPaused, isHovered, reducedMotion]);

return (
    <section className="testimonial" aria-label="Customer testimonials" aria-roledescription="carousel" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)} onKeyDown={handleKeyDown}>
        <div className="testimonial--inner">
            <blockquote className="testimonial--quote">
                “{current.quote}”
            </blockquote>
            <div className="testimonial--author">
                <div className="testimonial--avatar">
                    {current.initials}
                </div>
                <div className="testimonial--info">
                    <h3 className="testimonial--name">
                        {current.name}
                    </h3>
                    <p className="testimonial--role">
                        {current.role}, {current.company}
                    </p>
                </div>
            </div>
            <div className="testimonial--controls">
                {!reducedMotion && (
                    <button type="button" className="testimonial--pause" onClick={() => setIsPaused((prev) => !prev)} aria-label={
                        isPaused
                        ? 'Play testimonials'
                        : 'Pause testimonials'}>
                            {isPaused ? 'Play' : 'Pause'}
                        </button>
                )}
                <button type="button" className="testimonial--arrow" onClick={prevSlide} aria-label="Previous testimonial">
                    ‹
                </button>
                <div className="testimonial--dots">
                    {testimonials.map((item, index) => (
                        <button key={item.id} type="button" className={
                            currentIndex === index
                            ? 'testimonial--dot testimonial--dot--active'
                            : 'testimonial--dot'
                        }
                        onClick={() => setCurrentIndex(index)}
                        aria-label={`Go to slide ${index + 1}`}
                        aria-current={currentIndex === index}
                        />
                    ))}
                </div>
                <button type="button" className="testimonial--arrow" onClick={nextSlide} aria-label="Next testimonial">
                    ›
                </button>
            </div>
        </div>
    </section>
);
}