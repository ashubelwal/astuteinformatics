import { useState, useEffect } from 'react';
import { Link } from 'react-scroll';

const navLinks = [
    { label: 'About', to: 'about' },
    { label: 'Services', to: 'services' },
    { label: 'Expertise', to: 'expertise' },
    { label: 'Case Studies', to: 'case-studies' },
    { label: 'Industries', to: 'industries' },
    { label: 'Contact', to: 'contact' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                ? 'bg-white/95 backdrop-blur-md shadow-lg shadow-sf-navy/5 py-3'
                : 'bg-transparent py-5'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
                {/* Logo — both images stacked; opacity cross-fades between them */}
                <Link to="hero" smooth duration={600} className="cursor-pointer group">
                    <div className="relative h-[133px] w-[280px] group-hover:scale-105 transition-transform duration-300">
                        {/* Light logo — shown on dark hero (not scrolled) */}
                        <img
                            src="/logo.png"
                            alt="Astute Informatics"
                            className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-300 ${scrolled ? 'opacity-0' : 'opacity-100'}`}
                        />
                        {/* Dark logo — shown on white navbar (scrolled) */}
                        {/* p-5 compensates for logo.png's built-in whitespace — keeps both logos visually the same size */}
                        <img
                            src="/logo-dark.png"
                            alt=""
                            aria-hidden="true"
                            className={`absolute inset-0 h-full w-full object-contain p-5 transition-opacity duration-300 ${scrolled ? 'opacity-100' : 'opacity-0'}`}
                        />
                    </div>
                </Link>

                {/* Desktop Links */}
                <div className="hidden lg:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.to}
                            to={link.to}
                            smooth
                            duration={600}
                            offset={-80}
                            className={`text-sm font-semibold cursor-pointer transition-all duration-300 hover:text-sf-blue relative group ${scrolled ? 'text-sf-slate' : 'text-white/90 hover:text-white'
                                }`}
                        >
                            {link.label}
                            <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-sf-blue group-hover:w-full transition-all duration-300 rounded-full" />
                        </Link>
                    ))}
                </div>

                {/* CTA */}
                <div className="hidden lg:flex items-center gap-3">
                    <Link
                        to="contact"
                        smooth
                        duration={600}
                        offset={-80}
                        className="btn-primary text-sm cursor-pointer"
                    >
                        Book Consultation
                    </Link>
                </div>

                {/* Mobile Hamburger */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className={`lg:hidden p-2 rounded-lg transition-colors duration-300 ${scrolled ? 'text-sf-navy' : 'text-white'}`}
                    aria-label="Toggle menu"
                >
                    <div className="w-6 h-5 flex flex-col justify-between">
                        <span className={`block h-0.5 rounded-full transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''} ${scrolled ? 'bg-sf-navy' : 'bg-white'}`} />
                        <span className={`block h-0.5 rounded-full transition-all duration-300 ${menuOpen ? 'opacity-0' : ''} ${scrolled ? 'bg-sf-navy' : 'bg-white'}`} />
                        <span className={`block h-0.5 rounded-full transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''} ${scrolled ? 'bg-sf-navy' : 'bg-white'}`} />
                    </div>
                </button>
            </div>

            {/* Mobile Menu */}
            <div
                className={`lg:hidden transition-all duration-500 overflow-hidden ${menuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
                    }`}
            >
                <div className="bg-white/95 backdrop-blur-md border-t border-gray-100 px-4 py-4 flex flex-col gap-1">
                    {navLinks.map((link) => (
                        <Link
                            key={link.to}
                            to={link.to}
                            smooth
                            duration={600}
                            offset={-80}
                            onClick={() => setMenuOpen(false)}
                            className="text-sf-slate hover:text-sf-blue font-semibold py-3 px-4 rounded-xl hover:bg-sf-cloud-dark cursor-pointer transition-all duration-300 text-sm"
                        >
                            {link.label}
                        </Link>
                    ))}
                    <Link
                        to="contact"
                        smooth
                        duration={600}
                        offset={-80}
                        onClick={() => setMenuOpen(false)}
                        className="btn-primary text-sm text-center mt-2 cursor-pointer"
                    >
                        Book Consultation
                    </Link>
                </div>
            </div>
        </nav>
    );
}
