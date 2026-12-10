const variants = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700',
    outline: 'border-2 border-blue-600 text-blue-600 hover:bg-blue-50',
}

function Button({ href, variant = 'primary', className = '', children, ...props }) {
    const classes = `inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-colors sm:text-base ${variants[variant]} ${className}`

    if (href) {
        return (
            <a href={href} className={classes} {...props}>
                {children}
            </a>
        )
    }

    return (
        <button type="button" className={classes} {...props}>
            {children}
        </button>
    )
}

export default Button
