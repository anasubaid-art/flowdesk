const steps = [
    {
        title: 'Createa workspace',
        description: 'Sign up, name your workspace and invite your team by email',
    },
    {
        title: 'Add projects and tasks',
        description: 'Move tasks across the board and watch progress on the dashboard.',
    },
    {
        title: 'Track progress',
        description: 'Move tasks across the board and watch progress on the dashboard',
    },
];

export default function HowItWorks() {
    return (
        <section id="how-it-works" className="steps">
            <div className="steps--inner">
                <h2 className="steps--title">How it works</h2>
                <ol className="steps--list">
                    {steps.map((step, index) => (
                        <li className="steps--item" key={step.title}>
                            <span className="steps--number">
                                {index + 1}
                            </span>
                            <h3 className="steps--heading">
                                {step.title}
                            </h3>
                            <p className="steps--text">
                                {step.description}
                            </p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}