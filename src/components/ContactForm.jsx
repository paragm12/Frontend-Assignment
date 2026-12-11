import { useState } from 'react'

const initialValues = { name: '', phone: '', email: '', message: '' }

function validate(values) {
    const errors = {}
    if (!values.name.trim()) errors.name = 'Please enter your name.'
    if (values.phone && !/^[+\d][\d\s-]{7,14}$/.test(values.phone)) {
        errors.phone = 'Please enter a valid phone number.'
    }
    if (!values.email.trim()) {
        errors.email = 'Please enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
        errors.email = 'Please enter a valid email address.'
    }
    if (!values.message.trim()) errors.message = 'Please enter a message.'
    return errors
}

const inputClass =
    'mt-[9px] block w-full rounded border bg-[#fafafa] px-3 text-base text-ink placeholder:text-gray-400 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30'

function Field({ id, label, error, className = '', children }) {
    return (
        <div className={className}>
            <label htmlFor={id} className="block font-heading text-base font-semibold text-ink">
                {label}
            </label>
            {children}
            {error && (
                <p id={`${id}-error`} className="mt-1 text-sm text-red-700">
                    {error}
                </p>
            )}
        </div>
    )
}

function ContactForm() {
    const [values, setValues] = useState(initialValues)
    const [errors, setErrors] = useState({})
    const [submitted, setSubmitted] = useState(false)

    const handleChange = (event) => {
        const { name, value } = event.target
        setValues((prev) => ({ ...prev, [name]: value }))
        if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
    }

    const handleSubmit = (event) => {
        event.preventDefault()
        const nextErrors = validate(values)
        setErrors(nextErrors)

        const firstInvalid = Object.keys(nextErrors)[0]
        if (firstInvalid) {
            setSubmitted(false)
            document.getElementById(`contact-${firstInvalid}`)?.focus()
            return
        }

        setSubmitted(true)
        setValues(initialValues)
    }

    const fieldProps = (name) => ({
        id: `contact-${name}`,
        name,
        value: values[name],
        onChange: handleChange,
        'aria-invalid': errors[name] ? true : undefined,
        'aria-describedby': errors[name] ? `contact-${name}-error` : undefined,
    })

    const borderClass = (name) => (errors[name] ? 'border-red-600' : 'border-gray-200')

    return (
        <section id="contact" aria-labelledby="contact-title" className="bg-white lg:pt-[158px]">
            <div className="relative overflow-hidden">
                {/* soft blue and pink glows behind the form */}
                <div
                    className="pointer-events-none absolute top-1/4 -left-64 h-[560px] w-[640px] rounded-full bg-[radial-gradient(closest-side,#d3e5ff,rgba(255,255,255,0))] lg:-left-40"
                    aria-hidden="true"
                />
                <div
                    className="pointer-events-none absolute -top-20 -right-64 h-[560px] w-[640px] rounded-full bg-[radial-gradient(closest-side,#ffe7e2,rgba(255,255,255,0))] lg:-right-40"
                    aria-hidden="true"
                />

                <div className="relative mx-auto max-w-[1440px] px-4 py-16 sm:px-8 lg:px-20 lg:pt-[147px] lg:pb-[142px]">
                    <div className="text-center">
                        <h2 id="contact-title" className="font-heading text-2xl font-bold text-ink sm:text-[28px] lg:text-[32px] lg:leading-10">
                            Connect with Our Digital Marketing Experts
                        </h2>
                        <p className="mx-auto mt-3 max-w-[720px] text-base leading-relaxed text-gray-700 sm:text-xl lg:mt-[21px] lg:text-2xl lg:leading-9">
                            Reach Out for Tailored Strategies and Results-Driven Solutions. Let's Elevate Your Online
                            Presence Together
                        </p>
                    </div>

                    <div className="mx-auto mt-10 max-w-[901px] rounded-xl bg-white p-5 shadow-[0_4px_30px_rgba(0,0,0,0.08)] sm:p-8 lg:mt-[57px] lg:px-[55px] lg:pt-[31px] lg:pb-8">
                        <div aria-live="polite">
                            {submitted && (
                                <p className="mb-6 rounded bg-green-50 px-4 py-3 text-sm font-medium text-green-800">
                                    Thank you! Your message has been received. We will contact you shortly.
                                </p>
                            )}
                        </div>

                        <form noValidate onSubmit={handleSubmit}>
                            <div className="grid gap-5 md:grid-cols-2 md:gap-x-[31px]">
                                <div className="space-y-5 lg:space-y-[21px]">
                                    <Field id="contact-name" label="Name" error={errors.name}>
                                        <input
                                            type="text"
                                            autoComplete="name"
                                            placeholder="Enter your name"
                                            required
                                            {...fieldProps('name')}
                                            className={`${inputClass} h-[43px] ${borderClass('name')}`}
                                        />
                                    </Field>
                                    <Field id="contact-phone" label="Phone" error={errors.phone}>
                                        <input
                                            type="tel"
                                            autoComplete="tel"
                                            placeholder="Enter your Number"
                                            {...fieldProps('phone')}
                                            className={`${inputClass} h-[43px] ${borderClass('phone')}`}
                                        />
                                    </Field>
                                    <Field id="contact-email" label="Email" error={errors.email}>
                                        <input
                                            type="email"
                                            autoComplete="email"
                                            placeholder="Enter your email"
                                            required
                                            {...fieldProps('email')}
                                            className={`${inputClass} h-[43px] ${borderClass('email')}`}
                                        />
                                    </Field>
                                </div>

                                <Field id="contact-message" label="Message" error={errors.message} className="flex flex-col">
                                    <textarea
                                        rows="6"
                                        placeholder="Enter your Message."
                                        required
                                        {...fieldProps('message')}
                                        className={`${inputClass} min-h-[150px] flex-1 resize-y py-2 ${borderClass('message')}`}
                                    />
                                </Field>
                            </div>

                            <div className="mt-8 text-center lg:mt-9">
                                <button
                                    type="submit"
                                    className="inline-flex h-[54px] w-full max-w-[406px] items-center justify-center rounded-full bg-brand font-heading text-lg font-bold text-white transition-colors hover:bg-brand-dark lg:text-2xl"
                                >
                                    Get started
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ContactForm
