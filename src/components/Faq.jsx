import { useState } from 'react'

const faqs = [
    {
        question: 'What services does Osumare offer?',
        answer: 'Our services cover SEO, PPC campaigns, social media marketing, content creation, web design, data-driven insights, end-to-end funnel solutions and video marketing, all tailored to the property market.',
    },
    {
        question: 'How does Osumare turn property inquiries into conversions?',
        answer: 'We optimize your calls-to-action, build landing pages designed for lead conversion, use testimonials and success stories as social proof, and make sure every experience works well on mobile.',
    },
    {
        question: 'How does Osumare measure campaign success?',
        answer: "We believe in measurable results. Our data-driven approach means that every campaign's performance is tracked, analyzed, and refined for optimal outcomes. We provide regular reports that detail key metrics, giving you clear insights into how our strategies are driving growth for your brand.",
    },
]

function Chevron({ open }) {
    return (
        <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
            aria-hidden="true"
        >
            <path d="M6 9l6 6 6-6" />
        </svg>
    )
}

function Faq() {
    const [openIndex, setOpenIndex] = useState(faqs.length - 1)

    return (
        <section id="faq" aria-labelledby="faq-title" className="bg-[#fafafa]">
            <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 lg:px-20 lg:pt-[84px] lg:pb-[73px]">
                <div className="text-center">
                    <h2 id="faq-title" className="font-heading text-2xl font-bold text-ink sm:text-[28px] lg:text-[32px] lg:leading-10">
                        Frequently Asked Questions
                    </h2>
                    <p className="mx-auto mt-3 max-w-[960px] text-base leading-relaxed text-gray-700 sm:text-xl lg:mt-[19px] lg:text-2xl lg:leading-9">
                        Pinpoint your audience with precision, ensuring your marketing efforts reach those most likely to
                        engage with your brand.
                    </p>
                </div>

                <div className="mx-auto mt-10 max-w-[799px] overflow-hidden rounded-md bg-white shadow-[0_4px_20px_rgba(0,0,0,0.1)] lg:mt-[66px]">
                    {faqs.map((faq, index) => {
                        const open = openIndex === index
                        return (
                            <div key={faq.question} className="border-b border-gray-100 last:border-b-0">
                                <h3>
                                    <button
                                        type="button"
                                        id={`faq-question-${index}`}
                                        aria-expanded={open}
                                        aria-controls={`faq-answer-${index}`}
                                        onClick={() => setOpenIndex(open ? -1 : index)}
                                        className={`flex min-h-[68px] w-full items-center justify-between gap-4 px-5 py-4 text-left font-heading text-base font-semibold transition-colors sm:px-[45px] lg:text-lg ${
                                            open ? 'bg-brand text-white shadow-[0_6px_12px_rgba(10,124,255,0.25)]' : 'text-ink hover:bg-gray-50'
                                        }`}
                                    >
                                        <span>
                                            {index + 1}. {faq.question}
                                        </span>
                                        <span className="sm:mr-[11px]">
                                            <Chevron open={open} />
                                        </span>
                                    </button>
                                </h3>
                                <div
                                    id={`faq-answer-${index}`}
                                    role="region"
                                    aria-labelledby={`faq-question-${index}`}
                                    hidden={!open}
                                    className="px-5 pt-6 pb-10 text-sm leading-6 text-gray-600 sm:px-[45px] lg:pt-[29px] lg:pb-[43px] lg:text-base"
                                >
                                    {faq.answer}
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

export default Faq
