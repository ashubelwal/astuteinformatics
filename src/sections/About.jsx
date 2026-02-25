import FadeIn from '../components/FadeIn';
import AnimatedCounter from '../components/AnimatedCounter';

const stats = [
    { end: 10, suffix: '+', label: 'Years Salesforce Experience', icon: '🏆' },
    { end: 50, suffix: '+', label: 'Enterprise Projects Delivered', icon: '🚀' },
    { end: 15, suffix: '+', label: 'Salesforce Clouds Implemented', icon: '☁️' },
    { end: 30, suffix: '+', label: 'MuleSoft Integrations Built', icon: '🔗' },
];

const highlights = [
    {
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
            </svg>
        ),
        title: 'Senior Salesforce Architect',
        desc: 'Founded and led by a certified Senior Salesforce Architect with 10+ years of hands-on enterprise implementation experience.',
    },
    {
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
        ),
        title: 'Reusable, Scalable Frameworks',
        desc: 'We engineer solutions using reusable frameworks and architecture patterns that scale as your business grows—no tech debt.',
    },
    {
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
        ),
        title: 'Multi-Cloud & Integration-First',
        desc: 'Deep expertise across 15+ Salesforce Clouds with an integration-first mindset—connecting Salesforce to your entire enterprise ecosystem.',
    },
    {
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
        ),
        title: 'Enterprise Solution Architecture',
        desc: 'From CPQ to Field Service to AppExchange Managed Packages—we design solutions that align with enterprise governance, security, and performance standards.',
    },
];

export default function About() {
    return (
        <section id="about" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left: Content */}
                    <div>
                        <FadeIn>
                            <span className="section-tag">
                                <span className="w-6 h-0.5 bg-sf-blue rounded-full" />
                                About Us
                            </span>
                            <h2 className="section-heading mb-6">
                                Built by Architects,
                                <br />
                                <span className="gradient-text">Delivered for Enterprise</span>
                            </h2>
                            <p className="text-sf-slate text-lg leading-relaxed mb-6">
                                Astute Informatics was founded on a singular belief: great Salesforce outcomes start with
                                great architecture. Our practice is led by a <strong className="text-sf-navy">Senior Salesforce Architect</strong> with
                                over a decade of experience designing and delivering scalable, enterprise-grade Salesforce
                                ecosystems for organizations across industries.
                            </p>
                            <p className="text-sf-slate text-lg leading-relaxed mb-8">
                                We don't just implement—we architect. Every engagement begins with a deep understanding of
                                your business model, integration landscape, and long-term technology roadmap, ensuring every
                                solution is built to last, not just to launch.
                            </p>
                        </FadeIn>

                        <div className="grid sm:grid-cols-2 gap-4">
                            {highlights.map((h, i) => (
                                <FadeIn key={h.title} delay={i * 0.1}>
                                    <div className="flex gap-3 p-4 rounded-xl hover:bg-sf-cloud-dark transition-colors duration-300 group">
                                        <div className="text-sf-blue mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                                            {h.icon}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-sf-navy text-sm mb-1">{h.title}</h4>
                                            <p className="text-sf-slate-light text-xs leading-relaxed">{h.desc}</p>
                                        </div>
                                    </div>
                                </FadeIn>
                            ))}
                        </div>
                    </div>

                    {/* Right: Stats */}
                    <FadeIn direction="left">
                        <div className="relative">
                            {/* Background card */}
                            <div className="absolute inset-0 bg-sf-gradient rounded-3xl opacity-5 blur-2xl" />
                            <div className="relative bg-gradient-to-br from-sf-cloud to-white rounded-3xl p-8 border border-sf-cloud-dark shadow-xl">
                                <div className="grid grid-cols-2 gap-6">
                                    {stats.map((stat, i) => (
                                        <FadeIn key={stat.label} delay={0.1 + i * 0.1}>
                                            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                                                <div className="text-3xl mb-2">{stat.icon}</div>
                                                <div className="text-4xl font-extrabold text-sf-blue font-display">
                                                    <AnimatedCounter end={stat.end} suffix={stat.suffix} />
                                                </div>
                                                <div className="text-sf-slate text-xs mt-2 leading-snug">{stat.label}</div>
                                            </div>
                                        </FadeIn>
                                    ))}
                                </div>

                                {/* Trust badges */}
                                <div className="mt-6 pt-6 border-t border-gray-100">
                                    <p className="text-center text-sf-slate-light text-xs font-medium mb-4 uppercase tracking-wider">Specialized Expertise</p>
                                    <div className="flex flex-wrap gap-2 justify-center">
                                        {['Sales Cloud', 'Service Cloud', 'MuleSoft', 'Tableau', 'Experience Cloud', 'CPQ', 'Field Service', 'LWC/Apex'].map((tag) => (
                                            <span key={tag} className="text-xs bg-sf-cloud-dark text-sf-blue font-semibold px-3 py-1 rounded-full">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </FadeIn>
                </div>
            </div>
        </section>
    );
}
