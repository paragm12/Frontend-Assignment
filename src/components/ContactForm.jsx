import { useState } from 'react'
import SectionHeading from './ui/SectionHeading'

const initialValues = { name: '', email: '', phone: '', service: '', message: '' }

function validate(values) {
    const errors = {}
    if (!values.name.trim()) errors.name = 'Please enter your name.'
    if (!values.email.trim()) {
        errors.email = 'Please enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
        errors.email = 'Please enter a valid email address.'
    }
    if (values.phone && !/^[+\d][\d\s-]{7,14}$/.test(values.phone)) {
        errors.phone = 'Please enter a valid phone number.'
    }
    if (!values.message.trim()) errors.message = 'Please tell us a little about your project.'
    return errors
}

const inputClass =
    'mt-2 block w-full rounded-lg border bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/30'

function Field({ id, label, required, error, children }) {
    return (
        <div>
            <label htmlFor={id} className="block text-sm font-medium text-gray-800">
                {label}
                {required && <span className="text-red-600" aria-hidden="true"> *</span>}
            </label>
            {children}
            {error && (
                <p id={`${id}-error`} className="mt-1 text-sm text-red-600">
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
        className: `${inputClass} ${errors[name] ? 'border-red-500' : 'border-gray-300'}`,
    })

    return (
        <section id="contact" aria-labelledby="contact-title" className="bg-gray-50 py-16 sm:py-20 lg:py-24">
            <div className="mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-5">
                <div className="lg:col-span-2">
                    <SectionHeading
                        id="contact-title"
                        align="left"
                        eyebrow="Contact us"
                        title="Let's talk about your next project"
                        description="Share a few details and our team will get back to you within one business day."
                    />

                    <address className="mt-8 space-y-4 not-italic text-gray-700">
                        <p>
                            <span className="block text-sm font-semibold text-gray-900">Email</span>
                            <a href="mailto:hello@osumare.in" className="text-blue-700 hover:underline">hello@osumare.in</a>
                        </p>
                        <p>
                            <span className="block text-sm font-semibold text-gray-900">Phone</span>
                            <a href="tel:+918459876226" className="block text-blue-700 hover:underline">+91 84598 76226</a>
                            <a href="tel:+919890400646" className="block text-blue-700 hover:underline">+91 98904 00646</a>
                        </p>
                        <p>
                            <span className="block text-sm font-semibold text-gray-900">Office</span>
                            Osumare Building, Survey No. 43, Pathare Thube Nagar, Nagar Road, Kharadi, Pune, Maharashtra 411014
                        </p>
                    </address>
                </div>

                <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100 sm:p-8 lg:col-span-3">
                    <div aria-live="polite">
                        {submitted && (
                            <p className="mb-6 rounded-lg bg-green-50 px-4 py-3 text-sm font-medium text-green-800">
                                Thank you! Your message has been received. We will contact you shortly.
                            </p>
                        )}
                    </div>

                    <form noValidate onSubmit={handleSubmit} className="grid gap-6 sm:grid-cols-2">
                        <Field id="contact-name" label="Full name" required error={errors.name}>
                            <input type="text" autoComplete="name" placeholder="Your name" required {...fieldProps('name')} />
                        </Field>
                        <Field id="contact-email" label="Email" required error={errors.email}>
                            <input type="email" autoComplete="email" placeholder="you@company.com" required {...fieldProps('email')} />
                        </Field>
                        <Field id="contact-phone" label="Phone" error={errors.phone}>
                            <input type="tel" autoComplete="tel" placeholder="+91 98765 43210" {...fieldProps('phone')} />
                        </Field>
                        <Field id="contact-service" label="Service interested in">
                            <select {...fieldProps('service')}>
                                <option value="">Select a service</option>
                                <option>Search Engine Optimization</option>
                                <option>Pay-Per-Click Ads</option>
                                <option>Social Media Marketing</option>
                                <option>Website Development</option>
                                <option>Content &amp; Branding</option>
                                <option>Lead Management</option>
                            </select>
                        </Field>
                        <div className="sm:col-span-2">
                            <Field id="contact-message" label="Message" required error={errors.message}>
                                <textarea rows="5" placeholder="Tell us about your project" required {...fieldProps('message')} />
                            </Field>
                        </div>
                        <div className="sm:col-span-2">
                            <button
                                type="submit"
                                className="w-full rounded-full bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-700 sm:w-auto"
                            >
                                Send message
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    )
}

export default ContactForm
