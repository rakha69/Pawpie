import React, { useState } from 'react';
import { Sparkles, Calendar, Radio, ShieldCheck, Heart, ArrowRight, Star, Clock, BookOpen, Check, ShoppingBag } from 'lucide-react';
import { Booking, TimeSlot } from '../types';
import { INITIAL_SLOTS } from '../data/mockData';

interface HomeHeroProps {
  onGoToBooking: (slotTime?: string) => void;
  onGoToShop: () => void;
  onGoToTracker: () => void;
  onOpenDosAndDonts?: () => void;
  activeBooking?: Booking;
  slots?: TimeSlot[];
}

export const HomeHero: React.FC<HomeHeroProps> = ({
  onGoToBooking,
  onGoToShop,
  onGoToTracker,
  onOpenDosAndDonts,
  activeBooking,
  slots = INITIAL_SLOTS,
}) => {
  const [selectedPreviewSlot, setSelectedPreviewSlot] = useState<string>('');

  const handleSlotClick = (slot: TimeSlot) => {
    if (slot.booked >= slot.quota) return;
    if (selectedPreviewSlot === slot.time) {
      // Direct booking if clicked again
      onGoToBooking(slot.time);
    } else {
      setSelectedPreviewSlot(slot.time);
    }
  };

  return (
    <div className="max-w-7xl mx-auto my-6 px-4 space-y-10">
      {/* Active Grooming Alert Pill if there is an in-progress pet */}
      {activeBooking && (
        <div
          onClick={onGoToTracker}
          className="bg-paw-pink-100 hover:bg-paw-pink-200 border-2 border-paw-ink-900 rounded-2xl p-4 shadow-tactile cursor-pointer transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-fade-in group"
        >
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-paw-matcha-500 animate-ping shrink-0" />
            <div>
              <p className="text-xs font-bold text-paw-ink-900">
                🚨 Live Tracker Aktif: <span className="text-paw-pink-600 font-extrabold">{activeBooking.petName}</span> sedang diproses di salon!
              </p>
              <p className="text-[11px] text-paw-ink-500 font-medium">
                Paket {activeBooking.packageName} • Slot {activeBooking.timeSlot} WIB
              </p>
            </div>
          </div>
          <button className="text-xs font-extrabold text-paw-pink-600 group-hover:translate-x-1 transition-transform flex items-center gap-1 self-end sm:self-auto">
            Pantau Progres Live →
          </button>
        </div>
      )}

      {/* Main Hero Section */}
      <div className="relative bg-gradient-to-br from-paw-pink-100 via-paw-cream-50 to-paw-butter-100 border-2 border-paw-ink-900 rounded-blob p-6 sm:p-12 shadow-tactile overflow-hidden">
        {/* Floating Gen Z Accent Stickers */}
        <div className="absolute top-4 right-6 hidden md:flex items-center gap-2 bg-white px-3 py-1.5 rounded-full border-2 border-paw-ink-900 shadow-tactile-sm rotate-2">
          <span className="text-sm">🍓</span>
          <span className="text-xs font-extrabold text-paw-ink-900">Strawberry Milk Hydrobath</span>
        </div>

        <div className="absolute bottom-6 right-12 hidden lg:flex items-center gap-2 bg-paw-matcha-100 px-3.5 py-1.5 rounded-full border-2 border-paw-ink-900 shadow-tactile-sm -rotate-3">
          <span className="text-sm">🌿</span>
          <span className="text-xs font-extrabold text-paw-matcha-700">Anti-Kutu Medicated</span>
        </div>

        <div className="max-w-2xl relative z-10 space-y-4">
          <div className="inline-flex items-center gap-2 bg-white px-3.5 py-1.5 rounded-full border-2 border-paw-ink-900 shadow-tactile-sm text-xs font-extrabold text-paw-ink-900">
            <span className="text-paw-pink-500">✨</span>
            <span>Sistem Reservasi Salon & Petshop Generasi Baru</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-paw-ink-900 tracking-tight leading-[1.15]">
            Manjakan Anabul Tanpa Antri,{' '}
            <span className="text-paw-pink-500 relative inline-block">
              Wangi Dan Lembut
              <span className="absolute -bottom-1 left-0 right-0 h-2 bg-paw-pink-200 -z-10 rounded" />
            </span>{' '}
            Seharian.
          </h1>

          <p className="text-sm sm:text-base text-paw-ink-700 leading-relaxed font-medium">
            Nggak tega kan lihat anabul bosan di kandang nunggu giliran? Yuk beralih ke grooming anti-ribet. Amankan jadwalmu sekarang biar anabul bisa langsung dimanjakan!
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <button
              onClick={() => onGoToBooking()}
              className="px-6 py-3.5 rounded-2xl bg-paw-pink-500 text-white font-black text-sm sm:text-base border-2 border-paw-ink-900 shadow-tactile hover:-translate-y-1 hover:shadow-tactile-lg hover:bg-paw-pink-600 active:translate-y-0.5 active:shadow-tactile-sm transition-all duration-200 flex items-center justify-center gap-2 group"
            >
              <Calendar className="w-5 h-5 group-hover:rotate-12 group-hover:scale-110 transition-transform duration-200" />
              <span>Booking Slot Grooming</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-200" />
            </button>
            <button
              onClick={onGoToShop}
              className="px-6 py-3.5 rounded-2xl bg-white text-paw-ink-900 font-extrabold text-sm sm:text-base border-2 border-paw-ink-900 shadow-tactile hover:-translate-y-1 hover:shadow-tactile-lg hover:bg-paw-butter-100 hover:border-paw-pink-500 active:translate-y-0.5 active:shadow-tactile-sm transition-all duration-200 flex items-center justify-center gap-2 group"
            >
              <span className="text-lg inline-block group-hover:scale-125 group-hover:rotate-12 transition-transform duration-200">
                🛍️
              </span>
              <span className="group-hover:text-paw-pink-600 transition-colors">
                Belanja Snack & Pakan
              </span>
              <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200 text-paw-pink-500 hidden sm:inline" />
            </button>
            {onOpenDosAndDonts && (
              <button
                onClick={onOpenDosAndDonts}
                className="px-5 py-3.5 rounded-2xl bg-paw-cream-100 text-paw-ink-900 font-extrabold text-sm border-2 border-paw-ink-900 shadow-tactile hover:-translate-y-1 hover:shadow-tactile-lg hover:bg-paw-pink-100 hover:border-paw-pink-500 active:translate-y-0.5 active:shadow-tactile-sm transition-all duration-200 flex items-center justify-center gap-2 group"
              >
                <BookOpen className="w-4 h-4 text-paw-pink-500 group-hover:scale-125 group-hover:-rotate-12 transition-transform duration-200" />
                <span className="group-hover:text-paw-pink-600 transition-colors">
                  DOs & DONTs Salon
                </span>
                <span className="w-2 h-2 rounded-full bg-paw-matcha-500 group-hover:animate-ping" />
              </button>
            )}
          </div>

          {/* Social Proof Badges */}
          <div className="pt-4 flex flex-wrap items-center gap-4 text-xs font-bold text-paw-ink-700">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-paw-matcha-500" />
              <span>Tanpa Double-Booking</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Radio className="w-4 h-4 text-paw-pink-500" />
              <span>Real-Time Stage Updates</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Heart className="w-4 h-4 text-red-500 fill-red-500" />
              <span>Bebas Stres & Ramah Hewan</span>
            </div>
          </div>
        </div>

        {/* Official Brand Logo Showcase */}
        <div className="hidden lg:flex absolute right-12 top-1/2 -translate-y-1/2 items-center justify-center">
          <div className="relative group cursor-pointer">
            <div className="absolute inset-0 rounded-full bg-paw-pink-300 blur-xl opacity-60 group-hover:opacity-100 transition-opacity" />
            <img
              src="/images/pawpie-logo.png"
              alt="PAWPIE Official Logo Badge"
              className="relative w-64 h-64 object-contain drop-shadow-[5px_5px_0px_#1E1B22] group-hover:scale-105 group-hover:rotate-3 transition-all duration-300 select-none"
            />
          </div>
        </div>
      </div>

      {/* Bento Grid Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: Strawberry Milk Formula */}
        <div className="bg-white border-2 border-paw-ink-900 rounded-blob p-6 shadow-tactile flex flex-col justify-between hover:-translate-y-1 transition-all">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-paw-pink-100 border-2 border-paw-ink-900 flex items-center justify-center text-2xl shadow-tactile-sm mb-4">
              🍓🥛
            </div>
            <h3 className="font-extrabold text-lg text-paw-ink-900 mb-1">
              Formula Susu Stroberi Organik
            </h3>
            <p className="text-xs text-paw-ink-500 leading-relaxed mb-4">
              Shampo alami hypoallergenic beraroma manis lembut. Melembutkan bulu gimbal, tidak pedih di mata anabul, dan wangi tahan 14 hari.
            </p>
          </div>
          <button
            onClick={() => onGoToBooking()}
            className="text-xs font-extrabold text-paw-pink-600 flex items-center gap-1 hover:underline"
          >
            Pilih Paket Ini →
          </button>
        </div>

        {/* Card 2: Interactive Real-Time Slot Checker (Updated per user request!) */}
        <div className="bg-paw-cream-50 border-2 border-paw-ink-900 rounded-blob p-6 shadow-tactile flex flex-col justify-between hover:-translate-y-1 transition-all relative">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-2xl bg-paw-matcha-100 border-2 border-paw-ink-900 flex items-center justify-center text-xl shadow-tactile-sm">
                  ⏱️
                </div>
                <div>
                  <h3 className="font-extrabold text-base text-paw-ink-900 leading-tight">
                    Cek Slot Hari Ini
                  </h3>
                  <span className="text-[10px] font-bold text-paw-ink-500">
                    Buka 09.00 - 17.00 WIB
                  </span>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 bg-paw-matcha-100 text-paw-matcha-700 text-[10px] font-black px-2 py-0.5 rounded-full border border-paw-matcha-400">
                <span className="w-1.5 h-1.5 rounded-full bg-paw-matcha-500 animate-ping" />
                Live Kuota
              </span>
            </div>

            <p className="text-[11px] text-paw-ink-600 mb-3">
              Klik jam kedatangan yang kamu inginkan untuk langsung amankan kuota:
            </p>

            {/* Live Interactive Slot Matrix */}
            <div className="grid grid-cols-3 gap-1.5 mb-4">
              {slots.slice(0, 6).map((slot) => {
                const isFull = slot.booked >= slot.quota;
                const isSelected = selectedPreviewSlot === slot.time;
                const remaining = slot.quota - slot.booked;

                return (
                  <button
                    key={slot.id}
                    type="button"
                    disabled={isFull}
                    onClick={() => handleSlotClick(slot)}
                    className={`py-1.5 px-2 rounded-xl border-2 text-center transition-all ${isSelected
                      ? 'bg-paw-pink-500 text-white border-paw-ink-900 shadow-tactile-sm scale-105'
                      : isFull
                        ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed opacity-60'
                        : 'bg-white text-paw-ink-900 border-paw-ink-200 hover:border-paw-ink-900 hover:shadow-tactile-sm'
                      }`}
                  >
                    <span className="block font-mono font-bold text-xs leading-none">
                      {slot.time}
                    </span>
                    <span className={`block text-[9px] font-extrabold mt-0.5 ${isSelected ? 'text-white' : isFull ? 'text-red-400' : remaining === 1 ? 'text-paw-warning-500 font-black' : 'text-paw-matcha-700'
                      }`}>
                      {isFull ? 'Penuh' : `Sisa ${remaining}`}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-2 border-t border-paw-ink-100">
            {selectedPreviewSlot ? (
              <button
                onClick={() => onGoToBooking(selectedPreviewSlot)}
                className="w-full py-2.5 px-3 rounded-xl bg-paw-pink-500 text-white font-extrabold text-xs border-2 border-paw-ink-900 shadow-tactile hover:bg-paw-pink-600 transition-all flex items-center justify-center gap-1.5 animate-bounce"
              >
                <Check className="w-3.5 h-3.5 stroke-[3]" />
                Amankan Jam {selectedPreviewSlot} Sekarang →
              </button>
            ) : (
              <button
                onClick={() => onGoToBooking()}
                className="w-full py-2 px-3 rounded-xl bg-paw-matcha-500 hover:bg-paw-matcha-700 text-white font-extrabold text-xs border border-paw-ink-900 shadow-tactile-sm transition-all flex items-center justify-center gap-1.5"
              >
                <span>Lihat Jadwal Lengkap & Booking →</span>
              </button>
            )}
          </div>
        </div>

        {/* Card 3: Combined Pickup Petshop with Rich Hover Animation (Updated per user request!) */}
        <div
          onClick={onGoToShop}
          className="group relative cursor-pointer bg-white border-2 border-paw-ink-900 rounded-blob p-6 shadow-tactile hover:-translate-y-2 hover:shadow-tactile-lg hover:border-paw-pink-500 hover:bg-gradient-to-br hover:from-white hover:via-paw-pink-50/50 hover:to-paw-butter-100/60 transition-all duration-300 flex flex-col justify-between overflow-hidden"
        >
          {/* Animated Pop-up Badge on Hover */}
          <span className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 -translate-y-1 group-hover:translate-y-0 transition-all duration-300 bg-paw-pink-500 text-white text-[10px] font-black px-2.5 py-1 rounded-full border border-paw-ink-900 shadow-tactile-sm rotate-3 flex items-center gap-1">
            ✨ Free Ongkir!
          </span>

          <div>
            <div className="w-12 h-12 rounded-2xl bg-paw-butter-100 border-2 border-paw-ink-900 flex items-center justify-center text-2xl shadow-tactile-sm mb-4 group-hover:scale-125 group-hover:rotate-12 group-hover:bg-paw-butter-200 transition-all duration-300">
              🛍️📦
            </div>
            <h3 className="font-extrabold text-lg text-paw-ink-900 mb-1 group-hover:text-paw-pink-600 transition-colors">
              Combined Pickup Petshop
            </h3>
            <p className="text-xs text-paw-ink-500 leading-relaxed mb-4 group-hover:text-paw-ink-700 transition-colors">
              Beli snack creamy, pasir tofu, atau vitamin, dan ambil langsung sekaligus saat menjemput anabul di resepsionis PAWPIE (Bebas Ongkir).
            </p>
          </div>

          <div className="pt-2">
            <button
              type="button"
              className="text-xs font-black text-paw-ink-900 group-hover:text-white bg-paw-cream-100 group-hover:bg-paw-pink-500 px-3.5 py-2 rounded-xl border-2 border-paw-ink-900 shadow-tactile-sm group-hover:shadow-tactile transition-all flex items-center gap-1.5 self-start"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Buka Katalog Produk</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform duration-200" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
