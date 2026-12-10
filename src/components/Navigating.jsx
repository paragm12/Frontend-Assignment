import ImageTextSection from './ui/ImageTextSection'
import SectionHeading from './ui/SectionHeading'
import navigatingImage from '../assets/images/navigating.svg'

const steps = [
    { title: 'Research', text: 'We study your project, micro-market and competitors to find what makes buyers say yes.' },
    { title: 'Strategy', text: 'A channel plan and budget split built around your sales targets and launch timeline.' },
    { title: 'Execution', text: 'Campaigns, creatives and landing pages go live, and are tested and refined every week.' },
]

function Navigating() {
    return (
        <ImageTextSection
            labelledBy="navigating-title"
            image={navigatingImage}
            imageAlt="A map with a route leading to a property location pin"
            reverse
        >
            <SectionHeading
                id="navigating-title"
                align="left"
                eyebrow="How we work"
                title="Navigating the digital landscape, together"
                description="Online property marketing changes fast. We guide you through it with a clear, step-by-step approach."
            />

            <ol className="mt-8 space-y-6">
                {steps.map((step, index) => (
                    <li key={step.title} className="flex gap-4">
                        <span
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-600 font-semibold text-white"
                            aria-hidden="true"
                        >
                            {index + 1}
                        </span>
                        <div>
                            <h3 className="font-semibold text-gray-900">{step.title}</h3>
                            <p className="mt-1 text-gray-600">{step.text}</p>
                        </div>
                    </li>
                ))}
            </ol>
        </ImageTextSection>
    )
}

export default Navigating
