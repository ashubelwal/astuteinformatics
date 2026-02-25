import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import FadeIn from '../components/FadeIn';

const caseStudies = [
    {
        id: 1,
        category: 'Experience Cloud',
        industry: 'Enterprise Tech / M&A',
        title: 'Enterprise Experience Cloud Pre-Boarding Portal',
        problem: 'A large enterprise needed a scalable digital onboarding solution for companies being acquired. Each acquisition involved complex identity management, system access provisioning, and cross-functional workflows across HR, IT, and Legal.',
        solution: 'Architected and delivered a reusable Salesforce Experience Cloud community framework integrated with Slack for real-time collaboration, Workday for HR data sync, and SSO for secure identity federation. Delivered as a template-based system enabling rapid deployment across future acquisitions.',
        impact: '70% reduction in acquisition onboarding time. Reusable framework deployed across 5+ acquisitions. Full SSO + HR integration ensuring zero manual provisioning errors.',
        tags: ['Experience Cloud', 'Slack Integration', 'Workday', 'SSO', 'Community'],
        accentColor: '#0176D3',
        bgColor: '#E8F4FD',
    },
    {
        id: 2,
        category: 'MuleSoft Integration',
        industry: 'Financial Services',
        title: 'Multi-System Integration Architecture',
        problem: 'A financial services firm operated across fragmented systems — Salesforce CRM, legacy ERP, external data providers, and partner portals — with no unified integration layer, causing data silos and delayed transaction processing.',
        solution: 'Designed and implemented an API-led connectivity architecture using MuleSoft Anypoint Platform. Established System, Process, and Experience APIs enabling real-time orchestration between Salesforce and 8+ external systems. Implemented event-driven patterns using Platform Events and Change Data Capture.',
        impact: '60% improvement in operational data velocity. Eliminated 4 batch ETL processes replaced by real-time APIs. Reduced integration errors by 85% through centralized error handling and monitoring.',
        tags: ['MuleSoft', 'API-led', 'Salesforce', 'ERP Integration', 'Real-time'],
        accentColor: '#00A1E0',
        bgColor: '#EBF9FF',
    },
    {
        id: 3,
        category: 'AppExchange',
        industry: 'Software & SaaS (ISV)',
        title: 'Enterprise Managed Package & AppExchange Publishing',
        problem: 'A Salesforce ISV needed to transform their single-org customization into a commercially distributable, security-review-ready AppExchange managed package that could serve enterprise clients across multiple orgs and editions.',
        solution: 'Architected the package structure with namespace management, feature flagging for edition-based functionality, and multi-org compatibility patterns. Implemented comprehensive security hardening, CRUD/FLS enforcement, and test coverage exceeding 90%. Managed the full AppExchange security review and publishing process.',
        impact: 'Successfully published to AppExchange. Package adopted by 12+ enterprise customers on launch. Achieved Salesforce Security Review clearance on first submission through proactive security architecture.',
        tags: ['Managed Package', 'AppExchange', 'Security Review', 'ISV', 'Multi-org'],
        accentColor: '#7C3AED',
        bgColor: '#F5F3FF',
    },
];

export default function CaseStudies() {
    const [expanded, setExpanded] = useState(null);

    return (
        <section id="case-studies" className="py-24 bg-sf-cloud">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <FadeIn className="text-center mb-16">
                    <span className="section-tag justify-center">
                        <span className="w-6 h-0.5 bg-sf-blue rounded-full" />
                        Case Studies
                        <span className="w-6 h-0.5 bg-sf-blue rounded-full" />
                    </span>
                    <h2 className="section-heading text-center">
                        Proof of Architecture, <span className="gradient-text">At Scale</span>
                    </h2>
                    <p className="section-subheading">
                        Real enterprise problems. Architected solutions. Measurable outcomes.
                    </p>
                </FadeIn>

                <div className="grid lg:grid-cols-3 gap-6">
                    {caseStudies.map((cs, i) => (
                        <FadeIn key={cs.id} delay={i * 0.15}>
                            <motion.div
                                layout
                                onClick={() => setExpanded(expanded === cs.id ? null : cs.id)}
                                whileHover={{ y: -4 }}
                                transition={{ duration: 0.3 }}
                                className="bg-white rounded-2xl border border-gray-100 overflow-hidden cursor-pointer hover:shadow-xl transition-shadow duration-300 flex flex-col"
                            >
                                {/* Top accent */}
                                <div className="h-1.5" style={{ backgroundColor: cs.accentColor }} />

                                <div className="p-7 flex flex-col flex-1">
                                    {/* Header */}
                                    <div className="flex items-start justify-between gap-3 mb-4">
                                        <div>
                                            <span
                                                className="text-xs font-bold px-2.5 py-1 rounded-full mb-2 inline-block"
                                                style={{ backgroundColor: cs.bgColor, color: cs.accentColor }}
                                            >
                                                {cs.category}
                                            </span>
                                            <h3 className="text-base font-bold text-sf-navy leading-snug font-display mt-1">
                                                {cs.title}
                                            </h3>
                                        </div>
                                        <div
                                            className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-300"
                                            style={{ backgroundColor: cs.bgColor, color: cs.accentColor, transform: expanded === cs.id ? 'rotate(180deg)' : undefined }}
                                        >
                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </div>
                                    </div>

                                    {/* Industry badge */}
                                    <div className="flex items-center gap-2 mb-4 text-sf-slate-light text-xs font-medium">
                                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                        </svg>
                                        {cs.industry}
                                    </div>

                                    {/* Problem always visible */}
                                    <div className="mb-4">
                                        <p className="text-xs font-bold text-sf-slate uppercase tracking-wider mb-1.5">The Challenge</p>
                                        <p className="text-sf-slate text-sm leading-relaxed line-clamp-3">
                                            {cs.problem}
                                        </p>
                                    </div>

                                    {/* Expandable content */}
                                    <AnimatePresence>
                                        {expanded === cs.id && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.35, ease: 'easeInOut' }}
                                                className="overflow-hidden"
                                            >
                                                <div className="border-t border-gray-100 pt-4 mt-2 space-y-4">
                                                    <div>
                                                        <p className="text-xs font-bold text-sf-blue uppercase tracking-wider mb-1.5">Our Solution</p>
                                                        <p className="text-sf-slate text-sm leading-relaxed">{cs.solution}</p>
                                                    </div>
                                                    <div>
                                                        <p className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-1.5">Measurable Impact</p>
                                                        <p className="text-sf-slate text-sm leading-relaxed">{cs.impact}</p>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>

                                    {/* Tags */}
                                    <div className="flex flex-wrap gap-1.5 mt-auto pt-4">
                                        {cs.tags.map((tag) => (
                                            <span key={tag} className="text-xs px-2.5 py-0.5 rounded-full font-medium"
                                                style={{ backgroundColor: cs.bgColor, color: cs.accentColor }}>
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    <p className="text-center text-xs text-sf-blue font-semibold mt-4 opacity-60">
                                        {expanded === cs.id ? 'Click to collapse' : 'Click to read full case study'}
                                    </p>
                                </div>
                            </motion.div>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    );
}
