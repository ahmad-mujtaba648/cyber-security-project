import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const links = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Services', path: '/services' },
        { name: 'Contact', path: '/contact' }
    ];

    return (
        <header className="bg-dark border-b border-gray-800 px-6 py-4 sticky top-0 z-50">
            <nav className="max-w-7xl mx-auto flex items-center justify-between">

                <Link to="/" className="flex items-center gap-2 group">
                    <svg
                        className="h-8 w-8 text-neon"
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

                    <span className="text-2xl font-bold tracking-widest text-white">
                        CYBER<span className="text-neon">SEC</span>
                    </span>
                </Link>

                <div className="hidden md:flex items-center gap-8 text-sm font-medium">
                    {links.map(link => (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            end={link.path === '/'}
                            className={({ isActive }) =>
                                isActive
                                    ? 'text-neon border-b-2 border-neon pb-1'
                                    : 'text-gray-400 hover:text-white transition-colors'
                            }
                        >
                            {link.name}
                        </NavLink>
                    ))}
                </div>

                <div className="hidden md:flex items-center gap-6">
                    <Link
                        to="/login"
                        className="text-gray-300 hover:text-neon"
                    >
                        Sign In
                    </Link>

                    <Link
                        to="/contact"
                        className="border border-neon text-neon px-5 py-2 rounded hover:bg-neon hover:text-darker font-semibold transition-all"
                    >
                        Get Secure
                    </Link>
                </div>

                <button
                    type="button"
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="md:hidden text-neon text-3xl"
                    aria-label="Toggle menu"
                    aria-expanded={menuOpen}
                >
                    ☰
                </button>
            </nav>

            {menuOpen && (
                <div className="md:hidden flex flex-col gap-5 pt-6 text-center">
                    {links.map(link => (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            end={link.path === '/'}
                            onClick={() => setMenuOpen(false)}
                            className={({ isActive }) =>
                                isActive
                                    ? 'text-neon'
                                    : 'text-gray-300 hover:text-neon'
                            }
                        >
                            {link.name}
                        </NavLink>
                    ))}

                    <Link
                        to="/login"
                        onClick={() => setMenuOpen(false)}
                    >
                        Sign In
                    </Link>

                    <Link
                        to="/signup"
                        onClick={() => setMenuOpen(false)}
                    >
                        Sign Up
                    </Link>
                </div>
            )}
        </header>
    );
}