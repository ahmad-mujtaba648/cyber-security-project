
export default function Stats() {
    return (
        <>
            <section className="max-w-7xl mx-auto px-6 py-10 mb-20">
  <div className="text-center mb-16">
    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Security <span className="text-neon">Experts</span></h2>
    <p className="text-gray-400 max-w-2xl mx-auto">Meet the elite team of ethical hackers and security analysts protecting your business infrastructure.</p>
  </div>
  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
    {/* Team Member 1 (Article & Figure mapping) */}
    <article className="bg-gray-900 border border-gray-800 rounded-lg p-6 text-center hover:border-neon transition-all duration-300 hover:-translate-y-2 group">
      <figure className="w-24 h-24 mx-auto bg-gray-800 rounded-full flex items-center justify-center mb-4 border-2 border-transparent group-hover:border-neon transition-all overflow-hidden">
        <img src="/images/mujtaba.jpeg" alt="Ahmad mujtaba" className="w-full h-full object-cover" />
      </figure>
      <h3 className="text-xl font-bold text-white mb-1">Ahmad mujtaba</h3>
      <p className="text-neon text-sm font-medium mb-3">Lead Penetration Tester</p>
      <p className="text-gray-400 text-sm">Offensive security expert with 10+ years of finding critical vulnerabilities.</p>
    </article>
    {/* Team Member 2 */}
    <article className="bg-gray-900 border border-gray-800 rounded-lg p-6 text-center hover:border-neon transition-all duration-300 hover:-translate-y-2 group">
      <figure className="w-24 h-24 mx-auto bg-gray-800 rounded-full flex items-center justify-center mb-4 border-2 border-transparent group-hover:border-neon transition-all overflow-hidden">
        <img src="/images/afeef.png" alt="Afeef-ul-hussain" className="w-full h-full object-cover" />
      </figure>
      <h3 className="text-xl font-bold text-white mb-1">Afeef-ul-hussain</h3>
      <p className="text-neon text-sm font-medium mb-3">Chief Information Security Officer</p>
      <p className="text-gray-400 text-sm">Strategic leader in risk management, compliance, and enterprise defense.</p>
    </article>
    {/* Team Member 3 */}
    <article className="bg-gray-900 border border-gray-800 rounded-lg p-6 text-center hover:border-neon transition-all duration-300 hover:-translate-y-2 group">
      <figure className="w-24 h-24 mx-auto bg-gray-800 rounded-full flex items-center justify-center mb-4 border-2 border-transparent group-hover:border-neon transition-all">
        <svg className="w-12 h-12 text-gray-500 group-hover:text-neon transition-colors" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" /></svg>
      </figure>
      <h3 className="text-xl font-bold text-white mb-1">Dr.Irfan</h3>
      <p className="text-neon text-sm font-medium mb-3">Cloud Security Architect</p>
      <p className="text-gray-400 text-sm">Specializes in securing AWS and Azure infrastructure with zero-trust models.</p>
    </article>
  </div>
</section>

        </>
    );
}
