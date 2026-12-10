import { useState } from 'react'

const links = [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
]

function Navbar() {
    const [open, setOpen] = useState(false)

    return (
        <header className="sticky top-0 z-50 bg-white shadow-sm">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
                <a href="#home" className="text-2xl font-bold text-blue-600">Osumare</a>

                <nav aria-label="Main navigation">
                    <ul className="hidden gap-8 md:flex">
                        {links.map((link) => (
                            <li key={link.href}>
                                <a href={link.href} className="text-gray-700 hover:text-blue-600">{link.label}</a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <a href="#contact" className="hidden rounded-full bg-blue-600 px-5 py-2 text-white hover:bg-blue-700 md:inline-block">
                    Contact us
                </a>

                <button
                    type="button"
                    className="text-2xl md:hidden"
                    aria-label={open ? 'Close menu' : 'Open menu'}
                    aria-expanded={open}
                    onClick={() => setOpen(!open)}
                >
                    {open ? '✕' : '☰'}
                </button>
            </div>

            {open && (
                <ul className="flex flex-col gap-4 px-4 pb-4 md:hidden">
                    {links.map((link) => (
                        <li key={link.href}>
                            <a href={link.href} onClick={() => setOpen(false)} className="block text-gray-700">
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>
            )}
        </header>
    )
}

export default Navbar