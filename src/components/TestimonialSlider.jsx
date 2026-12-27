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
    const [isPaused] = useState(() =>
    window.matchMedia('(prefers-reduce-motion: reduce)').matches
);
const [isHovered, setIsHovered] = useState(false);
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
    if (isPaused || isHovered) return;
    const interval = setInterval(() => {
        setCurrentIndex((prev) =>
        (prev + 1) % testimonials.length
    );
   }, 5000);

   return () => clearInterval(interval);
}, [isPaused, isHovered]);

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
                <div className="testimonail--info">
                    <h3 className="testimonail--name">
                        {current.name}
                    </h3>
                    <p className="testimonial--role">
                        {current.role}, {current.company}
                    </p>
                </div>
            </div>
            <div className="testimonial--controls">
                <button type="button" className="testimonial--arrow" onClick={prevSlide} aria-label="Previous testimonail">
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
                <button type="button" className="testimonial--arrow" onClick={nextSlide} aria-label="Next testimonail">
                    ›
                </button>
            </div>
        </div>
    </section>
);
}