import React, { useState } from 'react';
import { User, AppRole } from '../types';
import { DEFAULT_USERS } from '../data/mockData';
import { isValidIndonesianPhone, formatIndonesianPhone } from '../utils/validation';
import {
  Lock,
  Mail,
  Eye,
  EyeOff,
  Sparkles,
  Scissors,
  Store,
  UserCheck,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  HeartHandshake
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface AuthPortalProps {
  onLoginSuccess: (user: User) => void;
  onExploreAsGuest: () => void;
}

export const AuthPortal: React.FC<AuthPortalProps> = ({
  onLoginSuccess,
  onExploreAsGuest,
}) => {
  const [selectedRole, setSelectedRole] = useState<AppRole>('CUSTOMER');
  const [isRegisterMode, setIsRegisterMode] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);

  // Form states
  const [email, setEmail] = useState<string>('sarah@pawpie.com');
  const [password, setPassword] = useState<string>('pawpie2026');
  const [fullName, setFullName] = useState<string>('');
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');

  // Handle switching role tabs
  const handleRoleTab = (role: AppRole) => {
    setSelectedRole(role);
    setErrorMessage('');
    if (role === 'CUSTOMER') {
      setEmail('sarah@pawpie.com');
      setPassword('pawpie2026');
    } else if (role === 'GROOMER') {
      setEmail('groomer@pawpie.com');
      setPassword('groomer123');
      setIsRegisterMode(false); // Only customer can register freely
    } else if (role === 'ADMIN') {
      setEmail('admin@pawpie.com');
      setPassword('adminboss2026');
      setIsRegisterMode(false);
    }
  };

  // Direct 1-Click Role Login
  const handleDirectDemoLogin = (roleKey: 'customer' | 'groomer' | 'admin') => {
    const user = DEFAULT_USERS[roleKey];
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#FB4F7D', '#FFB6C1', '#22C55E'],
    });
    onLoginSuccess(user);
  };

  // Submit standard form
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (isRegisterMode) {
      if (!fullName.trim()) {
        setErrorMessage('Silakan isi nama lengkap pemilik anabul.');
        return;
      }
      if (!phoneNumber.trim()) {
        setErrorMessage('Nomor WhatsApp wajib diisi.');
        return;
      }
      if (!isValidIndonesianPhone(phoneNumber)) {
        setErrorMessage('Nomor HP tidak valid! Wajib diawali +62 tanpa angka 0 (contoh: +6281310214043) dengan panjang 10-13 digit angka.');
        return;
      }
      const newUser: User = {
        id: `usr-${Date.now()}`,
        name: fullName,
        email,
        phone: phoneNumber,
        role: 'CUSTOMER',
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
      };
      confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
      onLoginSuccess(newUser);
      return;
    }

    // Normal Login Simulation
    let matchedUser: User;
    if (selectedRole === 'CUSTOMER') {
      const isSarah = !email || email.trim().toLowerCase() === 'sarah@pawpie.com';
      matchedUser = {
        ...DEFAULT_USERS.customer,
        id: isSarah ? 'usr-customer' : `usr-${email.trim().toLowerCase().replace(/[^a-z0-9]/g, '_')}`,
        name: isSarah ? DEFAULT_USERS.customer.name : email.split('@')[0],
        email: email || DEFAULT_USERS.customer.email,
      };
    } else if (selectedRole === 'GROOMER') {
      matchedUser = DEFAULT_USERS.groomer;
    } else {
      matchedUser = DEFAULT_USERS.admin;
    }

    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#FB4F7D', '#22C55E', '#FEF08A'],
    });
    onLoginSuccess(matchedUser);
  };

  return (
    <div
      data-requirement="F-01 NF-01"
      className="min-h-screen bg-paw-cream-100 flex flex-col justify-between py-8 px-4 font-sans text-paw-ink-900 selection:bg-paw-pink-200"
    >
      <div className="max-w-4xl mx-auto w-full flex-1 flex flex-col justify-center">
        {/* Brand Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 mb-3 cursor-pointer group">
            <img
              src="/images/pawpie-logo.png"
              alt="PAWPIE"
              className="w-16 h-16 object-contain drop-shadow-[3px_3px_0px_#1E1B22] group-hover:scale-110 group-hover:rotate-6 transition-all duration-300"
            />
            <div className="text-left">
              <h1 className="font-black text-3xl sm:text-4xl tracking-tight text-paw-ink-900 leading-none">
                PAW<span className="text-paw-pink-500">PIE</span>
              </h1>
              <p className="text-xs font-bold text-paw-ink-500 mt-0.5">
                Portal Autentikasi & Akses Multi-Peran (RBAC Gate)
              </p>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-paw-ink-600 max-w-md mx-auto">
            Masuk sesuai peran Anda untuk mengelola jadwal spa anabul, operasional meja grooming, atau kasir petshop.
          </p>
        </div>

        {/* Main Auth Container */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 bg-white border-2 border-paw-ink-900 rounded-blob p-6 sm:p-8 shadow-tactile-lg max-w-3xl mx-auto w-full">
          {/* Left Column: Quick 1-Click Role Switcher */}
          <div className="md:col-span-5 bg-paw-cream-50 border-2 border-paw-ink-900 rounded-3xl p-5 flex flex-col justify-between space-y-4">
            <div>
              <span className="inline-block bg-paw-pink-200 text-paw-ink-900 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border border-paw-ink-900 mb-2">
                FAST ACCESS ⚡
              </span>
              <h3 className="font-extrabold text-base text-paw-ink-900 mb-1">
                Demo Login Instan 1-Klik
              </h3>
              <p className="text-xs text-paw-ink-500 leading-relaxed mb-4">
                Pilih peran untuk langsung menguji fitur tanpa perlu mengetik kredensial:
              </p>

              <div className="space-y-2.5">
                {/* 1-Click Pet Owner */}
                <button
                  type="button"
                  onClick={() => handleDirectDemoLogin('customer')}
                  className="w-full p-3 rounded-2xl border-2 border-paw-ink-900 bg-white hover:bg-paw-pink-50 hover:shadow-tactile-sm transition-all text-left flex items-center gap-3 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-paw-pink-100 border border-paw-ink-900 flex items-center justify-center text-lg shrink-0 group-hover:scale-105">
                    🙋‍♀️
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="font-extrabold text-xs text-paw-ink-900 block truncate">
                      Pet Owner (Pelanggan)
                    </span>
                    <span className="text-[10px] text-paw-pink-600 font-semibold block truncate">
                      Sarah & Mochi 🍡
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-paw-ink-400 group-hover:translate-x-1 transition-transform" />
                </button>

                {/* 1-Click Groomer */}
                <button
                  type="button"
                  onClick={() => handleDirectDemoLogin('groomer')}
                  className="w-full p-3 rounded-2xl border-2 border-paw-ink-900 bg-white hover:bg-paw-matcha-50 hover:shadow-tactile-sm transition-all text-left flex items-center gap-3 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-paw-matcha-100 border border-paw-ink-900 flex items-center justify-center text-lg shrink-0 group-hover:scale-105">
                    ✂️
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="font-extrabold text-xs text-paw-ink-900 block truncate">
                      Groomer (Staf Salon)
                    </span>
                    <span className="text-[10px] text-paw-matcha-700 font-semibold block truncate">
                      Kak Cindy & Mas Aris
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-paw-ink-400 group-hover:translate-x-1 transition-transform" />
                </button>

                {/* 1-Click Admin */}
                <button
                  type="button"
                  onClick={() => handleDirectDemoLogin('admin')}
                  className="w-full p-3 rounded-2xl border-2 border-paw-ink-900 bg-white hover:bg-paw-butter-50 hover:shadow-tactile-sm transition-all text-left flex items-center gap-3 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-paw-butter-100 border border-paw-ink-900 flex items-center justify-center text-lg shrink-0 group-hover:scale-105">
                    💼
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="font-extrabold text-xs text-paw-ink-900 block truncate">
                      Admin & Kasir POS
                    </span>
                    <span className="text-[10px] text-paw-butter-500 font-semibold block truncate">
                      Dimas (Super Admin)
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-paw-ink-400 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            <div className="bg-white p-3 rounded-xl border border-paw-ink-100 text-[11px] text-paw-ink-500 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-paw-matcha-500 shrink-0" />
              <span>Autentikasi Multi-Peran & Keamanan Sandi Terenkripsi</span>
            </div>
          </div>

          {/* Right Column: Custom Auth Form */}
          <div className="md:col-span-7 flex flex-col justify-between">
            <div>
              {/* Role Select Tabs */}
              <div className="flex bg-paw-cream-100 p-1 rounded-2xl border-2 border-paw-ink-900 mb-5">
                <button
                  type="button"
                  onClick={() => handleRoleTab('CUSTOMER')}
                  className={`flex-1 py-1.5 rounded-xl text-xs font-extrabold transition-all ${selectedRole === 'CUSTOMER'
                      ? 'bg-paw-pink-500 text-white shadow-tactile-sm'
                      : 'text-paw-ink-700 hover:text-paw-ink-900'
                    }`}
                >
                  Owner
                </button>
                <button
                  type="button"
                  onClick={() => handleRoleTab('GROOMER')}
                  className={`flex-1 py-1.5 rounded-xl text-xs font-extrabold transition-all ${selectedRole === 'GROOMER'
                      ? 'bg-paw-matcha-500 text-white shadow-tactile-sm'
                      : 'text-paw-ink-700 hover:text-paw-ink-900'
                    }`}
                >
                  Groomer
                </button>
                <button
                  type="button"
                  onClick={() => handleRoleTab('ADMIN')}
                  className={`flex-1 py-1.5 rounded-xl text-xs font-extrabold transition-all ${selectedRole === 'ADMIN'
                      ? 'bg-paw-ink-900 text-white shadow-tactile-sm'
                      : 'text-paw-ink-700 hover:text-paw-ink-900'
                    }`}
                >
                  Admin
                </button>
              </div>

              {/* Form Title & Mode Switch */}
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-extrabold text-lg text-paw-ink-900">
                  {isRegisterMode ? 'Daftar Akun Pet Owner Baru' : `Masuk sebagai ${selectedRole === 'CUSTOMER' ? 'Pelanggan' : selectedRole === 'GROOMER' ? 'Groomer' : 'Admin Kasir'}`}
                </h4>
                {selectedRole === 'CUSTOMER' && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsRegisterMode(!isRegisterMode);
                      setErrorMessage('');
                    }}
                    className="text-xs font-bold text-paw-pink-600 hover:underline"
                  >
                    {isRegisterMode ? 'Sudah punya akun? Masuk' : 'Daftar Baru'}
                  </button>
                )}
              </div>

              {errorMessage && (
                <div className="mb-4 p-3 bg-red-100 border border-red-300 text-red-800 text-xs rounded-xl font-bold">
                  {errorMessage}
                </div>
              )}

              {/* Inputs */}
              <form onSubmit={handleSubmit} className="space-y-3.5">
                {isRegisterMode && (
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-paw-ink-700 mb-1">
                      Nama Lengkap Pemilik:
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Contoh: Sarah Anastasya"
                      className="w-full px-3.5 py-2.5 rounded-xl border-2 border-paw-ink-200 focus:border-paw-ink-900 text-xs font-semibold bg-paw-cream-50"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-paw-ink-700 mb-1">
                    Alamat Email:
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nama@email.com"
                      className="w-full px-3.5 py-2.5 pl-9 rounded-xl border-2 border-paw-ink-200 focus:border-paw-ink-900 text-xs font-semibold bg-paw-cream-50"
                    />
                    <Mail className="w-4 h-4 text-paw-ink-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                {isRegisterMode && (
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="block text-xs font-bold uppercase tracking-wider text-paw-ink-700">
                        Nomor WhatsApp (+62):
                      </label>
                      <span className="text-[10px] text-paw-ink-500 font-bold">10-13 digit</span>
                    </div>
                    <input
                      type="tel"
                      required
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(formatIndonesianPhone(e.target.value))}
                      placeholder="+6281310214043"
                      className="w-full px-3.5 py-2.5 rounded-xl border-2 border-paw-ink-200 focus:border-paw-ink-900 text-xs font-semibold bg-paw-cream-50 font-mono"
                    />
                    <p className="text-[10px] text-paw-ink-500 mt-1">
                      Wajib diawali +62 tanpa angka 0 (contoh: +6281310214043).
                    </p>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-paw-ink-700 mb-1">
                    Kata Sandi:
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Minimal 8 karakter"
                      className="w-full px-3.5 py-2.5 pl-9 pr-9 rounded-xl border-2 border-paw-ink-200 focus:border-paw-ink-900 text-xs font-semibold bg-paw-cream-50"
                    />
                    <Lock className="w-4 h-4 text-paw-ink-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-paw-ink-400 hover:text-paw-ink-700"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-4 rounded-2xl bg-paw-pink-500 hover:bg-paw-pink-600 text-white font-extrabold text-xs sm:text-sm border-2 border-paw-ink-900 shadow-tactile transition-all flex items-center justify-center gap-2 mt-2"
                >
                  <UserCheck className="w-4 h-4" />
                  {isRegisterMode ? 'Selesaikan Pendaftaran Anabul' : `Masuk ke Portal ${selectedRole}`}
                </button>
              </form>
            </div>

            {/* Guest Option */}
            <div className="pt-4 mt-4 border-t border-paw-ink-100 text-center">
              <button
                type="button"
                onClick={onExploreAsGuest}
                className="text-xs font-bold text-paw-ink-600 hover:text-paw-pink-600 inline-flex items-center gap-1.5"
              >
                <span>Atau Masuk sebagai Tamu (Lihat Beranda & Katalog Dulu)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center text-[11px] text-paw-ink-400 mt-6">
        PAWPIE Pet Care System • Aman & Terverifikasi © 2026
      </footer>
    </div>
  );
};
