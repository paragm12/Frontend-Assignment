import Button from './ui/Button'
import heroImage from '../assets/images/hero.svg'
import heroBg from '../assets/images/hero-bg.svg'

function Hero() {
    return (
        <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden bg-white">
            <div
                className="absolute inset-x-0 top-0 h-[480px] bg-cover bg-bottom bg-no-repeat sm:h-[620px] lg:h-[830px]"
                style={{ backgroundImage: `radial-gradient(circle at 85% 15%, #e6f0ff 0%, rgba(255, 255, 255, 0) 45%), url("${heroBg}")` }}
                aria-hidden="true"
            />

            <div className="relative mx-auto max-w-[1440px] px-4 pt-16 pb-16 text-center sm:px-8 sm:pt-24 lg:px-20 lg:pt-[183px] lg:pb-[140px]">
                <h1
                    id="hero-title"
                    className="mx-auto max-w-[860px] font-heading text-[28px] font-medium leading-[1.4] text-ink sm:text-[40px] lg:text-5xl lg:leading-[72px]"
                >
                    Elevate <span className="font-bold text-brand">Real Estate Success</span> with{' '}
                    <br className="hidden lg:block" />
                    Osumare's Digital Expertise
                </h1>

                <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-gray-700 sm:text-xl lg:text-2xl">
                    Tailored Solutions for Thriving in the Digital Real Estate Landscape
                </p>

                <Button
                    href="#contact"
                    className="mt-8 w-full max-w-[405px] lg:h-[53px] lg:text-[22px] lg:font-bold"
                >
                    Get started
                </Button>

                <img
                    src={heroImage}
                    alt="A 'We Need Marketing' sign hanging in front of a house"
                    width="800"
                    height="525"
                    fetchPriority="high"
                    decoding="async"
                    className="mx-auto mt-12 w-full max-w-[800px] sm:mt-16 lg:mt-[94px]"
                />
            </div>
        </section>
    )
}

export default Hero
