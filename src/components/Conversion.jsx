import IconFeatureList from './ui/IconFeatureList'
import ctaIcon from '../assets/images/icons/cta.svg'
import landingPageIcon from '../assets/images/icons/landing-page.svg'
import socialProofIcon from '../assets/images/icons/social-proof.svg'
import mobileIcon from '../assets/images/icons/mobile.svg'

const items = [
    {
        title: 'Call-to-Action Optimization',
        text: 'Our carefully crafted CTAs guide potential buyers through the property journey, enhancing engagement and conversion rates.',
        icon: ctaIcon,
    },
    {
        title: 'Landing Page Efficiency',
        text: 'Tailored landing pages are designed for maximum property lead conversion. They provide seamless user experiences and clear pathways for inquiry submission.',
        icon: landingPageIcon,
    },
    {
        title: 'Social Proof Utilization',
        text: 'Leverage the power of testimonials and success stories from satisfied buyers to build trust and credibility, encouraging hesitant prospects to take action',
        icon: socialProofIcon,
    },
    {
        title: 'Mobile-Friendly Experience',
        text: 'With a responsive design approach, our strategies ensure a seamless browsing experience across all devices. This responsiveness enhances engagement and conversions by accommodating the preferences of on-the-go property seekers.',
        icon: mobileIcon,
    },
]

function Conversion() {
    return (
        <section aria-labelledby="conversion-title" className="bg-white">
            <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 lg:px-20 lg:pt-8 lg:pb-[154px]">
                <h2 id="conversion-title" className="text-center font-heading text-2xl font-bold text-ink sm:text-[28px] lg:text-[32px] lg:leading-10">
                    Driving Property Inquiries to Conversions
                </h2>

                <IconFeatureList items={items} className="lg:gap-y-24" />
            </div>
        </section>
    )
}

export default Conversion
