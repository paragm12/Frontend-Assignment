function SectionHeading({ id, eyebrow, title, description, align = 'center', light = false }) {
    const alignment = align === 'center' ? 'mx-auto text-center' : 'text-left'

    return (
        <div className={`max-w-2xl ${alignment}`}>
            {eyebrow && (
                <p className={`text-sm font-semibold uppercase tracking-wider ${light ? 'text-blue-200' : 'text-blue-600'}`}>
                    {eyebrow}
                </p>
            )}
            <h2 id={id} className={`mt-2 text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl ${light ? 'text-white' : 'text-gray-900'}`}>
                {title}
            </h2>
            {description && (
                <p className={`mt-4 text-base leading-relaxed sm:text-lg ${light ? 'text-blue-100' : 'text-gray-600'}`}>
                    {description}
                </p>
            )}
        </div>
    )
}

export default SectionHeading
