export default function ProjectsSkeleton() {
    return (
        <div
            className="projects-skeleton"
            role="status"
            aria-label="Loading projects"
        >
            <div className="projects-skeleton--heading" />

            <div className="projects--grid">
                {Array.from({ length: 9 }, (_, index) => (
                    <div
                        className="projects-skeleton--card"
                        key={index}
                        aria-hidden="true"
                    >
                        <div className="projects-skeleton--title" />

                        <div className="projects-skeleton--line" />

                        <div className="projects-skeleton--line" />

                        <div className="projects-skeleton--short" />
                    </div>
                ))}
            </div>
        </div>
    );
}