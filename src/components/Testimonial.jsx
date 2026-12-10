import SectionHeading from './ui/SectionHeading'

const testimonials = [
    {
        quote: 'Our launch campaign sold out the first tower in under three months. The lead quality was far better than what we had from portals.',
        name: 'Rohan Mehta',
        role: 'Director, Skyline Developers',
        initials: 'RM',
    },
    {
        quote: 'They understand real estate. Cost per site visit dropped by almost half and the weekly reports make decisions easy.',
        name: 'Anita Kulkarni',
        role: 'Sales Head, GreenNest Homes',
        initials: 'AK',
    },
    {
        quote: 'The new website and social pages finally reflect the quality of our projects. Buyers now reach out to us first.',
        name: 'Sameer Patil',
        role: 'Founder, Patil Realty',
        initials: 'SP',
    },
]

function Stars() {
    return (
        <div className="flex gap-1 text-amber-400" role="img" aria-label="Rated 5 out of 5">
            {Array.from({ length: 5 }, (_, i) => (
                <svg key={i} className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9z" />
                </svg>
            ))}
        </div>
    )
}

function Testimonial() {
    return (
        <section id="testimonials" aria-labelledby="testimonials-title" className="bg-gray-50 py-16 sm:py-20 lg:py-24">
            <div className="mx-auto max-w-7xl px-4">
                <SectionHeading
                    id="testimonials-title"
                    eyebrow="Testimonials"
                    title="What our clients say"
                    description="Developers and brokers across the region trust Osumare with their marketing."
                />

                <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {testimonials.map((item) => (
                        <li key={item.name}>
                            <figure className="flex h-full flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
                                <Stars />
                                <blockquote className="mt-4 flex-1 leading-relaxed text-gray-700">
                                    <p>&ldquo;{item.quote}&rdquo;</p>
                                </blockquote>
                                <figcaption className="mt-6 flex items-center gap-3">
                                    <span
                                        className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white"
                                        aria-hidden="true"
                                    >
                                        {item.initials}
                                    </span>
                                    <span>
                                        <span className="block font-semibold text-gray-900">{item.name}</span>
                                        <span className="block text-sm text-gray-600">{item.role}</span>
                                    </span>
                                </figcaption>
                            </figure>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}

export default Testimonial
