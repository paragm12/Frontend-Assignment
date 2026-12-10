import Button from './ui/Button'
import ImageTextSection from './ui/ImageTextSection'
import SectionHeading from './ui/SectionHeading'
import unlockImage from '../assets/images/unlock.svg'

const benefits = [
    { title: 'Wider reach', text: 'Get in front of NRI and out-of-city buyers, not just walk-ins.' },
    { title: 'Better leads', text: 'Pre-qualified enquiries with budget and timeline captured upfront.' },
    { title: 'Stronger brand', text: 'A consistent, premium presence across every platform.' },
    { title: 'Clear ROI', text: 'Live dashboards tie every campaign to bookings.' },
]

function Unlock() {
    return (
        <ImageTextSection
            labelledBy="unlock-title"
            image={unlockImage}
            imageAlt="A key next to an open door with light shining through"
            className="bg-gray-50"
        >
            <SectionHeading
                id="unlock-title"
                align="left"
                eyebrow="Why go digital"
                title="Unlock the full potential of your properties"
                description="Most buyers start their home search online. Be the first project they discover and the one they remember."
            />

            <ul className="mt-8 grid gap-6 sm:grid-cols-2">
                {benefits.map((benefit) => (
                    <li key={benefit.title} className="border-l-4 border-blue-600 pl-4">
                        <h3 className="font-semibold text-gray-900">{benefit.title}</h3>
                        <p className="mt-1 text-sm text-gray-600">{benefit.text}</p>
                    </li>
                ))}
            </ul>

            <Button href="#contact" className="mt-8">Start growing today</Button>
        </ImageTextSection>
    )
}

export default Unlock
