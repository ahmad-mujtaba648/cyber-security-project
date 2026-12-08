export default function Features() {
    const features = [
        {
            title: 'Threat Detection',
            icon: '🛡️',
            description: 'AI-powered monitoring systems that identify and neutralize threats before they breach your network.'
        },
        {
            title: 'Cloud Security',
            icon: '☁️',
            description: 'Complete protection for your cloud infrastructure, ensuring data privacy and regulatory compliance.'
        },
        {
            title: 'Zero Trust Access',
            icon: '🔒',
            description: 'Strict identity verification for every person and device attempting to access resources on a private network.'
        }
    ];

    return (
        <section className="max-w-7xl mx-auto px-6 py-20">

            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    Core <span className="text-neon">Capabilities</span>
                </h2>

                <p className="text-gray-400 max-w-2xl mx-auto">
                    Enterprise-grade security solutions designed to detect,
                    prevent, and respond to modern cyber threats.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {features.map(feature => (
                    <article
                        key={feature.title}
                        className="bg-gray-900 border border-gray-800 rounded-lg p-8 hover:border-neon transition-all duration-300 hover:-translate-y-2 group"
                    >
                        <div className="w-14 h-14 bg-gray-800 rounded-lg flex items-center justify-center mb-6 text-3xl">
                            {feature.icon}
                        </div>

                        <h3 className="text-xl font-bold mb-3 group-hover:text-neon">
                            {feature.title}
                        </h3>

                        <p className="text-gray-400 text-sm">
                            {feature.description}
                        </p>
                    </article>
                ))}
            </div>
        </section>
    );
}