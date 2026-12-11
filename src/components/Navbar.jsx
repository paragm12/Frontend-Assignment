import logo from '../assets/images/logo.svg'

function Navbar() {
    return (
        <header className="sticky top-0 z-50 bg-white">
            <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:h-[108px] lg:px-20">
                <a href="#home">
                    <img
                        src={logo}
                        alt="Osumare - Converge, Collaborate & Change"
                        width="165"
                        height="90"
                        className="h-14 w-auto lg:h-[90px]"
                    />
                </a>

                <a
                    href="#contact"
                    className="inline-flex h-10 items-center justify-center rounded-full border-[1.5px] border-gray-950 px-6 font-button text-sm font-semibold text-gray-950 transition-colors hover:bg-gray-950 hover:text-white sm:h-[43px] sm:w-[216px] sm:text-base"
                >
                    Contact us
                </a>
            </div>
        </header>
    )
}

export default Navbar
