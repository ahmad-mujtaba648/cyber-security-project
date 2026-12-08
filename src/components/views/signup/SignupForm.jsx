import { Link } from 'react-router-dom';

export default function SignupForm() {
    return (
        <>
            <div>
  <section className="max-w-lg w-full">
    <article className="bg-dark border border-gray-800 rounded-xl p-8 shadow-[0_0_40px_rgba(0,0,0,0.8)] relative overflow-hidden backdrop-blur-sm bg-opacity-90">
      {/* Glowing corner effect */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-neon opacity-20 blur-3xl rounded-full" />
      <div className="text-center mb-8 relative z-10">
        <h1 className="text-3xl font-bold text-white mb-2">Create Account</h1>
        <p className="text-gray-400 text-sm">Join us to secure your enterprise infrastructure.</p>
      </div>
      <form className="space-y-5 relative z-10" onSubmit={e => { e.preventDefault(); alert('Demo form only. Authentication is not connected.'); }}>
        {/* Name Inputs (Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label htmlFor="firstName" className="block text-sm font-medium text-gray-400 mb-1">First Name</label>
            <input type="text" id="firstName" required className="w-full bg-darker border border-gray-700 rounded px-4 py-3 text-white focus:outline-none focus:border-neon transition-colors" placeholder="John" />
          </div>
          <div>
            <label htmlFor="lastName" className="block text-sm font-medium text-gray-400 mb-1">Last Name</label>
            <input type="text" id="lastName" required className="w-full bg-darker border border-gray-700 rounded px-4 py-3 text-white focus:outline-none focus:border-neon transition-colors" placeholder="Doe" />
          </div>
        </div>
        {/* Email Input */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-1">Work Email</label>
          <input type="email" id="email" required className="w-full bg-darker border border-gray-700 rounded px-4 py-3 text-white focus:outline-none focus:border-neon transition-colors" placeholder="john@company.com" />
        </div>
        {/* Password Input */}
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-400 mb-1">Password</label>
          <input type="password" id="password" required className="w-full bg-darker border border-gray-700 rounded px-4 py-3 text-white focus:outline-none focus:border-neon transition-colors" placeholder="••••••••" />
        </div>
        {/* Terms and Conditions */}
        <div className="flex items-start mt-2">
          <input type="checkbox" id="terms" required className="w-4 h-4 mt-1 rounded bg-darker border-gray-700 text-neon cursor-pointer" />
          <label htmlFor="terms" className="ml-2 text-sm text-gray-400 cursor-pointer">
            I agree to the <a href="#" className="text-neon hover:underline">Terms of Service</a> and <a href="#" className="text-neon hover:underline">Privacy Policy</a>.
          </label>
        </div>
        {/* Submit Button */}
        <button type="submit" className="w-full bg-neon text-darker font-bold rounded px-4 py-3 hover:bg-white transition-all shadow-[0_0_15px_rgba(0,255,204,0.3)] hover:shadow-[0_0_25px_rgba(0,255,204,0.6)] mt-2">
          Create Secure Account
        </button>
      </form>
      {/* Sign In Link */}
      <p className="mt-6 text-center text-sm text-gray-400 relative z-10">
        Already have an account? 
        <Link to="/login" className="text-neon font-semibold hover:underline">Sign In</Link>
      </p>
    </article>
  </section>
</div>

        </>
    );
}
