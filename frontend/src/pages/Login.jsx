import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { loginUser } from '../services/api';
import { Sparkles, Mail, Lock, Loader2, AlertCircle } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const { data } = await loginUser({ email, password });
      login(data.user, data.token);
      navigate('/dashboard');
    } catch (err) {
      console.error('Login error:', err);
      const errorMsg = err.response?.data?.message || err.message || 'Failed to login. Please try again.';
      setError(errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg-primary flex items-center justify-center p-6 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-accent-purple/10 via-transparent to-transparent">
      <div className="w-full max-w-md animate-fade-in">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-purple to-accent-violet flex items-center justify-center shadow-2xl glow-purple mb-4">
            <Sparkles className="text-white w-10 h-10" />
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight gradient-text">CampusConnect AI</h1>
          <p className="text-text-secondary mt-2">Empowering the next generation of ambassadors</p>
        </div>

        <div className="card glass-light p-8 border-white/5">
          <h2 className="text-xl font-bold mb-6 text-center">Welcome Back</h2>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2 px-1">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-muted">
                  <Mail className="w-5 h-5" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input pl-11"
                  placeholder="name@campus.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2 px-1">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-muted">
                  <Lock className="w-5 h-5" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input pl-11"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {error && (
              <div className="p-3.5 rounded-xl bg-accent-rose/10 border border-accent-rose/20 flex items-center gap-3 text-accent-rose animate-slide-up">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <p className="text-sm font-medium">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary w-full h-12 justify-center text-base"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Signing in...</span>
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-white/5 text-center">
            <p className="text-text-muted text-sm italic">
              "Building links that bridge potential with opportunity."
            </p>
          </div>
        </div>

        {/* Demo Credentials Info */}
        <div className="mt-6 p-4 rounded-xl border border-white/5 bg-white/5 text-xs text-text-muted">
          <p className="font-semibold mb-2 text-text-secondary uppercase tracking-wider">Demo Accounts:</p>
          <div className="grid grid-cols-2 gap-2">
            <div><span className="text-accent-purple font-medium">Admin:</span> admin@campus.com</div>
            <div><span className="text-accent-purple font-medium">Pass:</span> admin123</div>
            <div><span className="text-accent-cyan font-medium">Ambassador:</span> alice@campus.com</div>
            <div><span className="text-accent-cyan font-medium">Pass:</span> pass123</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
