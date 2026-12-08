import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="bg-dark border-t border-gray-800 pt-16 pb-8 mt-12">

            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">

                {/* Brand & About */}
                <div className="md:col-span-2">
                    <Link to="/" className="flex items-center gap-2 mb-4">
                        <svg
                            className="w-6 h-6 text-neon"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                            />
                        </svg>

                        <span className="text-xl font-bold tracking-widest text-white">
                            CYBER<span className="text-neon">SEC</span>
                        </span>
                    </Link>

                    <p className="text-gray-400 text-sm max-w-sm">
                        Securing the digital frontier. We provide
                        enterprise-grade cybersecurity solutions to protect
                        your data, infrastructure, and future against modern threats.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">
                        Quick Links
                    </h4>

                    <ul className="space-y-2 text-sm">
                        {[
                            ['Home', '/'],
                            ['About Us', '/about'],
                            ['Services', '/services'],
                            ['Contact', '/contact'],
                            ['Sign In', '/login'],
                            ['Sign Up', '/signup']
                        ].map(([name, path]) => (
                            <li key={path}>
                                <Link
                                    to={path}
                                    className="text-gray-400 hover:text-neon transition-colors"
                                >
                                    {name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Legal */}
                <div>
                    <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">
                        Legal
                    </h4>

                    <ul className="space-y-2 text-sm text-gray-400">
                        <li>Privacy Policy</li>
                        <li>Terms of Service</li>
                        <li>Cookie Policy</li>
                    </ul>
                </div>
            </div>

            {/* Copyright */}
            <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-gray-800 text-center flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-gray-500 text-sm">
                    &copy; 2026 CyberSec. All rights reserved.
                </p>

                <p className="text-gray-500 text-sm">
                    Designed with secure code.
                </p>
            </div>

        </footer>
    );
}