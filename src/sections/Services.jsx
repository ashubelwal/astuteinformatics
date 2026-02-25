import { motion } from 'framer-motion';
import FadeIn from '../components/FadeIn';

const services = [
    {
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
            </svg>
        ),
        title: 'Salesforce Consulting & Implementation',
        desc: 'End-to-end Salesforce implementation across Sales, Service, Experience, Field Service, Marketing, Loyalty, and Industry Clouds—architected for scalability and long-term ROI.',
        tags: ['Sales Cloud', 'Service Cloud', 'Field Service', 'CPQ'],
        color: 'from-sf-blue to-sf-sky',
    },
    {
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
        ),
        title: 'Managed Package Development & AppExchange',
        desc: 'Design, develop, and publish enterprise-grade Salesforce Managed Packages. Security-review-ready solutions with multi-org compatibility and full AppExchange lifecycle management.',
        tags: ['Managed Packages', 'AppExchange', 'LWC', 'Apex'],
        color: 'from-sf-navy to-sf-blue',
    },
    {
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
        ),
        title: 'MuleSoft Integration & API Strategy',
        desc: 'Design and implement real-time API orchestration and enterprise integration patterns using MuleSoft Anypoint Platform, connecting Salesforce to your entire technology ecosystem.',
        tags: ['MuleSoft', 'API-led', 'Real-time', 'REST/SOAP'],
        color: 'from-indigo-600 to-sf-blue',
    },
    {
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
        ),
        title: 'Tableau Analytics & Business Intelligence',
        desc: 'Implement advanced Tableau dashboards and analytics solutions that surface actionable insights from your Salesforce and enterprise data, enabling data-driven decisions at scale.',
        tags: ['Tableau', 'CRM Analytics', 'BI', 'Data Strategy'],
        color: 'from-cyan-600 to-sf-sky',
    },
    {
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
            </svg>
        ),
        title: 'Salesforce Automation & QA Testing',
        desc: 'Build intelligent automation with Salesforce Flows, Apex triggers, and Process Builder, backed by rigorous Manual and Automated testing frameworks ensuring quality at every step.',
        tags: ['Flows', 'Apex', 'Selenium', 'Jest'],
        color: 'from-emerald-600 to-cyan-500',
    },
    {
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
        ),
        title: 'Custom Salesforce Mobile Solutions',
        desc: 'Develop enterprise-grade Salesforce mobile applications using Salesforce Mobile SDK and LWC, delivering field-ready, offline-capable solutions for your distributed workforce.',
        tags: ['Mobile SDK', 'LWC', 'Offline', 'Field Apps'],
        color: 'from-sf-blue-dark to-indigo-600',
    },
];

export default function Services() {
    return (
        <section id="services" className="py-24 bg-sf-cloud">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <FadeIn className="text-center mb-16">
                    <span className="section-tag justify-center">
                        <span className="w-6 h-0.5 bg-sf-blue rounded-full" />
                        Core Services
                        <span className="w-6 h-0.5 bg-sf-blue rounded-full" />
                    </span>
                    <h2 className="section-heading text-center">
                        Enterprise Solutions, <span className="gradient-text">Architect-Led</span>
                    </h2>
                    <p className="section-subheading">
                        Six practice areas. One integrated delivery approach. Built from the ground up with enterprise
                        scalability, security, and performance as non-negotiables.
                    </p>
                </FadeIn>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, i) => (
                        <FadeIn key={service.title} delay={i * 0.1}>
                            <motion.div
                                whileHover={{ y: -6, boxShadow: '0 20px 40px rgba(1,118,211,0.12)' }}
                                transition={{ duration: 0.3, ease: 'easeOut' }}
                                className="bg-white rounded-2xl overflow-hidden border border-gray-100 h-full flex flex-col cursor-default"
                            >
                                {/* Card top gradient bar */}
                                <div className={`h-1 w-full bg-gradient-to-r ${service.color}`} />
                                <div className="p-7 flex flex-col flex-1">
                                    {/* Icon */}
                                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} text-white flex items-center justify-center mb-5 shadow-md`}>
                                        {service.icon}
                                    </div>
                                    <h3 className="text-lg font-bold text-sf-navy mb-3 leading-snug font-display">
                                        {service.title}
                                    </h3>
                                    <p className="text-sf-slate text-sm leading-relaxed flex-1 mb-5">
                                        {service.desc}
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {service.tags.map((tag) => (
                                            <span key={tag} className="text-xs bg-sf-cloud-dark text-sf-blue font-semibold px-3 py-1 rounded-full">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    );
}
