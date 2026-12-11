import Button from './ui/Button'
import drivingImage from '../assets/images/driving.svg'

function Driving() {
    return (
        <section aria-labelledby="driving-title" className="bg-white">
            <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 lg:px-20 lg:pt-[152px] lg:pb-10">
                <div className="text-center">
                    <h2 id="driving-title" className="font-heading text-2xl font-bold text-ink sm:text-[28px] lg:text-[32px] lg:leading-10">
                        Driving Property Inquiries to Conversions
                    </h2>
                    <p className="mt-3 text-base text-gray-700 sm:text-xl lg:mt-[26px] lg:text-2xl">
                        Streamlined Strategies for Real Estate Success
                    </p>
                </div>

                <div className="mt-10 grid items-center gap-10 lg:mt-[68px] lg:grid-cols-[493px_1fr] lg:gap-[100px]">
                    <img
                        src={drivingImage}
                        alt="A house seen through a large magnifying glass"
                        width="444"
                        height="400"
                        loading="lazy"
                        decoding="async"
                        className="mx-auto w-full max-w-[444px] lg:mr-0"
                    />

                    <div className="max-w-[682px]">
                        <h3 className="font-heading text-xl font-bold leading-snug text-ink sm:text-2xl lg:text-[32px] lg:leading-[48px]">
                            Optimized Path to Property Purchase
                        </h3>
                        <p className="mt-3 text-base leading-relaxed text-gray-700 sm:text-lg lg:text-2xl lg:leading-9">
                            In the dynamic realm of real estate, the journey from a property inquiry to a successful
                            conversion demands a well-crafted approach. At Osumare, we specialize in guiding potential
                            buyers through this journey seamlessly, maximizing inquiries-turned-conversions with expert
                            strategies.
                        </p>
                        <Button href="#contact" className="mt-8 w-full sm:w-[232px] lg:h-14">
                            Get started
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Driving
