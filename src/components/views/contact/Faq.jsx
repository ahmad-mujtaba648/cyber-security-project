export default function Faq() {
    const questions = [
        {
            question: 'What services do you offer?',
            answer: 'Our project showcases network security, cloud security, incident response and data protection services.'
        },
        {
            question: 'How can I request a security consultation?',
            answer: 'Fill out the contact form with your requirements.'
        },
        {
            question: 'How can I contact your team?',
            answer: 'You can send a message using the contact form above.'
        }
    ];

    return (
        <section className="max-w-4xl mx-auto px-6 py-16">

            <h2 className="text-3xl font-bold text-center mb-8">
                Frequently Asked <span className="text-neon">Questions</span>
            </h2>

            <div className="space-y-4">

                {questions.map(item => (
                    <details
                        key={item.question}
                        className="bg-dark border border-gray-800 rounded-lg p-5"
                    >
                        <summary className="cursor-pointer font-semibold hover:text-neon">
                            {item.question}
                        </summary>

                        <p className="text-gray-400 mt-4">
                            {item.answer}
                        </p>
                    </details>
                ))}

            </div>
        </section>
    );
}