import { Link } from 'react-router-dom';

export default function ServicesGrid() {
    return (
        <>
            <section className="max-w-7xl mx-auto px-6 pb-20">
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
    {/* Service 1: Pen Testing */}
    <article className="bg-dark border border-gray-800 p-8 rounded-lg hover:border-neon transition-colors group">
      <div className="w-12 h-12 bg-gray-900 rounded flex items-center justify-center mb-6 group-hover:bg-teal-900 transition-colors">
        <svg className="w-6 h-6 text-neon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" /></svg>
      </div>
      <h3 className="text-xl font-bold text-white mb-3">Penetration Testing</h3>
      <p className="text-gray-400 text-sm mb-6">We simulate real-world cyber attacks on your network and applications to identify vulnerabilities before hackers do.</p>
      <Link to="/contact" className="text-neon text-sm font-semibold hover:underline">Request Audit →</Link>
    </article>
    {/* Service 2: Incident Response */}
    <article className="bg-dark border border-gray-800 p-8 rounded-lg hover:border-neon transition-colors group">
      <div className="w-12 h-12 bg-gray-900 rounded flex items-center justify-center mb-6 group-hover:bg-teal-900 transition-colors">
        <svg className="w-6 h-6 text-neon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
      </div>
      <h3 className="text-xl font-bold text-white mb-3">Incident Response</h3>
      <p className="text-gray-400 text-sm mb-6">24/7 rapid response team ready to contain, eradicate, and recover your systems during an active cyber attack.</p>
      <Link to="/contact" className="text-neon text-sm font-semibold hover:underline">Get Support →</Link>
    </article>
    {/* Service 3: Security Training */}
    <article className="bg-dark border border-gray-800 p-8 rounded-lg hover:border-neon transition-colors group">
      <div className="w-12 h-12 bg-gray-900 rounded flex items-center justify-center mb-6 group-hover:bg-teal-900 transition-colors">
        <svg className="w-6 h-6 text-neon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
      </div>
      <h3 className="text-xl font-bold text-white mb-3">Employee Training</h3>
      <p className="text-gray-400 text-sm mb-6">Turn your workforce into a human firewall. We offer comprehensive phishing simulations and awareness training.</p>
      <Link to="/contact" className="text-neon text-sm font-semibold hover:underline">Learn More →</Link>
    </article>
    {/* Service 4: Endpoint Protection */}
    <article className="bg-dark border border-gray-800 p-8 rounded-lg hover:border-neon transition-colors group">
      <div className="w-12 h-12 bg-gray-900 rounded flex items-center justify-center mb-6 group-hover:bg-teal-900 transition-colors">
        <svg className="w-6 h-6 text-neon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
      </div>
      <h3 className="text-xl font-bold text-white mb-3">Endpoint Protection</h3>
      <p className="text-gray-400 text-sm mb-6">Advanced malware and ransomware protection for all laptops, servers, and mobile devices across your organization.</p>
      <Link to="/contact" className="text-neon text-sm font-semibold hover:underline">View Details →</Link>
    </article>
    {/* Service 5: Network Monitoring */}
    <article className="bg-dark border border-gray-800 p-8 rounded-lg hover:border-neon transition-colors group">
      <div className="w-12 h-12 bg-gray-900 rounded flex items-center justify-center mb-6 group-hover:bg-teal-900 transition-colors">
        <svg className="w-6 h-6 text-neon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
      </div>
      <h3 className="text-xl font-bold text-white mb-3">24/7 SOC Monitoring</h3>
      <p className="text-gray-400 text-sm mb-6">Continuous network monitoring by our Security Operations Center to detect and block suspicious activities in real-time.</p>
      <Link to="/contact" className="text-neon text-sm font-semibold hover:underline">Learn More →</Link>
    </article>
    {/* Service 6: Data Encryption */}
    <article className="bg-dark border border-gray-800 p-8 rounded-lg hover:border-neon transition-colors group">
      <div className="w-12 h-12 bg-gray-900 rounded flex items-center justify-center mb-6 group-hover:bg-teal-900 transition-colors">
        <svg className="w-6 h-6 text-neon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
      </div>
      <h3 className="text-xl font-bold text-white mb-3">Data Encryption</h3>
      <p className="text-gray-400 text-sm mb-6">Military-grade encryption services for data at rest and in transit, ensuring compliance with global privacy laws.</p>
      <Link to="/contact" className="text-neon text-sm font-semibold hover:underline">View Details →</Link>
    </article>
  </div>
</section>

        </>
    );
}
