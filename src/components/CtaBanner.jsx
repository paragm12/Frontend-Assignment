import Button from './ui/Button'

function CtaBanner() {
    return (
        <section aria-labelledby="cta-title" className="relative overflow-hidden bg-white">
            {/* soft blue and pink glows behind the text */}
            <div
                className="pointer-events-none absolute top-1/2 -left-64 h-[560px] w-[640px] -translate-y-1/4 rounded-full bg-[radial-gradient(closest-side,#d3e5ff,rgba(255,255,255,0))] lg:-left-40"
                aria-hidden="true"
            />
            <div
                className="pointer-events-none absolute top-1/4 -right-64 h-[560px] w-[640px] rounded-full bg-[radial-gradient(closest-side,#ffe1dc,rgba(255,255,255,0))] lg:-right-40"
                aria-hidden="true"
            />

            <div className="relative mx-auto max-w-[1440px] px-4 py-16 text-center sm:px-8 lg:px-20 lg:pt-[179px] lg:pb-32">
                <h2 id="cta-title" className="font-heading text-2xl font-bold text-ink sm:text-[28px] lg:text-[32px] lg:leading-10">
                    Your Peace of Mind
                </h2>
                <p className="mx-auto mt-4 max-w-[780px] text-base leading-relaxed text-gray-700 sm:text-xl lg:mt-[22px] lg:text-2xl lg:leading-9">
                    Through our conversion-focused strategies, we ensure that property seekers are not just visitors,
                    but engaged prospects ready to make their next move in the real estate market
                </p>
                <Button href="#contact" className="mt-8 w-full sm:w-[232px] lg:mt-[43px] lg:h-14">
                    Get started
                </Button>
            </div>
        </section>
    )
}

export default CtaBanner
