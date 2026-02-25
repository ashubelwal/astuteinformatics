import FadeIn from '../components/FadeIn';

const placeholders = [
    { name: 'Sarah L.', role: 'VP of Sales Operations', company: 'Global FinTech Corp', initials: 'SL', color: '#0176D3' },
    { name: 'Michael R.', role: 'CIO', company: 'Enterprise Healthcare Group', initials: 'MR', color: '#014486' },
    { name: 'Priya K.', role: 'Director of Digital Transformation', company: 'Retail Innovations Ltd', initials: 'PK', color: '#7C3AED' },
];

export default function Testimonials() {
    return (
        <section id="testimonials" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <FadeIn className="text-center mb-16">
                    <span className="section-tag justify-center">
                        <span className="w-6 h-0.5 bg-sf-blue rounded-full" />
                        Client Voices
                        <span className="w-6 h-0.5 bg-sf-blue rounded-full" />
                    </span>
                    <h2 className="section-heading text-center">
                        What Enterprise Leaders <span className="gradient-text">Are Saying</span>
                    </h2>
                    <p className="section-subheading">
                        Our clients have experienced the difference that architect-led Salesforce delivery can make.
                    </p>
                </FadeIn>

                <div className="grid md:grid-cols-3 gap-6">
                    {placeholders.map((person, i) => (
                        <FadeIn key={person.name} delay={i * 0.1}>
                            <div className="bg-sf-cloud rounded-2xl p-7 border border-gray-100 h-full flex flex-col">
                                {/* Stars */}
                                <div className="flex gap-1 mb-4">
                                    {[...Array(5)].map((_, j) => (
                                        <svg key={j} className="w-4 h-4 text-amber-400 fill-current" viewBox="0 0 24 24">
                                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                        </svg>
                                    ))}
                                </div>

                                {/* Quote placeholder */}
                                <div className="flex-1 mb-5">
                                    <svg className="w-7 h-7 text-sf-blue/20 mb-3" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M11.192 15.757c0-.88-.23-1.618-.69-2.217-.326-.412-.768-.683-1.327-.812-.55-.128-1.07-.137-1.54-.028-.16-.95.1-1.95.76-2.99.66-1.04 1.63-1.82 2.91-2.33l.73 1.16c-1.02.42-1.73 1.01-2.13 1.77-.4.76-.48 1.5-.23 2.22.19-.07.39-.11.6-.12
.78-.01 1.43.24 1.95.75.52.5.78 1.14.78 1.92 0 .78-.27 1.42-.8 1.94-.53.5-1.18.76-1.96.76-.96 0-1.73-.33-2.3-1-.57-.66-.85-1.5-.85-2.5zm7.5 0c0-.88-.23-1.618-.69-2.217-.326-.412-.768-.683-1.327-.812-.55-.128-1.07-.137-1.54-.028-.16-.95.1-1.95.76-2.99.66-1.04 1.63-1.82 2.91-2.33l.73 1.16c-1.02.42-1.73 1.01-2.13 1.77-.4.76-.48 1.5-.23 2.22.19-.07.39-.11.6-.12.78-.01 1.43.24 1.95.75.52.5.78 1.14.78 1.92 0 .78-.27 1.42-.8 1.94-.53.5-1.18.76-1.96.76-.96 0-1.73-.33-2.3-1-.57-.66-.85-1.5-.85-2.5z"/>
                                    </svg>
                                    <p className="text-sf-slate text-sm leading-relaxed italic">
                                        Client testimonial will be featured here. We're currently building our case study library
                                        and will be sharing detailed client success stories in the coming weeks.
                                    </p>
                                </div>

                                {/* Avatar */}
                                <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                                    <div
                                        className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                                        style={{ backgroundColor: person.color }}
                                    >
                                        {person.initials}
                                    </div>
                                    <div>
                                        <p className="font-bold text-sf-navy text-sm">{person.name}</p>
                                        <p className="text-sf-slate-light text-xs">{person.role} · {person.company}</p>
                                    </div>
                                </div>
                            </div>
                        </FadeIn>
                    ))}
                </div>

                {/* Coming soon note */}
                <FadeIn delay={0.3} className="text-center mt-8">
                    <p className="text-sf-slate-light text-sm italic">
                        Real client testimonials are being onboarded. Contact us to become a featured case study partner.
                    </p>
                </FadeIn>
            </div>
        </section>
    );
}
