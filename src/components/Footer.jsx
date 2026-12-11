const columns = [
    {
        title: 'Company',
        links: [
            { label: 'Home', href: '#home' },
            { label: 'About', href: '#about' },
            { label: 'Testimonials', href: '#testimonials' },
            { label: 'Contact', href: '#contact' },
        ],
    },
    {
        title: 'Services',
        links: [
            { label: 'SEO', href: '#services' },
            { label: 'PPC Ads', href: '#services' },
            { label: 'Social Media', href: '#services' },
            { label: 'Web Development', href: '#services' },
        ],
    },
]

const socials = [
    {
        label: 'Facebook',
        href: 'https://www.facebook.com/Osumare.Solutions',
        path: 'M14 8h3V4h-3a4 4 0 0 0-4 4v2H8v4h2v8h4v-8h3l1-4h-4V8z',
    },
    {
        label: 'Instagram',
        href: 'https://www.instagram.com/osumaremarketing/',
        path: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm5.5-1.5h.01',
    },
    {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/company/osumare/',
        path: 'M4 9h4v12H4zM6 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm6 6h4v2c.6-1.2 2-2.2 4-2.2 3 0 4 2 4 5.2V21h-4v-6c0-1.5-.5-2.5-2-2.5S16 13.5 16 15v6h-4z',
    },
]

const year = new Date().getFullYear()

function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300">
            <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4">
                <div className="sm:col-span-2">
                    <a href="#home" className="text-2xl font-bold text-white">Osumare</a>
                    <p className="mt-4 max-w-sm text-sm leading-relaxed text-gray-400">
                        Osumare Marketing Solutions helps real estate businesses attract buyers, generate quality leads and grow
                        sales through digital marketing.
                    </p>
                    <ul className="mt-6 flex gap-3">
                        {socials.map((social) => (
                            <li key={social.label}>
                                <a
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Osumare on ${social.label} (opens in a new tab)`}
                                    className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-800 text-gray-300 transition-colors hover:bg-blue-600 hover:text-white"
                                >
                                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
                                        <path d={social.path} />
                                    </svg>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {columns.map((column) => (
                    <nav key={column.title} aria-label={`Footer ${column.title}`}>
                        <h2 className="text-sm font-semibold uppercase tracking-wider text-white">{column.title}</h2>
                        <ul className="mt-4 space-y-3">
                            {column.links.map((link) => (
                                <li key={link.label}>
                                    <a href={link.href} className="text-sm text-gray-400 transition-colors hover:text-white">
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                ))}
            </div>

            <div className="border-t border-gray-800">
                <p className="mx-auto max-w-7xl px-4 py-6 text-center text-sm text-gray-400">
                    &copy; {year} Osumare Marketing Solutions. All rights reserved.
                </p>
            </div>
        </footer>
    )
}

export default Footer
