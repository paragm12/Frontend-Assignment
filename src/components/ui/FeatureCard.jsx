function FeatureCard({ icon, title, children }) {
    return (
        <article className="h-full rounded-md bg-white px-[15px] pt-8 pb-6 text-center shadow-[0_2px_12px_rgba(0,0,0,0.04)] lg:min-h-[238px]">
            <div className="mx-auto flex h-[50px] w-[50px] items-center justify-center rounded-full bg-[#f1f6ff] text-brand" aria-hidden="true">
                {icon}
            </div>
            <h3 className="mt-[10px] font-heading text-lg font-bold text-ink">{title}</h3>
            <p className="mt-3 text-sm leading-5 text-gray-700">{children}</p>
        </article>
    )
}

export default FeatureCard
