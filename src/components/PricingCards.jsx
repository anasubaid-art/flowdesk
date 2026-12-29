import { Link } from "react-router";

const plans = [
    {
        name: 'Starter',
        description: 'For small teams trying FlowDesk.',
        price: 0,
        button: 'Start free',
        path: '/signup',
        popular: false,
        features: [
            'Up to 5 members',
            '3 projects',
            'Kanban board',
            '1 GB storage',
        ],
    },
    {
        name: 'Team',
        description: 'For growing teams that ship every week.',
        price: 10,
        button: 'Start 14-day trial',
        path: '/signup',
        popular: true,
        features: [
            'Up to 50 members',
            'Unlimited projects',
            'Roles and permissions',
            '50 GB storage',
        ],
    },
    {
        name:'Business',
        description: 'For companies with many teams.',
        price: 20,
        button: 'Contact sales',
        path: null,
        popular: false,
        features: [
            'Unlimited members',
            'Audit log',
            'Priority support',
            '500 GB storage',
        ],
    },
];

export default function PricingCards({yearly}) {
    return (
        <div className="pricing-cards">
            {plans.map((plan) => {
                const price = yearly
                ? plan.price * 0.8
                : plan.price;

                return (
                    <article
                    key={plan.name}
                    className={
                        plan.popular
                        ? 'pricing-card pricing-card--popular'
                        : 'pricing-card'
                    }>
                            <div className="pricing-card--header">
                                <h2 className="pricing-card--title">
                                    {plan.name}
                                </h2>
                                {plan.popular && (
                                    <span className="pricing-card--badge">
                                        Most popular
                                    </span>
                                )}
                            </div>
                            <p className="pricing-card--description">
                                {plan.description}
                            </p>
                            <div className="pricing-card--price">
                                <span className="pricing-card--amount">
                                    ${price}
                                </span>
                                <span className="pricing-card--period">
                                    {plan.price === 0
                                    ? 'forever'
                                    : yearly
                                    ? 'per user / month,billed yearly'
                                    : 'per user / month'}
                                </span>
                            </div>
                            {plan.path ? (
                                <Link to={plan.path} className={`button ${
                                    plan.popular
                                    ? 'button--primary'
                                    : 'button--secondary'
                                }`}>
                                    {plan.button}
                                </Link>
                            ) : (
                                <button className="pricing-card--unavailable">
                                    {plan.button}
                                </button>
                            )}
                            <ul className="pricing-card--features">
                                {plan.features.map((feature) => (
                                    <li key={feature} className="pricing-card--feature">
                                        <span className="pricing-card--check" aria-hidden="true">
                                            ✓
                                        </span>
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </article>
                );
            })}
        </div>
    );
}