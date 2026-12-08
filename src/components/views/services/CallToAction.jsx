import { Link } from 'react-router-dom';

export default function CallToAction() {
    return (
        <>
            <section className="max-w-7xl mx-auto px-6 py-16 mb-12">
  <div className="bg-gradient-to-r from-gray-900 to-dark border border-gray-700 rounded-2xl p-10 text-center md:flex md:items-center md:justify-between md:text-left shadow-2xl">
    <div className="md:max-w-2xl">
      <h2 className="text-3xl font-bold text-white mb-4">Need a Custom Security Strategy?</h2>
      <p className="text-gray-400">Every business is unique. Contact our experts to design a tailored cybersecurity plan that fits your specific needs and budget.</p>
    </div>
    <div className="mt-8 md:mt-0 flex-shrink-0">
      <Link to="/contact" className="bg-neon text-darker px-8 py-4 rounded font-bold hover:bg-white transition-colors inline-block shadow-[0_0_15px_rgba(0,255,204,0.4)]">
        Get a Free Quote
      </Link>
    </div>
  </div>
</section>

        </>
    );
}
