import FadeIn from '../components/FadeIn';
import { Link } from 'react-scroll';
import { motion } from 'framer-motion';

export default function CTA() {
    return (
        <section id="cta" className="py-24 relative overflow-hidden">
            {/* Background gradient */}
            <div className="absolute inset-0 bg-sf-gradient" />

            {/* Floating shapes */}
            <motion.div
                className="absolute top-8 left-16 w-64 h-40 rounded-full bg-white/5"
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
                className="absolute bottom-8 right-20 w-48 h-32 rounded-full bg-white/5"
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            />

            {/* Grid overlay */}
            <div className="absolute inset-0 pointer-events-none opacity-5" style={{
                backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
                backgroundSize: '60px 60px',
            }} />

            <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <FadeIn>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-6 font-display">
                        Ready to Transform Your
                        <br />
                        <span className="bg-gradient-to-r from-sf-sky via-white to-sf-sky bg-clip-text text-transparent">
                            Salesforce Ecosystem?
                        </span>
                    </h2>
                    <p className="text-white/70 text-lg mb-10 max-w-xl mx-auto">
                        Whether you're starting a greenfield implementation or modernizing a legacy org,
                        we bring the architecture and expertise to do it right.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to="contact" smooth duration={700} offset={-80}>
                            <button className="btn-primary bg-white !text-sf-blue hover:bg-sf-cloud px-10 py-4 text-base font-bold cursor-pointer rounded-xl shadow-xl hover:shadow-white/30">
                                Get Started Today
                            </button>
                        </Link>
                        <Link to="case-studies" smooth duration={700} offset={-80}>
                            <button className="btn-secondary px-10 py-4 text-base cursor-pointer">
                                View Case Studies
                            </button>
                        </Link>
                    </div>
                </FadeIn>
            </div>
        </section>
    );
}
