export default function ContactForm() {
    return (
        <section className="max-w-4xl mx-auto px-6 py-12">

            <div className="bg-dark border border-gray-800 rounded-xl p-8">

                <h2 className="text-2xl font-bold mb-6">
                    Send Us a <span className="text-neon">Message</span>
                </h2>

                <form
                    action="https://formspree.io/f/xwlpdyyd"
                    method="POST"
                    className="space-y-6"
                >
                    <div className="grid md:grid-cols-2 gap-6">

                        <div>
                            <label className="block text-gray-400 mb-2">
                                First Name
                            </label>
                            <input
                                name="firstName"
                                required
                                className="w-full bg-darker border border-gray-700 rounded p-3"
                            />
                        </div>

                        <div>
                            <label className="block text-gray-400 mb-2">
                                Last Name
                            </label>
                            <input
                                name="lastName"
                                required
                                className="w-full bg-darker border border-gray-700 rounded p-3"
                            />
                        </div>

                    </div>

                    <div>
                        <label className="block text-gray-400 mb-2">
                            Email Address
                        </label>
                        <input
                            type="email"
                            name="email"
                            required
                            className="w-full bg-darker border border-gray-700 rounded p-3"
                        />
                    </div>

                    <div>
                        <label className="block text-gray-400 mb-2">
                            Message
                        </label>
                        <textarea
                            name="message"
                            rows={5}
                            required
                            className="w-full bg-darker border border-gray-700 rounded p-3"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-neon text-darker font-bold py-3 rounded hover:bg-white"
                    >
                        Send Message
                    </button>

                </form>
            </div>
        </section>
    );
}