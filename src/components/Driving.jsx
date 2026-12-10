import SectionHeading from './ui/SectionHeading'

const results = [
    { value: '3x', label: 'More site-visit bookings', text: 'Average uplift for clients within the first six months.' },
    { value: '45%', label: 'Lower cost per lead', text: 'Smarter targeting removes wasted ad spend.' },
    { value: '2M+', label: 'Monthly ad impressions', text: 'Reaching buyers across search, social and video.' },
    { value: '92%', label: 'Client retention', text: 'Partners stay with us because the numbers keep improving.' },
]

function Driving() {
    return (
        <section aria-labelledby="driving-title" className="bg-blue-700 py-16 sm:py-20 lg:py-24">
            <div className="mx-auto max-w-7xl px-4">
                <SectionHeading
                    id="driving-title"
                    light
                    eyebrow="Results that matter"
                    title="Driving real growth for real estate brands"
                    description="We measure success the way you do: in enquiries, site visits and closed deals."
                />

                <dl className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {results.map((result) => (
                        <div key={result.label} className="flex flex-col-reverse rounded-2xl bg-white/10 p-6 text-center ring-1 ring-white/20">
                            <dt className="mt-2">
                                <span className="block text-base font-semibold text-white">{result.label}</span>
                                <span className="mt-2 block text-sm text-blue-100">{result.text}</span>
                            </dt>
                            <dd className="text-4xl font-bold text-white lg:text-5xl">{result.value}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    )
}

export default Driving
