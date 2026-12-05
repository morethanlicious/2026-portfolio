import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, ShieldCheck, X } from 'lucide-react';
import { useCMS } from '../../context/CMSContext';

export const AdminAuthGate: React.FC = () => {
  const { authenticateAdmin, setIsAdminOpen } = useCMS();
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = authenticateAdmin(passcode.trim());
    if (!ok) {
      setError(true);
      setPasscode('');
    }
  };

  const handleClose = () => {
    setIsAdminOpen(false);
    if (window.location.hash === '#admin') {
      window.history.replaceState(null, '', window.location.pathname);
    }
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="relative w-full max-w-sm rounded-3xl border border-slate-800 bg-[#18181B] p-6 text-white shadow-2xl sm:p-7"
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Tutup login admin"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-slate-300 hover:bg-white/20 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mb-5 flex items-center gap-3">
          <div
            className="flex h-11 w-11 items-center justify-center rounded-2xl text-white shadow-lg"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            <Lock className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold tracking-tight">Admin Studio</h2>
            <p className="text-xs text-slate-400">Akses khusus pemilik portofolio</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="admin-passcode" className="mb-1.5 block text-xs font-semibold text-slate-300">
              Passcode Admin
            </label>
            <input
              id="admin-passcode"
              type="password"
              autoFocus
              value={passcode}
              onChange={(e) => {
                setPasscode(e.target.value);
                setError(false);
              }}
              placeholder="Masukkan passcode..."
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[var(--accent)] focus:outline-none"
            />
            {error && (
              <p className="mt-1.5 text-xs font-medium text-rose-400">
                Passcode salah. Silakan coba lagi.
              </p>
            )}
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-bold text-white transition-transform hover:scale-[1.02] active:scale-[0.98]"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            <ShieldCheck className="h-4 w-4" />
            <span>Masuk ke Studio</span>
          </button>
        </form>
      </motion.div>
    </div>
  );
};
