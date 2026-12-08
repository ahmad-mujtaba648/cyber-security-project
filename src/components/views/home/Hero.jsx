import { Link } from 'react-router-dom';

export default function Hero() {
    return (
        <section className="relative max-w-7xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center gap-12 overflow-hidden">

            <div className="absolute top-20 left-10 w-72 h-72 bg-neon rounded-full mix-blend-multiply blur-[128px] opacity-20 pointer-events-none"></div>

            <div className="flex-1 space-y-6 z-10">

                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-900 border border-gray-700 text-neon text-xs font-semibold uppercase tracking-wider">
                    <span className="w-2 h-2 rounded-full bg-neon animate-pulse"></span>
                    System Secure
                </div>

                <h1 className="text-5xl md:text-6xl font-black text-white leading-tight">
                    Next-Gen <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon to-blue-500">
                        Cyber Defense
                    </span>
                </h1>

                <p className="text-gray-400 text-lg max-w-lg">
                    Protect your digital infrastructure with advanced threat detection,
                    real-time monitoring, and military-grade encryption.
                </p>

                <div className="flex flex-wrap gap-4 pt-4">

                    <a href="#incident-manager" className="bg-neon text-darker px-8 py-3 rounded font-bold hover:bg-white transition-colors shadow-[0_0_15px_rgba(0,255,204,0.4)]">
                        View Incident Logs
                    </a>

                    <Link to="/services" className="border border-gray-600 text-white px-8 py-3 rounded font-bold hover:border-neon hover:text-neon transition-colors">
                        Explore Services
                    </Link>

                </div>
            </div>

            <div className="flex-1 w-full z-10">
                <div className="bg-gray-900 rounded-lg border border-gray-800 shadow-2xl overflow-hidden hover:-translate-y-2 transition-transform duration-500">

                    <div className="bg-gray-800 px-4 py-2 flex items-center gap-2 border-b border-gray-700">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>

                        <span className="ml-2 text-xs text-gray-400 font-mono">
                            root@cybersec:~
                        </span>
                    </div>

                    <div className="p-6 font-mono text-sm text-gray-300 space-y-3 h-72">
                        <p className="text-neon">$ security_dashboard</p>
                        <p className="text-gray-500">Demo security monitoring...</p>
                        <p>&gt; [OK] Firewall integrity verified</p>
                        <p>&gt; [OK] Encryption status checked</p>
                        <p className="text-yellow-400">
                            &gt; [WARN] Sample security alert
                        </p>
                        <p className="text-white mt-4">
                            System Status: <span className="text-neon font-bold">DEMO MODE</span>
                        </p>
                        <p className="text-neon border-r-8 border-neon inline-block animate-pulse">_</p>
                    </div>

                </div>
            </div>
        </section>
    );
}