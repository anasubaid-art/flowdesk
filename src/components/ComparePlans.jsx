
const rows = [
    ['Members', 'Up to 5', 'Up to 50', 'Unlimited'],
    ['Projects', '3', 'Unlimited', 'Unlimited'],
    ['Kanban board', 'Yes', 'Yes', 'Yes'],
    ['File storage', '1 GB', '50 GB', '500 GB'],
    ['Roles and permissions', 'No', 'Yes', 'Yes'],
    ['Priority support', 'Np', 'No', 'Yes'],
    ['Audit log', 'No', 'No', 'Yes'],
];

export default function ComparePlans() {
    return (
        <section className="compare">
            <h2 className="compare--title">
                Compare plans
            </h2>
            <div className="compare--scroll" tabIndex={0} role="region" aria-label="Compare plans">
                <table className="compare--table" aria-label="Plan features">
                    <thead>
                        <tr>
                            <th scope="col">Feature</th>
                            <th scope="col">Starter</th>
                            <th scope="col">Team</th>
                            <th scope="col">Business</th>
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map(([feature, starter, team, business]) => (
                            <tr key={feature}>
                                <th scope="row">{feature}</th>
                                <td>{starter}</td>
                                <td>{team}</td>
                                <td>{business}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}