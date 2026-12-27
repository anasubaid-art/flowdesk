import { useState } from "react";

const faqs = [
    {
        question: 'Is there a free plan?',
        answer: 'Yes. The Starter plan is free for up to 5 people and 3 projects.',
    },
    {
        question: 'Can I switch plans later?',
        answer: 'Yes. You can upgrade or downgrade your plan from your workspace billing settings.',
    },
    {
        question: 'Does FlowDesk have a dark theme?',
        answer: 'Yes. You can switch between light and dark themes in Settings.',
    },
    {
        question: 'How do I invite my team?',
        answer: 'Open your workspace and invite team members using their email addresses.',
    },
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState(0);

    function toggleFAQ(index) {
        setOpenIndex(openIndex === index ? null : index);
    }

    return (
        <section id="faq" className="faq">
            <div className="faq--inner">
            <h2 className="faq--title">Frequently asked questions</h2>
            <div className="faq--list">
                {faqs.map((faq, index) => ( 
                    <div className="faq--item" key={faq.question}>
                        <h3 className="faq--heading">
                            <button type="button" className="faq--question" onClick={() => toggleFAQ(index)} aria-expanded={openIndex === index} aria-controls={`faq-answer-${index}`}>
                                {faq.question}
                                <span className="faq--icon" aria-hidden="true"/>
                            </button>
                        </h3>
                        <div id={`faq-answer-${index}`}
                             hidden={openIndex !== index}>
                                <p className="faq--answer">
                                    {faq.answer}
                                </p>
                             </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}