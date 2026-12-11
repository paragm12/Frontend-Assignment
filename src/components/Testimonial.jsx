import { useState } from 'react'
import photo from '../assets/images/testimonial-photo.svg'

const testimonials = [
    {
        name: 'Tabish khan',
        quote: "Osumare's expertise in pharma marketing is unparalleled. Their strategies helped us navigate complex regulations while driving remarkable growth.",
        photo,
    },
]

function ArrowButton({ direction, onClick }) {
    const label = direction === 'prev' ? 'Previous testimonial' : 'Next testimonial'
    return (
        <button
            type="button"
            onClick={onClick}
            aria-label={label}
            className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-brand text-brand transition-colors hover:bg-brand hover:text-white lg:h-[60px] lg:w-[60px]"
        >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {direction === 'prev' ? <path d="M19 12H5M11 6l-6 6 6 6" /> : <path d="M5 12h14M13 6l6 6-6 6" />}
            </svg>
        </button>
    )
}

function Testimonial() {
    const [index, setIndex] = useState(0)
    const current = testimonials[index]
    const total = testimonials.length

    return (
        <section id="testimonials" aria-labelledby="testimonials-title" className="bg-white">
            <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 lg:px-20 lg:pt-[118px] lg:pb-20">
                <div className="text-center">
                    <h2 id="testimonials-title" className="font-heading text-2xl font-bold text-ink sm:text-[28px] lg:text-[32px] lg:leading-10">
                        What Our Pharma Partners Say
                    </h2>
                    <p className="mt-3 text-base text-gray-700 sm:text-xl lg:mt-[22px] lg:text-2xl">
                        Driving Transformations, One Brand at a Time
                    </p>
                </div>

                <article
                    className="mx-auto mt-10 flex max-w-[1115px] flex-col gap-8 rounded-xl bg-white p-4 shadow-[0_4px_30px_rgba(0,0,0,0.08)] sm:p-6 lg:mt-[70px] lg:flex-row lg:gap-[31px] lg:pt-[49px] lg:pr-[43px] lg:pb-[50px] lg:pl-[45px]"
                    aria-live="polite"
                >
                    <div className="relative shrink-0 overflow-hidden rounded-xl lg:w-[598px]">
                        <img
                            src={current.photo}
                            alt={`Video testimonial from ${current.name}`}
                            width="598"
                            height="462"
                            loading="lazy"
                            decoding="async"
                            className="h-auto w-full"
                        />
                        <span
                            className="absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white lg:h-[82px] lg:w-[82px]"
                            aria-hidden="true"
                        >
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="#1f1f24">
                                <path d="M8 5.5v13l11-6.5z" />
                            </svg>
                        </span>
                    </div>

                    <div className="flex-1 lg:pt-[87px]">
                        <div className="flex items-center justify-between gap-4">
                            <div className="flex items-center gap-[23px]">
                                <img
                                    src={current.photo}
                                    alt=""
                                    width="78"
                                    height="78"
                                    loading="lazy"
                                    decoding="async"
                                    className="h-14 w-14 rounded-full object-cover object-[50%_25%] lg:h-[78px] lg:w-[78px]"
                                />
                                <p className="font-heading text-base font-bold text-ink lg:text-lg">{current.name}</p>
                            </div>
                            <svg className="h-10 w-11 shrink-0 text-brand lg:h-[55px] lg:w-[62px]" viewBox="0 0 62 55" fill="currentColor" aria-hidden="true">
                                <path d="M0 0h26v26c0 15-6 25-20 29l-3-7c7-3 10-8 10-14H0zM36 0h26v26c0 15-6 25-20 29l-3-7c7-3 10-8 10-14H36z" />
                            </svg>
                        </div>
                        <blockquote className="mt-6 max-w-[410px] text-lg leading-relaxed text-gray-800 lg:mt-[77px] lg:text-2xl lg:leading-9">
                            {current.quote}
                        </blockquote>
                    </div>
                </article>

                <div className="mt-8 flex justify-center gap-[33px] lg:mt-[37px]">
                    <ArrowButton direction="prev" onClick={() => setIndex((index - 1 + total) % total)} />
                    <ArrowButton direction="next" onClick={() => setIndex((index + 1) % total)} />
                </div>
            </div>
        </section>
    )
}

export default Testimonial
