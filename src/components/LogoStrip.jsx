const logos = [
    'Logo 1',
    'Logo 2',
    'Logo 3',
    'Logo 4',
    'Logo 5',
];

export default function LogoStrip() {
    return (
        <section className="logo-strip">
            <div className="logo-strip--inner">
                <p className="logo-strip--title">Teams that plan with FlowDesk</p>
                <ul className="logo-strip--list grid grid-cols-2 md:grid-cols-5 gap-16">
                    {logos.map((logo) => (
                        <li key={logo} className="logo-strip--item">{logo}</li>
                    ))}
                </ul>
            </div>
        </section>
    );
}