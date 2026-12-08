import React, { useState } from 'react';
import { Lock, ShieldCheck } from 'lucide-react';
import { useCMS } from '../context/CMSContext';
import Logo from '../components/Logo';

export default function AdminLogin({ navigate }) {
  const { loginAdmin, isFirebaseConfigured } = useCMS();
  const [email, setEmail] = useState(isFirebaseConfigured ? '' : 'admin@conwest.com');
  const [password, setPassword] = useState(isFirebaseConfigured ? '' : 'demo-admin-2026');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await loginAdmin(email.trim(), password);
    } catch (err) {
      setError(err.message || 'Authentication failed. Check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F0F2F1] flex items-center justify-center p-5 pt-24">
      <div className="bg-white rounded-[24px] max-w-md w-full p-8 sm:p-10 shadow-xl border border-black/[0.06] space-y-6">
        <div className="space-y-3 text-center">
          <div className="flex justify-center">
            <Logo variant="compact" color="#1A1A1A" />
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1A1A1A] text-white text-xs font-medium">
            <Lock className="w-3.5 h-3.5 text-[#FF8200]" />
            Admin CMS Portal
          </div>
          <p className="text-sm text-[#6B6E6D]">
            Sign in with your authorized administrator account to manage all website content, media,
            and submissions.
          </p>
        </div>

        {!isFirebaseConfigured && (
          <div className="rounded-xl bg-[#D4DDD9]/60 border border-[#787860]/30 p-3.5 text-xs text-[#1A1A1A] flex gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#787860] shrink-0 mt-0.5" />
            <div>
              <strong>Local Demo Mode Active:</strong> Firebase environment variables are not yet
              configured. Sign in with the pre-filled demo credentials to test all CMS features
              locally.
            </div>
          </div>
        )}

        {error && (
          <div className="rounded-xl bg-red-50 border border-red-200 p-3 text-xs text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#6B6E6D] mb-1.5">Admin Email</label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@conwest.com"
              className="w-full px-4 py-3 rounded-xl bg-[#F0F2F1] text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#6B6E6D] mb-1.5">Password</label>
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full px-4 py-3 rounded-xl bg-[#F0F2F1] text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-full bg-[#1A1A1A] text-white text-sm font-medium hover:bg-[#FF8200] transition-colors disabled:opacity-50"
          >
            {loading ? 'Verifying...' : 'Sign In to Dashboard'}
          </button>
        </form>

        <div className="text-center pt-2">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="text-xs text-[#6B6E6D] hover:text-[#1A1A1A] underline"
          >
            Return to Public Website
          </button>
        </div>
      </div>
    </div>
  );
}
