function ImageTextSection({ id, labelledBy, image, imageAlt, reverse = false, className = '', children }) {
    return (
        <section id={id} aria-labelledby={labelledBy} className={`py-16 sm:py-20 lg:py-24 ${className}`}>
            <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 lg:grid-cols-2 lg:gap-16">
                <div className={reverse ? 'lg:order-2' : ''}>
                    <img
                        src={image}
                        alt={imageAlt}
                        width="560"
                        height="420"
                        loading="lazy"
                        decoding="async"
                        className="mx-auto w-full max-w-xl"
                    />
                </div>
                <div className={reverse ? 'lg:order-1' : ''}>{children}</div>
            </div>
        </section>
    )
}

export default ImageTextSection
