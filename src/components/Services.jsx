import Button from './ui/Button'
import FeatureCard from './ui/FeatureCard'

const iconProps = {
    width: 20,
    height: 20,
    viewBox: '0 0 24 24',
    fill: 'currentColor',
}

const services = [
    {
        title: 'Automotive SEO',
        text: 'Drive Your Success with Automotive SEO: Ignite Online Visibility and Outrace the Competition. Accelerate Your Business Growth Today',
        icon: (
            <svg {...iconProps}>
                <rect x="4" y="12" width="4" height="8" rx="1" />
                <rect x="10" y="6" width="4" height="14" rx="1" />
                <rect x="16" y="9" width="4" height="11" rx="1" />
            </svg>
        ),
    },
    {
        title: 'PPC Precision',
        text: 'Maximize visibility and drive quality traffic with meticulously targeted Pay-Per-Click campaigns.',
        icon: (
            <svg {...iconProps}>
                <path d="M6 3l13 7-6 1.5L10.5 18z" />
            </svg>
        ),
    },
    {
        title: 'Social Acceleration',
        text: "Engage and influence your audience across social media platforms, amplifying your brand's presence and connection.",
        icon: (
            <svg {...iconProps}>
                <circle cx="15" cy="7" r="3.5" />
                <circle cx="7" cy="15" r="3.5" />
                <circle cx="16.5" cy="17" r="2.5" />
            </svg>
        ),
    },
    {
        title: 'Content Excellence',
        text: 'Craft compelling, automotive-specific content that resonates with enthusiasts and drives engagement.',
        icon: (
            <svg {...iconProps}>
                <path d="M5 4a2 2 0 0 1 2-2h12v16H7a2 2 0 0 0-2 2z" />
                <path d="M7 20h12v2H7a2 2 0 0 1 0-4" opacity="0.5" />
            </svg>
        ),
    },
    {
        title: 'Web Design',
        text: 'Transform visitors into customers with high-performance websites designed for seamless user experiences and increased conversions.',
        icon: (
            <svg {...iconProps}>
                <path d="M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm2 3v9h14V9z" />
                <rect x="7" y="12" width="10" height="2" rx="1" />
            </svg>
        ),
    },
    {
        title: 'Data-Driven Insights',
        text: 'Leverage data to refine your strategies, making informed decisions that drive revenue growth.',
        icon: (
            <svg {...iconProps}>
                <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm4.3 6.7-4 5a1 1 0 0 1-1.5.1L9 12l-2.3 2.7-1.4-1.4 3-3.6a1 1 0 0 1 1.5-.1l1.8 1.8 3.2-4z" />
            </svg>
        ),
    },
    {
        title: 'End-to-End Solutions',
        text: 'From initial awareness to post-purchase loyalty, we offer full-funnel solutions that guide customers through every step of their journey.',
        icon: (
            <svg {...iconProps}>
                <path d="M12 2a7 7 0 0 0-4 12.7V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.3A7 7 0 0 0 12 2zM9 20h6v1a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1z" />
            </svg>
        ),
    },
    {
        title: 'Video marketing',
        text: 'Unleash the Power of Video Marketing: Captivate, Engage, and Elevate Your Brand with Compelling Visual Stories.',
        icon: (
            <svg {...iconProps}>
                <path d="M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm1 2v2h2V5zm0 4v2h2V9zm0 4v2h2v-2zm0 4v2h2v-2zM17 5v2h2V5zm0 4v2h2V9zm0 4v2h2v-2zm0 4v2h2v-2z" />
            </svg>
        ),
    },
]

function Services() {
    return (
        <section id="services" aria-labelledby="services-title" className="bg-[#f6f6f6]">
            <div className="mx-auto max-w-[1440px] px-4 py-16 text-center sm:px-8 lg:px-20 lg:pt-[93px] lg:pb-[94px]">
                <h2 id="services-title" className="font-heading text-2xl font-bold text-ink sm:text-[28px] lg:text-[32px] lg:leading-10">
                    Our Service Offerings
                </h2>
                <p className="mt-3 text-base text-gray-700 sm:text-xl lg:mt-[23px] lg:text-2xl">
                    Strategies that Drive Property Market Excellence
                </p>

                <ul className="mt-10 grid gap-6 text-left sm:grid-cols-2 lg:mt-[77px] lg:grid-cols-4 lg:gap-8">
                    {services.map((service) => (
                        <li key={service.title}>
                            <FeatureCard icon={service.icon} title={service.title}>
                                {service.text}
                            </FeatureCard>
                        </li>
                    ))}
                </ul>

                <Button href="#contact" className="mt-10 w-full sm:w-[232px] lg:mt-[68px] lg:h-14">
                    Get started
                </Button>
            </div>
        </section>
    )
}

export default Services
