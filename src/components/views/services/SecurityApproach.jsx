
export default function SecurityApproach() {
    return (
        <>
            <section className="max-w-7xl mx-auto px-6 pb-20">
  <div className="text-center mb-16">
    <h2 className="text-3xl font-bold text-white mb-4">Our Security <span className="text-neon">Approach</span></h2>
    <p className="text-gray-400 max-w-2xl mx-auto">A proven 4-step methodology to ensure your business remains impenetrable.</p>
  </div>
  <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
    {/* Connecting line for desktop */}
    <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-800 -z-10 -translate-y-1/2" />
    {/* Step 1 */}
    <article className="text-center group">
      <div className="w-16 h-16 mx-auto bg-darker border-2 border-neon text-neon rounded-full flex items-center justify-center text-xl font-bold mb-4 shadow-[0_0_15px_rgba(0,255,204,0.3)] group-hover:scale-110 transition-transform">1</div>
      <h4 className="text-lg font-bold text-white mb-2">Audit &amp; Discovery</h4>
      <p className="text-gray-400 text-sm">We analyze your current infrastructure to find critical vulnerabilities.</p>
    </article>
    {/* Step 2 */}
    <article className="text-center group">
      <div className="w-16 h-16 mx-auto bg-darker border-2 border-gray-600 text-white rounded-full flex items-center justify-center text-xl font-bold mb-4 group-hover:border-neon group-hover:text-neon transition-colors">2</div>
      <h4 className="text-lg font-bold text-white mb-2">Strategy Plan</h4>
      <p className="text-gray-400 text-sm">Customizing a defense architecture tailored specifically to your needs.</p>
    </article>
    {/* Step 3 */}
    <article className="text-center group">
      <div className="w-16 h-16 mx-auto bg-darker border-2 border-gray-600 text-white rounded-full flex items-center justify-center text-xl font-bold mb-4 group-hover:border-neon group-hover:text-neon transition-colors">3</div>
      <h4 className="text-lg font-bold text-white mb-2">Implementation</h4>
      <p className="text-gray-400 text-sm">Deploying advanced firewalls, encryption, and endpoint protection.</p>
    </article>
    {/* Step 4 */}
    <article className="text-center group">
      <div className="w-16 h-16 mx-auto bg-darker border-2 border-gray-600 text-white rounded-full flex items-center justify-center text-xl font-bold mb-4 group-hover:border-neon group-hover:text-neon transition-colors">4</div>
      <h4 className="text-lg font-bold text-white mb-2">24/7 Monitoring</h4>
      <p className="text-gray-400 text-sm">Continuous active tracking to neutralize threats in real-time.</p>
    </article>
  </div>
</section>

        </>
    );
}
