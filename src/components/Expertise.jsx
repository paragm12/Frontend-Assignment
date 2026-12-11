import IconFeatureList from './ui/IconFeatureList'
import effectiveCtaIcon from '../assets/images/icons/effective-cta.svg'
import landingResultsIcon from '../assets/images/icons/landing-results.svg'
import trustIcon from '../assets/images/icons/trust.svg'
import medalIcon from '../assets/images/icons/medal.svg'

const items = [
    {
        title: 'Effective CTAs',
        text: 'See how our strategic CTAs drove a significant increase in property inquiries and accelerated sales for a real estate agency.',
        icon: effectiveCtaIcon,
    },
    {
        title: 'Conversion-Optimized Landing Pages',
        text: 'Explore a case study where our landing page optimization increased property lead conversion rates by 30%',
        icon: landingResultsIcon,
    },
    {
        title: 'Trust Building with Social Proof',
        text: 'Discover how leveraging client testimonials boosted buyer confidence, leading to higher conversion rates for a property development project',
        icon: trustIcon,
    },
    {
        title: 'Mobile-First Success:',
        text: 'Learn how our mobile-responsive design approach resulted in a 25% increase in inquiries from mobile users for a real estate agency.',
        icon: medalIcon,
    },
]

function Expertise() {
    return (
        <section id="about" aria-labelledby="expertise-title" className="bg-white">
            <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 lg:px-20 lg:pt-2 lg:pb-5">
                <h2 id="expertise-title" className="text-center font-heading text-2xl font-bold text-ink sm:text-[28px] lg:text-[32px] lg:leading-10">
                    Our Expertise in Action
                </h2>

                <IconFeatureList items={items} className="lg:gap-y-[138px]" />
            </div>
        </section>
    )
}

export default Expertise
