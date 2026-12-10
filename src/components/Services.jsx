import FeatureCard from './ui/FeatureCard'
import SectionHeading from './ui/SectionHeading'

const iconProps = {
    width: 24,
    height: 24,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
}

const services = [
    {
        title: 'Search Engine Optimization',
        text: 'Rank your projects and listings on the first page when buyers search for homes in your city.',
        icon: (
            <svg {...iconProps}>
                <circle cx="11" cy="11" r="7" />
                <path d="M21 21l-4.3-4.3" />
            </svg>
        ),
    },
    {
        title: 'Pay-Per-Click Ads',
        text: 'Google and Meta campaigns tuned to location, budget and intent so every rupee brings real enquiries.',
        icon: (
            <svg {...iconProps}>
                <path d="M3 3l7 18 2.5-7.5L20 11z" />
            </svg>
        ),
    },
    {
        title: 'Social Media Marketing',
        text: 'Engaging posts, reels and virtual tours that build trust and keep your brand top of mind.',
        icon: (
            <svg {...iconProps}>
                <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
            </svg>
        ),
    },
    {
        title: 'Website Development',
        text: 'Fast, mobile-first property websites and landing pages designed to turn visitors into site visits.',
        icon: (
            <svg {...iconProps}>
                <rect x="3" y="4" width="18" height="14" rx="2" />
                <path d="M8 21h8M12 18v3" />
            </svg>
        ),
    },
    {
        title: 'Content & Branding',
        text: 'Brochures, videos and project stories that clearly communicate the value of every property.',
        icon: (
            <svg {...iconProps}>
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />
            </svg>
        ),
    },
    {
        title: 'Lead Management',
        text: 'CRM setup, automated follow-ups and reporting so your sales team never misses a hot lead.',
        icon: (
            <svg {...iconProps}>
                <path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" />
                <circle cx="10" cy="7" r="4" />
                <path d="M21 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
            </svg>
        ),
    },
]

function Services() {
    return (
        <section id="services" aria-labelledby="services-title" className="py-16 sm:py-20 lg:py-24">
            <div className="mx-auto max-w-7xl px-4">
                <SectionHeading
                    id="services-title"
                    eyebrow="Our services"
                    title="Everything your property needs to stand out online"
                    description="End-to-end digital marketing built specifically for the real estate industry."
                />

                <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {services.map((service) => (
                        <li key={service.title}>
                            <FeatureCard icon={service.icon} title={service.title}>
                                {service.text}
                            </FeatureCard>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}

export default Services
