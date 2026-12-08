import { Link } from 'react-router-dom';

export default function LoginForm() {
    return (
        <>
            <div>
  <section className="max-w-md w-full">
    <article className="bg-dark border border-gray-800 rounded-xl p-8 shadow-[0_0_40px_rgba(0,0,0,0.8)] relative overflow-hidden backdrop-blur-sm bg-opacity-90">
      {/* Glowing corner effect */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-neon opacity-20 blur-3xl rounded-full" />
      <div className="text-center mb-8 relative z-10">
        <h1 className="text-3xl font-bold text-white mb-2">Welcome Back</h1>
        <p className="text-gray-400 text-sm">Sign in to access your security dashboard.</p>
      </div>
      <form className="space-y-5 relative z-10" onSubmit={e => { e.preventDefault(); alert('Demo form only. Authentication is not connected.'); }}>
        {/* Email Input */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-1">Email Address</label>
          <input type="email" id="email" required className="w-full bg-darker border border-gray-700 rounded px-4 py-3 text-white focus:outline-none focus:border-neon transition-colors placeholder-gray-600" placeholder="admin@cybersec.com" />
        </div>
        {/* Password Input */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <label htmlFor="password" className="block text-sm font-medium text-gray-400">Password</label>
            <a href="#" className="text-xs text-neon hover:underline">Forgot Password?</a>
          </div>
          <input type="password" id="password" required className="w-full bg-darker border border-gray-700 rounded px-4 py-3 text-white focus:outline-none focus:border-neon transition-colors placeholder-gray-600" placeholder="••••••••" />
        </div>
        {/* Remember Me */}
        <div className="flex items-center">
          <input type="checkbox" id="remember" className="w-4 h-4 rounded bg-darker border-gray-700 text-neon cursor-pointer" />
          <label htmlFor="remember" className="ml-2 text-sm text-gray-400 cursor-pointer">Remember me for 30 days</label>
        </div>
        {/* Submit Button */}
        <button type="submit" className="w-full bg-neon text-darker font-bold rounded px-4 py-3 hover:bg-white transition-all shadow-[0_0_15px_rgba(0,255,204,0.3)] hover:shadow-[0_0_25px_rgba(0,255,204,0.6)] mt-4">
          Secure Sign In
        </button>
      </form>
      {/* Sign Up Link */}
      <p className="mt-6 text-center text-sm text-gray-400 relative z-10">
        Don't have an account? 
        <Link to="/signup" className="text-neon font-semibold hover:underline">Create Account</Link>
      </p>
    </article>
  </section>
</div>

        </>
    );
}
