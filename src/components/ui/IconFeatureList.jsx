function IconFeatureList({ items, className = '' }) {
    return (
        <ul className={`mt-10 grid items-center gap-x-10 gap-y-12 md:grid-cols-2 lg:mt-[104px] lg:gap-x-0 ${className}`}>
            {items.map((item) => (
                <li key={item.title} className="text-center">
                    <img
                        src={item.icon}
                        alt=""
                        width="187"
                        height="187"
                        loading="lazy"
                        decoding="async"
                        className="mx-auto h-32 w-32 lg:h-[187px] lg:w-[187px]"
                    />
                    <h3 className="mt-6 font-heading text-xl font-bold text-ink lg:mt-[39px] lg:text-2xl">
                        {item.title}
                    </h3>
                    <p className="mx-auto mt-3 max-w-[640px] text-base leading-relaxed text-gray-700 lg:mt-[22px] lg:text-2xl lg:leading-9">
                        {item.text}
                    </p>
                </li>
            ))}
        </ul>
    )
}

export default IconFeatureList
