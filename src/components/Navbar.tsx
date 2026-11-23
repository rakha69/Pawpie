import React from 'react';
import { AppRole, User } from '../types';
import { 
  Sparkles, 
  Calendar, 
  ShoppingBag, 
  Radio, 
  Heart, 
  ShieldCheck, 
  LogOut, 
  UserCircle2,
  Receipt
} from 'lucide-react';

interface NavbarProps {
  currentRole: AppRole;
  onRoleChange: (role: AppRole) => void;
  activeTab: string;
  onTabChange: (tab: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  activeBookingCount: number;
  currentUser: User | null;
  onLogout: () => void;
  onOpenDosAndDonts: () => void;
  onOpenAuthPortal: () => void;
  onOpenHistory?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRole,
  onRoleChange,
  activeTab,
  onTabChange,
  cartCount,
  onOpenCart,
  activeBookingCount,
  currentUser,
  onLogout,
  onOpenDosAndDonts,
  onOpenAuthPortal,
  onOpenHistory,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-paw-cream-50/95 backdrop-blur-md border-b-2 border-paw-ink-900 transition-all">
      {/* Main Brand & Nav Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        {/* Brand Logo */}
        <div 
          onClick={() => { onRoleChange('CUSTOMER'); onTabChange('home'); }}
          className="flex items-center gap-3 cursor-pointer group select-none"
        >
          <div className="relative">
            <img 
              src="/images/pawpie-logo.png" 
              alt="PAWPIE Logo" 
              className="w-12 h-12 object-contain rounded-full drop-shadow-[2px_2px_0px_#1E1B22] group-hover:scale-110 group-hover:rotate-6 transition-all duration-300" 
            />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-2xl tracking-tight text-paw-ink-900 font-sans">
                PAW<span className="text-paw-pink-500">PIE</span>
              </span>
              <span className="bg-paw-matcha-100 text-paw-matcha-700 text-[10px] font-bold px-2 py-0.5 rounded-full border border-paw-matcha-200">
                Official
              </span>
            </div>
            <p className="text-[11px] font-medium text-paw-ink-500 -mt-0.5 tracking-tight">
              Petshop & Grooming Spa
            </p>
          </div>
        </div>

        {/* Customer Nav Links */}
        {currentRole === 'CUSTOMER' && (
          <nav className="hidden md:flex items-center gap-1 bg-white/80 p-1 rounded-full border border-paw-ink-100 shadow-sm">
            <button
              onClick={() => onTabChange('home')}
              className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${
                activeTab === 'home'
                  ? 'bg-paw-pink-200 text-paw-ink-900 shadow-tactile-sm'
                  : 'text-paw-ink-700 hover:text-paw-pink-600'
              }`}
            >
              Beranda
            </button>
            <button
              onClick={() => onTabChange('booking')}
              className={`px-4 py-2 rounded-full text-sm font-bold flex items-center gap-1.5 transition-all ${
                activeTab === 'booking'
                  ? 'bg-paw-pink-500 text-white shadow-tactile-sm'
                  : 'text-paw-ink-700 hover:text-paw-pink-600'
              }`}
            >
              <Calendar className="w-4 h-4" />
              Booking Grooming
            </button>
            <button
              onClick={() => onTabChange('tracker')}
              className={`px-4 py-2 rounded-full text-sm font-bold flex items-center gap-1.5 transition-all relative ${
                activeTab === 'tracker'
                  ? 'bg-paw-matcha-100 text-paw-matcha-700 border border-paw-matcha-500 shadow-tactile-sm'
                  : 'text-paw-ink-700 hover:text-paw-matcha-700'
              }`}
            >
              <Radio className="w-4 h-4 text-paw-matcha-500 animate-pulse" />
              Live Tracker
              {activeBookingCount > 0 && (
                <span className="w-2 h-2 rounded-full bg-paw-matcha-500 absolute top-1 right-2 animate-ping" />
              )}
            </button>
            <button
              onClick={() => onTabChange('shop')}
              className={`px-4 py-2 rounded-full text-sm font-bold flex items-center gap-1.5 transition-all ${
                activeTab === 'shop'
                  ? 'bg-paw-butter-100 text-paw-ink-900 border border-paw-butter-400 shadow-tactile-sm'
                  : 'text-paw-ink-700 hover:text-paw-pink-600'
              }`}
            >
              <ShoppingBag className="w-4 h-4 text-paw-butter-500" />
              Pet Shop
            </button>
            <button
              onClick={() => onTabChange('pets')}
              className={`px-4 py-2 rounded-full text-sm font-bold flex items-center gap-1.5 transition-all ${
                activeTab === 'pets'
                  ? 'bg-paw-pink-100 text-paw-pink-600 shadow-tactile-sm'
                  : 'text-paw-ink-700 hover:text-paw-pink-600'
              }`}
            >
              <Heart className="w-4 h-4 text-paw-pink-500" />
              Anabul Saya
            </button>
          </nav>
        )}

        {/* Status Mode Badge for Groomer / Admin */}
        {currentRole === 'GROOMER' && (
          <div className="flex items-center gap-2 bg-paw-matcha-50 border-2 border-paw-ink-900 px-3 py-1.5 rounded-xl shadow-tactile-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-paw-matcha-500 animate-pulse" />
            <span className="text-xs font-bold text-paw-ink-900">
              {currentUser?.stationName || 'Groomer Station: Salon Area A'}
            </span>
          </div>
        )}

        {currentRole === 'ADMIN' && (
          <div className="flex items-center gap-2 bg-paw-butter-100 border-2 border-paw-ink-900 px-3 py-1.5 rounded-xl shadow-tactile-sm">
            <ShieldCheck className="w-4 h-4 text-paw-ink-900" />
            <span className="text-xs font-bold text-paw-ink-900">
              Kasir & Super Admin Active
            </span>
          </div>
        )}

        {/* Right CTA / Auth & Cart */}
        <div className="flex items-center gap-2">
          {currentUser ? (
            <div className="flex items-center gap-1.5 bg-white border-2 border-paw-ink-900 px-2.5 py-1.5 rounded-2xl shadow-tactile-sm">
              <span className="text-xs font-extrabold text-paw-ink-900 hidden lg:inline max-w-[130px] truncate">
                {currentUser.name}
              </span>
              <button
                type="button"
                onClick={onLogout}
                className="px-2 py-1 rounded-xl bg-paw-pink-100 hover:bg-paw-pink-200 text-paw-pink-600 hover:text-paw-pink-700 text-[11px] font-extrabold flex items-center gap-1 transition-colors border border-paw-pink-300"
                title="Keluar / Ganti Akun"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Keluar</span>
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenAuthPortal}
              className="px-3.5 py-2 rounded-2xl bg-white hover:bg-paw-pink-50 text-paw-ink-900 text-xs font-extrabold border-2 border-paw-ink-900 shadow-tactile-sm flex items-center gap-1.5 transition-all"
            >
              <UserCircle2 className="w-4 h-4 text-paw-pink-500" />
              <span>Masuk Portal</span>
            </button>
          )}

          {currentRole === 'CUSTOMER' && (
            <button
              onClick={onOpenCart}
              className="relative p-2.5 rounded-2xl bg-white border-2 border-paw-ink-900 shadow-tactile-sm hover:translate-x-[1px] hover:translate-y-[1px] transition-all flex items-center justify-center text-paw-ink-900 group"
              aria-label="Keranjang Belanja"
            >
              <ShoppingBag className="w-5 h-5 text-paw-ink-900 group-hover:text-paw-pink-500 transition-colors" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-paw-pink-500 text-white text-[11px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-paw-ink-900 animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>
          )}

          {currentRole === 'CUSTOMER' && (
            <button
              onClick={onOpenHistory}
              className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-2xl bg-paw-pink-500 text-white font-extrabold text-xs sm:text-sm border-2 border-paw-ink-900 shadow-tactile hover:bg-paw-pink-600 transition-all active:translate-x-0.5 active:translate-y-0.5"
              title="Riwayat Pesanan & Refund Saya"
            >
              <Receipt className="w-4 h-4 stroke-[2.5]" />
              <span>Riwayat Saya</span>
            </button>
          )}
        </div>
      </div>

      {/* Mobile Subnav for Customer */}
      {currentRole === 'CUSTOMER' && (
        <div className="md:hidden flex items-center justify-around border-t border-paw-pink-100 bg-white/90 px-2 py-2 text-xs font-bold">
          <button
            onClick={() => onTabChange('home')}
            className={`py-1 px-2 rounded-lg ${activeTab === 'home' ? 'bg-paw-pink-100 text-paw-pink-600' : 'text-paw-ink-500'}`}
          >
            Beranda
          </button>
          <button
            onClick={() => onTabChange('booking')}
            className={`py-1 px-2 rounded-lg flex items-center gap-1 ${activeTab === 'booking' ? 'bg-paw-pink-500 text-white' : 'text-paw-ink-500'}`}
          >
            Booking
          </button>
          <button
            onClick={() => onTabChange('tracker')}
            className={`py-1 px-2 rounded-lg flex items-center gap-1 ${activeTab === 'tracker' ? 'bg-paw-matcha-100 text-paw-matcha-700' : 'text-paw-ink-500'}`}
          >
            Tracker
          </button>
          <button
            onClick={() => onTabChange('shop')}
            className={`py-1 px-2 rounded-lg ${activeTab === 'shop' ? 'bg-paw-butter-100 text-paw-ink-900' : 'text-paw-ink-500'}`}
          >
            Shop
          </button>
          <button
            onClick={() => onTabChange('pets')}
            className={`py-1 px-2 rounded-lg ${activeTab === 'pets' ? 'bg-paw-pink-100 text-paw-pink-600' : 'text-paw-ink-500'}`}
          >
            Anabul
          </button>
          <button
            onClick={onOpenHistory}
            className="py-1 px-2 rounded-lg text-paw-pink-600 font-extrabold flex items-center gap-0.5"
          >
            <Receipt className="w-3.5 h-3.5" />
            Riwayat
          </button>
        </div>
      )}
    </header>
  );
};
