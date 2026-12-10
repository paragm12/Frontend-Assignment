import Button from './ui/Button'
import heroImage from '../assets/images/hero.svg'

const stats = [
    { value: '250+', label: 'Real estate clients' },
    { value: '10k+', label: 'Qualified leads' },
    { value: '8+', label: 'Years of experience' },
]

function Hero() {
    return (
        <section id="home" aria-labelledby="hero-title" className="bg-gradient-to-b from-blue-50 to-white">
            <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:py-20 lg:grid-cols-2 lg:py-24">
                <div className="text-center lg:text-left">
                    <p className="inline-block rounded-full bg-blue-100 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700 sm:text-sm">
                        Real estate digital marketing
                    </p>
                    <h1 id="hero-title" className="mt-5 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl lg:text-5xl">
                        Sell properties faster with <span className="text-blue-600">smarter marketing</span>
                    </h1>
                    <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-gray-600 sm:text-lg lg:mx-0">
                        Osumare helps builders, brokers and developers reach serious buyers online, from targeted ads and SEO to
                        social media and lead management.
                    </p>

                    <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
                        <Button href="#contact">Get a free consultation</Button>
                        <Button href="#services" variant="outline">Explore services</Button>
                    </div>

                    <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-blue-100 pt-8">
                        {stats.map((stat) => (
                            <div key={stat.label} className="flex flex-col-reverse">
                                <dt className="mt-1 text-xs text-gray-600 sm:text-sm">{stat.label}</dt>
                                <dd className="text-2xl font-bold text-blue-600 sm:text-3xl">{stat.value}</dd>
                            </div>
                        ))}
                    </dl>
                </div>

                <img
                    src={heroImage}
                    alt="Residential buildings next to a rising sales chart"
                    width="560"
                    height="460"
                    fetchPriority="high"
                    decoding="async"
                    className="mx-auto w-full max-w-lg lg:max-w-none"
                />
            </div>
        </section>
    )
}

export default Hero
