import logo from '../assets/images/logo.svg'

const menu = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Work', href: 'https://osumare.com/our-client' },
    { label: 'Blog', href: 'https://osumare.com/blogs' },
    { label: 'Career', href: 'https://osumare.com/career' },
]

// Add the profile link to href to show an icon; entries without a link are hidden.
const socials = [
    {
        label: 'X',
        href: '',
        path: 'M17.8 3h3.1l-6.8 7.8L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z',
    },
    {
        label: 'Facebook',
        href: 'https://www.facebook.com/Osumare.Solutions',
        path: 'M14 8h3V4h-3a4 4 0 0 0-4 4v2H8v4h2v8h4v-8h3l1-4h-4V8z',
    },
    {
        label: 'YouTube',
        href: '',
        path: 'M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3z',
    },
    {
        label: 'Pinterest',
        href: '',
        path: 'M12 2a10 10 0 0 0-3.6 19.3c-.1-.8-.2-2 0-2.9l1.2-5s-.3-.6-.3-1.5c0-1.4.8-2.5 1.8-2.5.9 0 1.3.7 1.3 1.4 0 .9-.6 2.2-.9 3.4-.2 1 .5 1.9 1.6 1.9 1.9 0 3.3-2 3.3-4.8 0-2.5-1.8-4.3-4.4-4.3-3 0-4.7 2.2-4.7 4.6 0 .9.3 1.9.8 2.4.1.1.1.2.1.3l-.3 1.2c0 .2-.2.3-.4.2-1.4-.7-2.3-2.7-2.3-4.3 0-3.5 2.6-6.8 7.4-6.8 3.9 0 6.9 2.8 6.9 6.5 0 3.9-2.4 7-5.8 7-1.1 0-2.2-.6-2.6-1.3l-.7 2.7c-.3 1-1 2.2-1.4 3A10 10 0 1 0 12 2z',
    },
    {
        label: 'WhatsApp',
        href: 'https://wa.me/918459876226',
        path: 'M12 2a10 10 0 0 0-8.7 14.9L2 22l5.2-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.1.1.6-.1 1.1z',
    },
    {
        label: 'Instagram',
        href: 'https://www.instagram.com/osumaremarketing/',
        path: 'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zm5 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM17.3 5.5a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z',
    },
]

const year = new Date().getFullYear()

function Footer() {
    return (
        <footer className="bg-white px-4 pt-16 sm:px-8 lg:pt-[97px]">
            <div className="mx-auto grid max-w-[1278px] gap-10 rounded-3xl bg-[linear-gradient(110deg,#f7faff_0%,#dceafd_100%)] px-6 py-10 sm:px-10 md:grid-cols-2 lg:grid-cols-[2fr_1fr_auto] xl:grid-cols-[609px_311px_1fr] lg:gap-0 lg:pt-[55px] lg:pr-10 lg:pb-[104px] lg:pl-11">
                <div className="md:col-span-2 lg:col-span-1">
                    <a href="#home" className="inline-block">
                        <img src={logo} alt="Osumare - Converge, Collaborate & Change" width="121" height="66" loading="lazy" decoding="async" className="h-[66px] w-auto" />
                    </a>
                    <p className="mt-[9px] max-w-[380px] text-base leading-6 text-gray-800">
                        The best digital marketing agency in Pune with a proven track record of consistently delivering
                        quality service.
                    </p>

                    <h2 className="mt-[49px] font-heading text-lg font-bold text-ink">Address</h2>
                    <address className="mt-[7px] max-w-[185px] text-base leading-6 not-italic text-gray-800">
                        Survey No. 43, Pathare Thube Nagar, Nagar Road, Kharadi, Pune-14, Maharashtra, India.
                    </address>

                    <h2 className="mt-9 font-heading text-2xl font-bold text-ink">Contacts</h2>
                    <ul className="mt-[26px] space-y-[11px] font-heading text-[15px] font-medium text-ink">
                        <li>
                            <a href="mailto:hello@osumare.in" className="inline-flex items-center gap-3 hover:text-brand">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                    <path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm.8 2v.3l8.2 5.4 8.2-5.4V7z" />
                                </svg>
                                hello@osumare.in
                            </a>
                        </li>
                        <li>
                            <a href="tel:+918459876226" className="inline-flex items-center gap-3 hover:text-brand">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                    <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.3 11.4 11.4 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.3.2 2.5.6 3.6a1 1 0 0 1-.3 1z" />
                                </svg>
                                +91 84598 76226
                            </a>
                        </li>
                    </ul>
                </div>

                <nav aria-labelledby="footer-menu-title" className="lg:pt-3">
                    <h2 id="footer-menu-title" className="font-heading text-2xl font-bold text-ink">Menu</h2>
                    <ul className="mt-[38px] space-y-4 font-heading text-base text-ink">
                        {menu.map((link) => (
                            <li key={link.label}>
                                <a href={link.href} className="transition-colors hover:text-brand">
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="lg:pt-3">
                    <h2 className="font-heading text-2xl font-bold text-ink">Social</h2>
                    <ul className="mt-[34px] flex max-w-[240px] flex-wrap gap-x-[24px] gap-y-[25px]">
                        {socials
                            .filter((social) => social.href)
                            .map((social) => (
                                <li key={social.label}>
                                    <a
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Osumare on ${social.label} (opens in a new tab)`}
                                        className="flex h-[39px] w-[39px] items-center justify-center rounded-full bg-white text-ink transition-colors hover:bg-brand hover:text-white"
                                    >
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" aria-hidden="true">
                                            <path d={social.path} />
                                        </svg>
                                    </a>
                                </li>
                            ))}
                    </ul>
                </div>
            </div>

            <p className="py-8 text-center font-heading text-base font-medium text-ink lg:pt-[31px] lg:pb-[38px]">
                &copy; {year} Osumare. All rights reserved.
            </p>
        </footer>
    )
}

export default Footer
