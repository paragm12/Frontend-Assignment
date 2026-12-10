import Button from './ui/Button'
import ImageTextSection from './ui/ImageTextSection'
import SectionHeading from './ui/SectionHeading'
import expertiseImage from '../assets/images/expertise.svg'

const points = [
    'Dedicated team that understands property buyers and the sales cycle',
    'Data-driven campaigns with transparent weekly reporting',
    'Creative that showcases locations, amenities and floor plans',
    'Proven results for residential, commercial and plotted projects',
]

function Expertise() {
    return (
        <ImageTextSection
            id="about"
            labelledBy="expertise-title"
            image={expertiseImage}
            imageAlt="A property website and a mobile listing page"
            className="bg-gray-50"
        >
            <SectionHeading
                id="expertise-title"
                align="left"
                eyebrow="About us"
                title="Our expertise in real estate marketing"
                description="We combine marketing know-how with deep real estate experience to help you attract the right buyers at the right time."
            />

            <ul className="mt-8 space-y-4">
                {points.map((point) => (
                    <li key={point} className="flex gap-3 text-gray-700">
                        <svg className="mt-0.5 h-6 w-6 shrink-0 text-blue-600" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                            <circle cx="12" cy="12" r="10" fill="currentColor" opacity="0.15" />
                            <path d="M8 12.5l2.5 2.5L16 9.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <span>{point}</span>
                    </li>
                ))}
            </ul>

            <Button href="#contact" className="mt-8">Work with us</Button>
        </ImageTextSection>
    )
}

export default Expertise
