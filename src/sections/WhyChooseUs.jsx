import FadeIn from '../components/FadeIn';
import { motion } from 'framer-motion';

const reasons = [
    {
        icon: '🏗️',
        title: 'Architect-Led Delivery',
        desc: 'Every project is led by a Senior Salesforce Architect — not a generalist consultant. You get architectural depth, not surface-level implementation.',
    },
    {
        icon: '♻️',
        title: 'Scalable, Reusable Design',
        desc: 'We build frameworks, not one-offs. Every solution is designed to be extended, reused, and scaled — protecting your investment as your business evolves.',
    },
    {
        icon: '🔗',
        title: 'Enterprise Integration Expertise',
        desc: 'From MuleSoft to REST APIs to event-driven architectures — we connect Salesforce to your enterprise ecosystem with proven integration patterns.',
    },
    {
        icon: '⚡',
        title: 'Performance-Optimized Systems',
        desc: 'Designed for enterprise scale from day one. Governor limit-aware Apex, query-optimized SOQL, and architecture that holds under high-volume load.',
    },
    {
        icon: '🔒',
        title: 'Secure & Compliant Solutions',
        desc: 'Security is architected in, not bolted on. We enforce CRUD/FLS, implement role-based data models, and align with Salesforce security review standards.',
    },
    {
        icon: '📋',
        title: 'Agile & Transparent Delivery',
        desc: 'Sprint-based delivery with clear milestones, architecture decision records, and open communication — so you always know exactly where your project stands.',
    },
];

export default function WhyChooseUs() {
    return (
        <section id="why-us" className="py-24 bg-sf-cloud">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <FadeIn className="text-center mb-16">
                    <span className="section-tag justify-center">
                        <span className="w-6 h-0.5 bg-sf-blue rounded-full" />
                        Why Choose Us
                        <span className="w-6 h-0.5 bg-sf-blue rounded-full" />
                    </span>
                    <h2 className="section-heading text-center">
                        The Architect's Difference
                    </h2>
                    <p className="section-subheading">
                        Six reasons enterprise teams choose Astute Informatics over traditional Salesforce system integrators.
                    </p>
                </FadeIn>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {reasons.map((reason, i) => (
                        <FadeIn key={reason.title} delay={i * 0.1}>
                            <motion.div
                                whileHover={{ y: -5 }}
                                transition={{ duration: 0.3, ease: 'easeOut' }}
                                className="bg-white rounded-2xl p-7 border border-gray-100 hover:shadow-xl hover:border-sf-sky/30 transition-all duration-300 group cursor-default"
                            >
                                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300 inline-block">
                                    {reason.icon}
                                </div>
                                <h3 className="text-lg font-bold text-sf-navy mb-3 font-display">{reason.title}</h3>
                                <p className="text-sf-slate text-sm leading-relaxed">{reason.desc}</p>
                            </motion.div>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    );
}
