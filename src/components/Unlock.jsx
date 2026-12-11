import Button from './ui/Button'
import unlockImage from '../assets/images/unlock.svg'

function Unlock() {
    return (
        <section aria-labelledby="unlock-title" className="bg-white">
            <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 lg:px-20 lg:pt-[100px] lg:pb-[238px]">
                <h2 id="unlock-title" className="text-center font-heading text-2xl font-bold text-ink sm:text-[28px] lg:text-[32px]">
                    Real Estate-Focused Digital Mastery
                </h2>

                <div className="mt-10 grid items-center gap-10 lg:mt-[68px] lg:grid-cols-[507px_1fr]">
                    <img
                        src={unlockImage}
                        alt="A person pushing a large rising arrow upwards"
                        width="507"
                        height="347"
                        loading="lazy"
                        decoding="async"
                        className="mx-auto w-full max-w-[507px]"
                    />

                    <div className="max-w-[688px]">
                        <h3 className="font-heading text-xl font-bold leading-snug text-ink sm:text-2xl lg:text-[32px] lg:leading-[48px]">
                            Unlock the Potential of Digital Real Estate Excellence
                        </h3>
                        <p className="mt-3 text-base leading-relaxed text-gray-700 sm:text-lg lg:text-2xl lg:leading-[35px]">
                            At Osumare, we understand that the real estate landscape demands a digital presence that aligns
                            with the intricacies of property marketing. Our range of specialized services is meticulously
                            designed to catapult your brand's success in the ever-evolving digital property market.
                        </p>
                        <Button href="#contact" className="mt-8 w-full sm:w-[232px] lg:mt-10 lg:h-14">
                            Get started
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Unlock
