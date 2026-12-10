import Button from './ui/Button'

function CtaBanner() {
    return (
        <section aria-labelledby="cta-title" className="px-4 py-16 sm:py-20">
            <div className="mx-auto max-w-6xl rounded-3xl bg-gradient-to-r from-blue-700 to-blue-500 px-6 py-12 text-center shadow-lg sm:px-12 sm:py-16">
                <h2 id="cta-title" className="text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
                    Ready to fill your sales pipeline?
                </h2>
                <p className="mx-auto mt-4 max-w-2xl text-base text-blue-50 sm:text-lg">
                    Book a free 30-minute strategy call and get a custom marketing plan for your next project.
                </p>
                <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
                    <Button href="#contact" variant="light">Book a free call</Button>
                    <Button href="tel:+910000000000" variant="ghost">Call us now</Button>
                </div>
            </div>
        </section>
    )
}

export default CtaBanner
