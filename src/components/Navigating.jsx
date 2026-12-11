import navigatingImage from '../assets/images/navigating.svg'

const iconProps = {
    width: 20,
    height: 20,
    viewBox: '0 0 24 24',
    fill: 'currentColor',
}

const insights = [
    {
        title: 'Market Trends Analysis',
        text: 'Predictive insights to guide real estate strategies.',
        icon: (
            <svg {...iconProps}>
                <path d="M10 2l1.8 5.2L17 9l-5.2 1.8L10 16l-1.8-5.2L3 9l5.2-1.8zM18 13l.9 2.1L21 16l-2.1.9L18 19l-.9-2.1L15 16l2.1-.9z" />
            </svg>
        ),
    },
    {
        title: 'Targeted Buyer Persona',
        text: 'Understand and connect with your ideal property buyers.',
        icon: (
            <svg {...iconProps}>
                <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
            </svg>
        ),
    },
    {
        title: 'Competitor Insights',
        text: 'Stand out in the property market with informed strategies.',
        icon: (
            <svg {...iconProps}>
                <path d="M12 2l8 3v6c0 5-3.4 9.3-8 11-4.6-1.7-8-6-8-11V5zm-1.2 13.4l5.4-5.4-1.4-1.4-4 4-1.8-1.8-1.4 1.4z" />
            </svg>
        ),
    },
    {
        title: 'Visual Content Appeal',
        text: 'Captivate buyers with appealing visuals and immersive experiences.',
        icon: (
            <svg {...iconProps}>
                <path d="M6 2h9l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm2 11v5h8l-3-4-2 2.5z" />
                <circle cx="10" cy="10" r="1.6" />
            </svg>
        ),
    },
]

function Navigating() {
    return (
        <section aria-labelledby="navigating-title" className="bg-white">
            <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 lg:px-20 lg:pt-[161px] lg:pb-[60px]">
                <div className="text-center">
                    <h2 id="navigating-title" className="font-heading text-2xl font-bold text-ink sm:text-[28px] lg:text-[32px] lg:leading-10">
                        Navigating Real Estate's Digital Landscape
                    </h2>
                    <p className="mt-3 text-base text-gray-700 sm:text-xl lg:mt-[27px] lg:text-2xl">
                        Insights for Real Estate Marketing Advantage
                    </p>
                </div>

                <div className="relative mt-10 lg:mt-[71px]">
                    <ul className="relative z-10 space-y-4 lg:absolute lg:top-[39px] lg:left-0 lg:w-[585px] lg:space-y-[19px]">
                        {insights.map((item) => (
                            <li
                                key={item.title}
                                className="flex items-center gap-5 rounded-lg bg-white px-5 py-6 shadow-[0_4px_24px_rgba(0,0,0,0.06)] sm:px-8 lg:h-[150px] lg:gap-6 lg:py-0"
                            >
                                <span
                                    className="flex h-[43px] w-[43px] shrink-0 items-center justify-center rounded-full bg-[#f1f3f8] text-brand"
                                    aria-hidden="true"
                                >
                                    {item.icon}
                                </span>
                                <div>
                                    <h3 className="font-heading text-lg font-semibold text-ink lg:text-2xl">{item.title}</h3>
                                    <p className="mt-1 max-w-[440px] text-sm leading-6 text-gray-700 lg:mt-2 lg:text-base">{item.text}</p>
                                </div>
                            </li>
                        ))}
                    </ul>

                    <img
                        src={navigatingImage}
                        alt="A presenter pointing at a board that reads 'We Are Expert'"
                        width="793"
                        height="733"
                        loading="lazy"
                        decoding="async"
                        className="mt-8 w-full lg:mt-0 lg:ml-auto lg:w-[793px]"
                    />
                </div>
            </div>
        </section>
    )
}

export default Navigating
