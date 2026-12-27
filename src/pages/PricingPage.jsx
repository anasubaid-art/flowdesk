import { useState } from "react";
import PricingCards from "../components/PricingCards";
import ComparePlans from "../components/ComparePlans";

export default function PricingPage() {
    const [yearly, setYearly] = useState(false);

    return (
        <section className="pricing">
            <div className="pricing--inner">
                <div className="pricing--header">
                    <h1 className="pricing--title">
                        Simple plans for every team
                    </h1>
                    <p className="pricing--subtitle">
                        Start free. Upgrade when your team grows.
                    </p>
                    <div className="pricing--toggle">
                        <button type="button" className="pricing--option" aria-pressed={!yearly} onClick={() => setYearly(false)}>
                            Monthly
                        </button>
                        <button type="button" className="pricing--option" aria-pressed={yearly} onClick={() => setYearly(true)}>
                            Yearly · save 20%
                        </button>
                    </div>
                </div>
                <PricingCards yearly={yearly}/>
                <ComparePlans/>
            </div>
        </section>
    );
}