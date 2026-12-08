import { useState, useEffect } from 'react';
import axios from 'axios';
import BulletinModal from './BulletinModal';

const cyberThreats = [
    {
        title: 'Remote Code Execution Vulnerability',
        desc: 'Review security updates and patch affected software.',
        severity: 'CRITICAL'
    },
    {
        title: 'DNS Spoofing Alert',
        desc: 'Review DNS security settings and monitor unusual activity.',
        severity: 'HIGH'
    },
    {
        title: 'Privilege Escalation Vulnerability',
        desc: 'Review user permissions and install security updates.',
        severity: 'CRITICAL'
    },
    {
        title: 'DDoS Security Alert',
        desc: 'Monitor unusual network traffic and service availability.',
        severity: 'HIGH'
    },
    {
        title: 'Spear-Phishing Campaign',
        desc: 'Review suspicious emails and report unauthorized access.',
        severity: 'MEDIUM'
    },
    {
        title: 'Ransomware Security Alert',
        desc: 'Review endpoint protection and verify secure backups.',
        severity: 'CRITICAL'
    }
];

const colors = {
    CRITICAL: 'text-red-400 bg-red-950 border-red-700',
    HIGH: 'text-orange-400 bg-orange-950 border-orange-700',
    MEDIUM: 'text-yellow-400 bg-yellow-950 border-yellow-700'
};

export default function ThreatFeed() {
    const [bulletins, setBulletins] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [selected, setSelected] = useState(null);

    async function fetchBulletins() {
        setLoading(true);
        setError('');

        try {
            const response = await axios.get(
                'https://jsonplaceholder.typicode.com/posts?_limit=6'
            );

            const data = response.data.map((post, index) => ({
                ...cyberThreats[index],
                id: post.id,
                code: `DEMO-2026-${post.id}`,
                node: post.userId
            }));

            setBulletins(data);

        } catch {
            setError('Unable to load security bulletins.');
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchBulletins();
    }, []);

    return (
        <section className="max-w-7xl mx-auto px-6 py-20 border-t border-gray-800">

            <div className="text-center mb-12">

                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    Cyber Threat <span className="text-neon">Intelligence</span>
                </h2>

                <p className="text-gray-400">
                    Demonstration security bulletins loaded using Axios API.
                </p>

                <button
                    onClick={fetchBulletins}
                    disabled={loading}
                    className="mt-5 border border-neon text-neon px-5 py-2 rounded hover:bg-neon hover:text-darker disabled:opacity-50"
                >
                    Refresh Feed
                </button>

            </div>

            {loading && (
                <p className="text-neon text-center animate-pulse">
                    Loading security bulletins...
                </p>
            )}

            {error && (
                <p className="text-red-400 text-center">
                    {error}
                </p>
            )}

            {!loading && !error && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                    {bulletins.map(item => (
                        <article
                            key={item.id}
                            className="bg-dark border border-gray-800 rounded-lg p-6 hover:border-neon transition-all flex flex-col justify-between"
                        >

                            <div>
                                <div className="flex justify-between items-center gap-2 mb-4">

                                    <span className="text-neon text-xs font-mono">
                                        {item.code}
                                    </span>

                                    <span className={`text-xs px-2 py-1 border rounded ${colors[item.severity]}`}>
                                        {item.severity}
                                    </span>

                                </div>

                                <h3 className="text-lg font-bold mb-3">
                                    {item.title}
                                </h3>

                                <p className="text-gray-400 text-sm">
                                    {item.desc}
                                </p>
                            </div>

                            <div className="mt-6 pt-4 border-t border-gray-800 flex justify-between items-center gap-2">

                                <span className="text-gray-500 text-xs">
                                    SecOps Node #{item.node}
                                </span>

                                <button
                                    onClick={() => setSelected(item)}
                                    className="text-neon text-sm hover:underline"
                                >
                                    Read Advisory →
                                </button>

                            </div>
                        </article>
                    ))}

                </div>
            )}

            <BulletinModal
                bulletin={selected}
                onClose={() => setSelected(null)}
            />

        </section>
    );
}