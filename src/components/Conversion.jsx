import SectionHeading from './ui/SectionHeading'

const funnel = [
    { stage: 'Attract', text: 'Targeted ads and SEO bring the right audience to your project page.', width: 'lg:w-full', bg: 'bg-blue-600' },
    { stage: 'Engage', text: 'Virtual tours, brochures and WhatsApp chat keep prospects interested.', width: 'lg:w-11/12', bg: 'bg-blue-700' },
    { stage: 'Convert', text: 'Instant follow-ups and site-visit scheduling turn interest into appointments.', width: 'lg:w-10/12', bg: 'bg-blue-800' },
    { stage: 'Close', text: 'Nurture sequences and retargeting help your sales team close the deal.', width: 'lg:w-9/12', bg: 'bg-blue-900' },
]

function Conversion() {
    return (
        <section aria-labelledby="conversion-title" className="py-16 sm:py-20 lg:py-24">
            <div className="mx-auto max-w-7xl px-4">
                <SectionHeading
                    id="conversion-title"
                    eyebrow="Conversion funnel"
                    title="From first click to signed agreement"
                    description="Traffic alone does not sell homes. Our funnel is built to move every lead closer to a booking."
                />

                <ol className="mx-auto mt-12 flex max-w-4xl flex-col items-center gap-4">
                    {funnel.map((step, index) => (
                        <li
                            key={step.stage}
                            className={`w-full rounded-2xl p-5 text-white shadow-sm sm:flex sm:items-center sm:gap-6 sm:p-6 ${step.width} ${step.bg}`}
                        >
                            <h3 className="text-lg font-bold sm:w-32 sm:shrink-0 sm:text-xl">
                                <span className="mr-2 text-blue-200">0{index + 1}</span>
                                {step.stage}
                            </h3>
                            <p className="mt-2 text-sm text-blue-50 sm:mt-0 sm:text-base">{step.text}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    )
}

export default Conversion
