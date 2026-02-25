import { Link } from 'react-scroll';
import { motion } from 'framer-motion';

function CloudShape({ size, top, left, right, delay, opacity = 0.12 }) {
    return (
        <motion.div
            className="absolute rounded-full pointer-events-none"
            style={{
                width: size,
                height: size * 0.6,
                top,
                left,
                right,
                background: `rgba(255,255,255,${opacity})`,
                filter: 'blur(2px)',
            }}
            animate={{ y: [0, -18, 0] }}
            transition={{ duration: 7 + delay, repeat: Infinity, ease: 'easeInOut', delay }}
        />
    );
}

export default function Hero() {
    return (
        <section
            id="hero"
            className="relative min-h-screen flex items-center overflow-hidden bg-sf-gradient"
        >
            {/* Animated cloud background shapes */}
            <CloudShape size={320} top="8%" left="5%" delay={0} opacity={0.1} />
            <CloudShape size={200} top="20%" right="10%" delay={1.5} opacity={0.08} />
            <CloudShape size={450} top="60%" left="-5%" delay={2.5} opacity={0.07} />
            <CloudShape size={280} top="70%" right="5%" delay={0.8} opacity={0.1} />
            <CloudShape size={150} top="40%" left="45%" delay={3.2} opacity={0.06} />

            {/* Radial glow overlay */}
            <div className="absolute inset-0 pointer-events-none" style={{
                background: 'radial-gradient(ellipse 80% 60% at 50% 30%, rgba(27,150,255,0.15) 0%, transparent 70%)',
            }} />

            {/* Grid pattern */}
            <div className="absolute inset-0 pointer-events-none opacity-5" style={{
                backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
                backgroundSize: '60px 60px',
            }} />

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 text-center">
                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-sm font-semibold rounded-full px-5 py-2 mb-8"
                >
                    <span className="w-2 h-2 rounded-full bg-sf-sky animate-pulse-soft" />
                    Salesforce-First Consulting Firm · 10+ Years Enterprise Experience
                </motion.div>

                {/* Headline */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.75, delay: 0.35 }}
                    className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-white leading-tight tracking-tight mb-6 font-display"
                >
                    Salesforce-Driven
                    <br />
                    <span className="bg-gradient-to-r from-sf-sky via-white to-sf-sky-light bg-clip-text text-transparent">
                        Digital Transformation
                    </span>
                </motion.h1>

                {/* Subheading */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.5 }}
                    className="text-lg sm:text-xl text-white/75 max-w-2xl mx-auto mb-12 leading-relaxed"
                >
                    Consulting, Integration &amp; Managed Product Engineering — built on a decade of
                    enterprise Salesforce architecture across 15+ Clouds and platforms.
                </motion.p>

                {/* CTAs */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.65 }}
                    className="flex flex-col sm:flex-row gap-4 justify-center"
                >
                    <Link to="contact" smooth duration={700} offset={-80}>
                        <button className="btn-primary bg-white !text-sf-blue hover:bg-sf-cloud text-base px-8 py-4 rounded-xl font-bold cursor-pointer shadow-xl hover:shadow-white/30">
                            Book Free Consultation
                        </button>
                    </Link>
                    <Link to="contact" smooth duration={700} offset={-80}>
                        <button className="btn-secondary text-base px-8 py-4 rounded-xl font-bold cursor-pointer">
                            Talk to a Salesforce Expert
                        </button>
                    </Link>
                </motion.div>

                {/* Stat bar */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.85 }}
                    className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10 rounded-2xl overflow-hidden border border-white/15"
                >
                    {[
                        { value: '10+', label: 'Years Salesforce Experience' },
                        { value: '15+', label: 'Salesforce Clouds Mastered' },
                        { value: '50+', label: 'Enterprise Projects Delivered' },
                        { value: '100%', label: 'Architect-Led Delivery' },
                    ].map((stat) => (
                        <div key={stat.label} className="bg-white/5 backdrop-blur-xs px-6 py-6 text-center hover:bg-white/10 transition-colors duration-300">
                            <div className="text-3xl font-extrabold text-white font-display">{stat.value}</div>
                            <div className="text-white/60 text-sm mt-1">{stat.label}</div>
                        </div>
                    ))}
                </motion.div>
            </div>

            {/* Bottom wave */}
            <div className="absolute bottom-0 left-0 right-0">
                <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-16 md:h-20">
                    <path d="M0,80 L0,40 Q360,0 720,40 Q1080,80 1440,40 L1440,80 Z" fill="white" />
                </svg>
            </div>
        </section>
    );
}
