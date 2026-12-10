function SectionHeading({ id, eyebrow, title, description, align = 'center' }) {
    const alignment = align === 'center' ? 'mx-auto text-center' : 'text-left'

    return (
        <div className={`max-w-2xl ${alignment}`}>
            {eyebrow && (
                <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">{eyebrow}</p>
            )}
            <h2 id={id} className="mt-2 text-2xl font-bold leading-tight text-gray-900 sm:text-3xl lg:text-4xl">
                {title}
            </h2>
            {description && (
                <p className="mt-4 text-base leading-relaxed text-gray-600 sm:text-lg">{description}</p>
            )}
        </div>
    )
}

export default SectionHeading
