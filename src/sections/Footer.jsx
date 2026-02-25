import { Link } from 'react-scroll';

const footerLinks = {
    Services: [
        'Salesforce Consulting',
        'Managed Package Dev',
        'MuleSoft Integration',
        'Tableau Analytics',
        'SF Automation & QA',
        'Mobile Solutions',
    ],
    'Salesforce Clouds': [
        'Sales Cloud',
        'Service Cloud',
        'Experience Cloud',
        'Field Service',
        'Marketing Cloud',
        'CPQ',
    ],
    Company: [
        { label: 'About', to: 'about' },
        { label: 'Services', to: 'services' },
        { label: 'Case Studies', to: 'case-studies' },
        { label: 'Industries', to: 'industries' },
        { label: 'Contact', to: 'contact' },
    ],
};

export default function Footer() {
    return (
        <footer className="bg-sf-navy-deep text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
                    {/* Brand */}
                    <div className="col-span-2 md:col-span-1">
                        <div className="mb-4">
                            <img
                                src="/logo.png"
                                alt="Astute Informatics"
                                className="h-[73px] w-[145px] object-contain"
                            />
                        </div>
                        <p className="text-white/50 text-sm leading-relaxed mb-4">
                            Astute Informatics is a specialist Salesforce consulting firm delivering
                            architect-led implementations, integrations, and managed solutions for
                            enterprise clients across industries.
                        </p>
                        <p className="text-white/30 text-xs">
                            Headquartered remotely with a global delivery model, we bring
                            enterprise-grade expertise and hands-on execution to every engagement.
                        </p>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="font-bold text-white/90 mb-4 text-sm uppercase tracking-wider">Services</h4>
                        <ul className="space-y-2.5">
                            {footerLinks.Services.map((item) => (
                                <li key={item}>
                                    <span className="text-white/50 hover:text-sf-sky text-sm transition-colors duration-200 cursor-default">
                                        {item}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Clouds */}
                    <div>
                        <h4 className="font-bold text-white/90 mb-4 text-sm uppercase tracking-wider">Salesforce Clouds</h4>
                        <ul className="space-y-2.5">
                            {footerLinks['Salesforce Clouds'].map((item) => (
                                <li key={item}>
                                    <span className="text-white/50 hover:text-sf-sky text-sm transition-colors duration-200 cursor-default">
                                        {item}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="font-bold text-white/90 mb-4 text-sm uppercase tracking-wider">Company</h4>
                        <ul className="space-y-2.5">
                            {footerLinks.Company.map((item) => (
                                <li key={item.label}>
                                    <Link
                                        to={item.to}
                                        smooth
                                        duration={700}
                                        offset={-80}
                                        className="text-white/50 hover:text-sf-sky text-sm transition-colors duration-200 cursor-pointer"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-white/30 text-sm">
                        © {new Date().getFullYear()} Astute Informatics. All rights reserved.
                    </p>
                    <div className="flex items-center gap-4">
                        <span className="text-white/20 text-xs">Astute Informatics is an independent consulting firm. Salesforce® and related marks are trademarks of Salesforce, Inc.</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="text-white/40 text-xs">Available for new engagements</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
