const variants = {
    primary: 'bg-brand text-white hover:bg-brand-dark',
    outline: 'border-2 border-blue-600 text-blue-600 hover:bg-blue-50',
    light: 'bg-white text-blue-700 hover:bg-blue-50',
    ghost: 'border-2 border-white text-white hover:bg-white/10',
}

function Button({ href, variant = 'primary', className = '', children, ...props }) {
    const classes = `inline-flex items-center justify-center rounded-full px-6 py-3 font-button text-sm font-semibold transition-colors sm:text-base ${variants[variant]} ${className}`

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
