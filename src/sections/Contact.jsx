import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import FadeIn from '../components/FadeIn';

const SERVICES = [
    'Salesforce Consulting & Implementation',
    'Managed Package Development & AppExchange',
    'MuleSoft Integration & API Strategy',
    'Tableau Analytics & Business Intelligence',
    'Salesforce Automation & QA Testing',
    'Custom Salesforce Mobile Solutions',
    'Multi-Cloud Implementation',
    'Other / General Inquiry',
];

export default function Contact() {
    const [formState, setFormState] = useState({
        name: '', email: '', company: '', service: '', message: '',
    });
    const [status, setStatus] = useState('idle'); // idle | submitting | success | error

    const handleChange = (e) => {
        setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('submitting');

        try {
            const res = await fetch('/.netlify/functions/send-email', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formState),
            });

            if (res.ok) {
                setStatus('success');
                setFormState({ name: '', email: '', company: '', service: '', message: '' });
            } else {
                setStatus('error');
            }
        } catch {
            setStatus('error');
        }
    };

    const inputClass = 'w-full bg-white border border-gray-200 rounded-xl px-4 py-3.5 text-sf-navy placeholder-sf-slate-light text-sm focus:outline-none focus:ring-2 focus:ring-sf-sky focus:border-transparent transition-all duration-200 hover:border-sf-sky/50';

    return (
        <section id="contact" className="py-24 bg-sf-cloud">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <FadeIn className="text-center mb-16">
                    <span className="section-tag justify-center">
                        <span className="w-6 h-0.5 bg-sf-blue rounded-full" />
                        Contact Us
                        <span className="w-6 h-0.5 bg-sf-blue rounded-full" />
                    </span>
                    <h2 className="section-heading text-center">
                        Let's Start the <span className="gradient-text">Conversation</span>
                    </h2>
                    <p className="section-subheading">
                        Tell us about your Technical challenge. We'll respond within one business day.
                    </p>
                </FadeIn>

                <div className="grid lg:grid-cols-5 gap-10">
                    {/* Left info */}
                    <FadeIn className="lg:col-span-2">
                        <div className="space-y-7">
                            <div>
                                <h3 className="text-xl font-bold text-sf-navy mb-2 font-display">Ready to architect your future?</h3>
                                <p className="text-sf-slate text-sm leading-relaxed">
                                    Whether it's a new Salesforce implementation, a complex integration challenge, or a managed
                                    package you need to go to market — we start every conversation by listening.
                                </p>
                            </div>

                            {[
                                {
                                    icon: '📧',
                                    label: 'Email Us',
                                    value: 'contact@astuteinformatics.com',
                                    href: 'mailto:contact@astuteinformatics.com',
                                },
                                /*{
                                    icon: '📍',
                                    label: 'Location',
                                    value: 'Remote-First · Global Delivery',
                                    href: null,
                                },*/
                                {
                                    icon: '🕐',
                                    label: 'Response Time',
                                    value: 'Within 1 business day',
                                    href: null,
                                },
                            ].map((item) => (
                                <div key={item.label} className="flex gap-4 p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
                                    <span className="text-2xl">{item.icon}</span>
                                    <div>
                                        <p className="text-xs font-bold text-sf-slate uppercase tracking-wider">{item.label}</p>
                                        {item.href ? (
                                            <a href={item.href} className="text-sf-blue font-semibold text-sm hover:underline">
                                                {item.value}
                                            </a>
                                        ) : (
                                            <p className="text-sf-navy font-semibold text-sm">{item.value}</p>
                                        )}
                                    </div>
                                </div>
                            ))}

                            <div className="bg-gradient-to-br from-sf-navy to-sf-blue rounded-2xl p-6 text-white">
                                <p className="font-bold mb-1 font-display">🎯 Free Architecture Review</p>
                                <p className="text-white/70 text-xs leading-relaxed">
                                    First-time clients receive a complimentary 60-minute architecture review session
                                    to assess your current Salesforce org and identify quick wins.
                                </p>
                            </div>
                        </div>
                    </FadeIn>

                    {/* Form */}
                    <FadeIn className="lg:col-span-3" direction="left">
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-xl p-8">
                            {/* Netlify form detection hidden input */}
                            <form
                                name="contact"
                                method="POST"
                                data-netlify="true"
                                data-netlify-honeypot="bot-field"
                                onSubmit={handleSubmit}
                                className="space-y-5"
                            >
                                {/* Hidden fields for Netlify */}
                                <input type="hidden" name="form-name" value="contact" />
                                <input type="hidden" name="bot-field" />

                                <div className="grid sm:grid-cols-2 gap-5">
                                    <div>
                                        <label className="block text-xs font-bold text-sf-slate uppercase tracking-wider mb-2">
                                            Full Name *
                                        </label>
                                        <input
                                            type="text"
                                            name="name"
                                            required
                                            value={formState.name}
                                            onChange={handleChange}
                                            placeholder="John Smith"
                                            className={inputClass}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-sf-slate uppercase tracking-wider mb-2">
                                            Work Email *
                                        </label>
                                        <input
                                            type="email"
                                            name="email"
                                            required
                                            value={formState.email}
                                            onChange={handleChange}
                                            placeholder="john@company.com"
                                            className={inputClass}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-sf-slate uppercase tracking-wider mb-2">
                                        Company / Organization
                                    </label>
                                    <input
                                        type="text"
                                        name="company"
                                        value={formState.company}
                                        onChange={handleChange}
                                        placeholder="Your Company Name"
                                        className={inputClass}
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-sf-slate uppercase tracking-wider mb-2">
                                        Service Interested In *
                                    </label>
                                    <select
                                        name="service"
                                        required
                                        value={formState.service}
                                        onChange={handleChange}
                                        className={`${inputClass} cursor-pointer`}
                                    >
                                        <option value="" disabled>Select a service area...</option>
                                        {SERVICES.map((s) => (
                                            <option key={s} value={s}>{s}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-sf-slate uppercase tracking-wider mb-2">
                                        Tell Us About Your Challenge *
                                    </label>
                                    <textarea
                                        name="message"
                                        required
                                        value={formState.message}
                                        onChange={handleChange}
                                        rows={5}
                                        placeholder="Describe your project, current challenges, and goals..."
                                        className={`${inputClass} resize-none`}
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={status === 'submitting'}
                                    className="w-full btn-primary text-base py-4 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                >
                                    {status === 'submitting' ? (
                                        <>
                                            <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                            </svg>
                                            Sending...
                                        </>
                                    ) : (
                                        'Send Message →'
                                    )}
                                </button>
                            </form>

                            {/* Success / Error States */}
                            <AnimatePresence>
                                {status === 'success' && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.95, y: 10 }}
                                        animate={{ opacity: 1, scale: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        transition={{ duration: 0.4, ease: 'easeOut' }}
                                        className="mt-5 bg-emerald-50 border border-emerald-200 rounded-xl p-5 text-center"
                                    >
                                        <div className="text-3xl mb-2">✅</div>
                                        <h4 className="font-bold text-emerald-800 mb-1 font-display">Message sent successfully!</h4>
                                        <p className="text-emerald-700 text-sm">
                                            Thank you for reaching out. We'll be in touch within one business day to discuss your Salesforce needs.
                                        </p>
                                    </motion.div>
                                )}
                                {status === 'error' && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0 }}
                                        className="mt-5 bg-red-50 border border-red-200 rounded-xl p-4 text-center"
                                    >
                                        <p className="text-red-700 text-sm font-semibold">
                                            Oops — something went wrong. Please email us directly at{' '}
                                            <a href="mailto:contact@astuteinformatics.com" className="underline">
                                                contact@astuteinformatics.com
                                            </a>
                                        </p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </FadeIn>
                </div>
            </div>
        </section>
    );
}
