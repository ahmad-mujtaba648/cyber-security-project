export default function ContactInfo() {
    const details = [
        ['📧', 'Email Support', 'Send your inquiry using our contact form.'],
        ['📍', 'Location', 'Lahore, Pakistan'],
        ['🛡️', 'Security Support', 'Cybersecurity and technical inquiries']
    ];

    return (
        <section className="max-w-7xl mx-auto px-6 py-10">

            <div className="grid md:grid-cols-3 gap-6">

                {details.map(([icon, title, description]) => (
                    <article
                        key={title}
                        className="bg-dark border border-gray-800 rounded-xl p-6 text-center hover:border-neon"
                    >
                        <div className="text-3xl mb-4">{icon}</div>

                        <h3 className="text-neon font-bold mb-2">
                            {title}
                        </h3>

                        <p className="text-gray-400 text-sm">
                            {description}
                        </p>
                    </article>
                ))}

            </div>
        </section>
    );
}