export default function AnalystProfile() {
    return (
        <section className="max-w-7xl mx-auto px-6 pt-10">
            <div className="bg-dark/80 border border-neon/30 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-[0_0_20px_rgba(0,255,204,0.1)]">

                <div className="flex items-center gap-3">

                    <div className="w-12 h-12 rounded-full bg-neon/20 border border-neon flex items-center justify-center text-neon font-bold text-lg">
                        AM
                    </div>

                    <div>
                        <h4 className="text-white font-bold">
                            Ahmad Mujtaba
                        </h4>

                        <p className="text-neon text-xs font-mono">
                            Lead Security Analyst
                        </p>
                    </div>
                </div>

                <div className="text-xs text-gray-400 font-mono bg-darker px-3 py-1.5 rounded border border-gray-800">
                    STATUS:
                    <span className="text-neon font-bold">
                        {' '}DEMO DASHBOARD
                    </span>
                </div>
            </div>
        </section>
    );
}