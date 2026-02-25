import { motion } from 'framer-motion';
import FadeIn from '../components/FadeIn';

const industries = [
    { name: 'IT & ITES', icon: '💻' },
    { name: 'Real Estate', icon: '🏢' },
    { name: 'Healthcare', icon: '🏥' },
    { name: 'Retail & Consumer Goods', icon: '🛒' },
    { name: 'Media & Entertainment', icon: '🎬' },
    { name: 'Manufacturing', icon: '🏭' },
    { name: 'Software & SaaS', icon: '☁️' },
    { name: 'Professional Services', icon: '⚖️' },
    { name: 'Non-Profit', icon: '❤️' },
    { name: 'Senior Living', icon: '🏡' },
    { name: 'High-Tech', icon: '🔬' },
    { name: 'Education', icon: '🎓' },
    { name: 'Insurance', icon: '🛡️' },
];

export default function IndustryExpertise() {
    return (
        <section id="industries" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <FadeIn className="text-center mb-16">
                    <span className="section-tag justify-center">
                        <span className="w-6 h-0.5 bg-sf-blue rounded-full" />
                        Industry Expertise
                        <span className="w-6 h-0.5 bg-sf-blue rounded-full" />
                    </span>
                    <h2 className="section-heading text-center">
                        Deep Domain. <span className="gradient-text">Broad Impact.</span>
                    </h2>
                    <p className="section-subheading">
                        We've delivered Salesforce architecture across 13 industries — bringing both platform depth
                        and domain-specific context to every engagement.
                    </p>
                </FadeIn>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {industries.map((industry, i) => (
                        <FadeIn key={industry.name} delay={i * 0.05}>
                            <motion.div
                                whileHover={{ y: -4, scale: 1.03 }}
                                transition={{ duration: 0.25, ease: 'easeOut' }}
                                className="flex flex-col items-center gap-3 p-5 rounded-2xl bg-sf-cloud border border-gray-100 text-center cursor-default hover:shadow-md hover:border-sf-sky/30 hover:bg-sf-cloud-dark transition-all duration-300 group"
                            >
                                <span className="text-3xl group-hover:scale-110 transition-transform duration-300">
                                    {industry.icon}
                                </span>
                                <span className="text-xs font-bold text-sf-navy leading-snug">{industry.name}</span>
                            </motion.div>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    );
}
