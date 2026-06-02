import React, { useState } from 'react';

export default function LoginPage() {
  const [isLoginMode, setIsLoginMode] = useState(true); // Toggle between Login and Register
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Determine target API endpoint based on state mode toggle
    const endpoint = isLoginMode 
      ? 'http://localhost:5000/api/auth/login' 
      : 'http://localhost:5000/api/auth/register';

    // Package payload matching what your backend expects
    const payload = isLoginMode 
      ? { email, password } 
      : { name, email, password };

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      const data = await res.json();

      if (res.ok) {
        // Save the verification states securely into localStorage
        localStorage.setItem('token', data.token);
        localStorage.setItem('role', data.role || 'user');
        localStorage.setItem('userInfo', JSON.stringify(data));

        // Redirect directly to the root dashboard catalog path to clean out state bugs
        window.location.href = '/';
      } else {
        alert(data.message || 'An error occurred during authentication.');
      }
    } catch (err) {
      console.error("Auth process error:", err);
      alert('Cannot establish connection with local authentication servers.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans antialiased">
      <div className="sm:mx-auto w-full max-w-md">
        {/* Main Branding Logo Array */}
        <h2 className="text-center text-3xl font-black tracking-tight text-indigo-600">
          Modular<span className="text-slate-800">Store</span>
        </h2>
        <p className="mt-2 text-center text-sm text-slate-500">
          {isLoginMode ? 'Sign in to access your e-commerce dashboard' : 'Create an account to start configuring gear'}
        </p>
      </div>

      <div className="mt-8 sm:mx-auto w-full max-w-md">
        <div className="bg-white py-8 px-4 shadow-xl border border-slate-200/60 rounded-2xl sm:px-10">
          <h3 className="text-xl font-bold text-slate-800 mb-6 tracking-tight">
            {isLoginMode ? 'Welcome Back' : 'Get Started'}
          </h3>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* REGISTER SPECIFIC FIELD: Shows up smoothly if user toggles registration */}
            {!isLoginMode && (
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">Full Name</label>
                <input 
                  type="text" 
                  required 
                  placeholder="John Doe"
                  value={name}
                  onChange={e => setName(e.target.value)} 
                  className="w-full border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all rounded-xl p-3 text-sm outline-none text-slate-800 placeholder-slate-300" 
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">Email Address</label>
              <input 
                type="email" 
                required 
                placeholder="you@example.com"
                value={email}
                onChange={e => setEmail(e.target.value)} 
                className="w-full border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all rounded-xl p-3 text-sm outline-none text-slate-800 placeholder-slate-300" 
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">Password</label>
              <input 
                type="password" 
                required 
                placeholder="••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)} 
                className="w-full border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all rounded-xl p-3 text-sm outline-none text-slate-800 placeholder-slate-300" 
              />
            </div>

            <div>
              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-indigo-600 text-white p-3 rounded-xl font-semibold hover:bg-indigo-700 active:scale-95 transition-all shadow-md shadow-indigo-100 disabled:opacity-50 disabled:pointer-events-none"
              >
                {loading ? 'Processing...' : isLoginMode ? 'Sign In' : 'Create Account'}
              </button>
            </div>
          </form>

          {/* Clean Client-Side Mode Toggle Divider Link */}
          <div className="mt-6 pt-5 border-t border-slate-100 text-center">
            <button
              type="button"
              onClick={() => {
                setIsLoginMode(!isLoginMode);
                // Flush values when switching views to prevent crossover input data
                setName('');
                setEmail('');
                setPassword('');
              }}
              className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors"
            >
              {isLoginMode ? "Don't have an account? Sign up" : "Already have an account? Log in"}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}