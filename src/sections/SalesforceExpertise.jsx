import FadeIn from '../components/FadeIn';
import { motion } from 'framer-motion';

const clouds = [
    { name: 'Sales Cloud', color: '#0176D3', bg: '#E8F4FD', emoji: '💼' },
    { name: 'Service Cloud', color: '#0176D3', bg: '#E8F4FD', emoji: '🎧' },
    { name: 'Experience Cloud', color: '#014486', bg: '#E8F1FF', emoji: '🌐' },
    { name: 'Field Service', color: '#22C55E', bg: '#F0FDF4', emoji: '🔧' },
    { name: 'Marketing Cloud', color: '#FF6900', bg: '#FFF4EB', emoji: '📣' },
    { name: 'CPQ', color: '#7C3AED', bg: '#F5F3FF', emoji: '🧮' },
    { name: 'Industry Cloud', color: '#0E7490', bg: '#ECFEFF', emoji: '🏭' },
    { name: 'Non-Profit Cloud', color: '#16A34A', bg: '#F0FDF4', emoji: '❤️' },
    { name: 'Loyalty Cloud', color: '#D97706', bg: '#FFFBEB', emoji: '⭐' },
    { name: 'Pardot / MCAE', color: '#FF6900', bg: '#FFF4EB', emoji: '📊' },
    { name: 'MuleSoft', color: '#00A1E0', bg: '#EBF9FF', emoji: '🔗' },
    { name: 'Tableau', color: '#E07000', bg: '#FFF3E8', emoji: '📈' },
];

export default function SalesforceExpertise() {
    return (
        <section id="expertise" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <FadeIn className="text-center mb-16">
                    <span className="section-tag justify-center">
                        <span className="w-6 h-0.5 bg-sf-blue rounded-full" />
                        Salesforce Expertise
                        <span className="w-6 h-0.5 bg-sf-blue rounded-full" />
                    </span>
                    <h2 className="section-heading text-center">
                        Multi-Cloud. <span className="gradient-text">Full Ecosystem.</span>
                    </h2>
                    <p className="section-subheading">
                        We don't specialize in one corner of Salesforce — we command the entire platform.
                        Here are the clouds and products where we architect and deliver.
                    </p>
                </FadeIn>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {clouds.map((cloud, i) => (
                        <FadeIn key={cloud.name} delay={i * 0.05}>
                            <motion.div
                                whileHover={{ y: -5, scale: 1.04 }}
                                transition={{ duration: 0.25, ease: 'easeOut' }}
                                className="rounded-2xl border border-gray-100 p-4 text-center cursor-default hover:shadow-md hover:border-sf-sky/40 transition-all duration-300 group"
                                style={{ backgroundColor: cloud.bg }}
                            >
                                <div
                                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mx-auto mb-3 shadow-sm group-hover:scale-110 transition-transform duration-300"
                                    style={{ backgroundColor: `${cloud.color}18` }}
                                >
                                    {cloud.emoji}
                                </div>
                                <p className="text-xs font-bold leading-snug" style={{ color: cloud.color }}>
                                    {cloud.name}
                                </p>
                            </motion.div>
                        </FadeIn>
                    ))}
                </div>

                {/* Additional skills row */}
                <FadeIn delay={0.3} className="mt-12">
                    <div className="bg-gradient-to-r from-sf-navy to-sf-blue rounded-2xl p-8">
                        <p className="text-white/60 text-sm text-center font-medium uppercase tracking-widest mb-6">
                            Deep Technical Capabilities
                        </p>
                        <div className="flex flex-wrap gap-3 justify-center">
                            {[
                                'Apex', 'Lightning Web Components', 'Visualforce', 'Salesforce Flows',
                                'SOQL/SOSL', 'REST/SOAP APIs', 'Platform Events', 'Change Data Capture',
                                'Salesforce DX', 'CI/CD Pipelines', 'Security Review', 'Mobile SDK',
                                'AppExchange ISV', 'Einstein AI', 'Slack Integration',
                            ].map((skill) => (
                                <span
                                    key={skill}
                                    className="text-sm bg-white/10 text-white/90 font-medium px-4 py-1.5 rounded-full border border-white/15 hover:bg-white/20 transition-colors duration-200"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                </FadeIn>
            </div>
        </section>
    );
}
