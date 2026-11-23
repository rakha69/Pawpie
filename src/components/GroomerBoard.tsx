import React, { useState } from 'react';
import { Booking, GroomingStatus } from '../types';
import { Scissors, AlertTriangle, CheckCircle, Clock, Sparkles, User, RefreshCw } from 'lucide-react';
import { handleImageError } from '../utils/imageFallback';
import confetti from 'canvas-confetti';

interface GroomerBoardProps {
  bookings: Booking[];
  onUpdateStatus: (bookingId: string, newStatus: GroomingStatus) => void;
  onAdvanceStep: (bookingId: string) => void;
}

export const GroomerBoard: React.FC<GroomerBoardProps> = ({
  bookings,
  onUpdateStatus,
  onAdvanceStep,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterDate, setFilterDate] = useState('2026-11-16');

  const filteredBookings = bookings.filter((b) => {
    const matchesSearch =
      b.petName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.bookingCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.packageName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  const queueBookings = filteredBookings.filter((b) => b.status === 'QUEUE');
  const inProgressBookings = filteredBookings.filter((b) => b.status === 'IN_PROGRESS');
  const readyBookings = filteredBookings.filter((b) => b.status === 'READY_FOR_PICKUP');

  const handleStartGrooming = (id: string) => {
    onUpdateStatus(id, 'IN_PROGRESS');
  };

  const handleMarkReady = (id: string) => {
    onUpdateStatus(id, 'READY_FOR_PICKUP');
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.5 },
      colors: ['#22C55E', '#FB4F7D', '#FEF08A'],
    });
  };

  const handleComplete = (id: string) => {
    onUpdateStatus(id, 'COMPLETED');
  };

  return (
    <div 
      data-requirement="F-08 F-09 F-11 NF-05"
      className="max-w-7xl mx-auto my-6 px-4"
    >
      {/* Top Groomer Operational Bar */}
      <div className="bg-white border-2 border-paw-ink-900 rounded-3xl p-5 shadow-tactile mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-paw-matcha-500 animate-pulse" />
            <h2 className="text-xl sm:text-2xl font-extrabold text-paw-ink-900">
              Groomer Station: Daily Kanban Board ✂️
            </h2>
          </div>
          <p className="text-xs text-paw-ink-500 mt-0.5">
            Target sentuh besar & peringatan temperamen anabul dengan kontras tinggi.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari anabul / resi..."
            className="px-4 py-2 rounded-xl border-2 border-paw-ink-200 focus:border-paw-ink-900 text-xs font-semibold bg-paw-cream-50"
          />
          <div className="flex items-center gap-1.5 bg-paw-pink-100 px-3 py-1.5 rounded-xl border border-paw-pink-300 text-xs font-bold text-paw-pink-700">
            <span>📅 {filterDate}</span>
          </div>
        </div>
      </div>

      {/* 3-Column Kanban Board */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* COLUMN 1: MENUNGGU ANTREAN */}
        <div className="bg-paw-cream-50 border-2 border-paw-ink-900 rounded-blob p-4 sm:p-5 shadow-tactile flex flex-col min-h-[500px]">
          <div className="flex items-center justify-between pb-3 mb-4 border-b-2 border-paw-ink-900">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-paw-butter-400 border border-paw-ink-900" />
              <h3 className="font-extrabold text-sm text-paw-ink-900 uppercase tracking-wider">
                Menunggu Antrean ({queueBookings.length})
              </h3>
            </div>
            <span className="text-[10px] bg-white font-mono font-bold px-2 py-0.5 rounded-full border border-paw-ink-200">
              Check-in
            </span>
          </div>

          <div className="space-y-4 flex-1">
            {queueBookings.length === 0 ? (
              <div className="h-40 flex flex-col items-center justify-center text-center text-paw-ink-300 text-xs font-bold border-2 border-dashed border-paw-ink-200 rounded-2xl p-4">
                Tidak ada anabul mengantre saat ini ✨
              </div>
            ) : (
              queueBookings.map((b) => (
                <div
                  key={b.id}
                  className="bg-white border-2 border-paw-ink-900 rounded-2xl p-4 shadow-tactile hover:-translate-y-0.5 transition-all"
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="bg-paw-cream-200 font-mono text-[10px] font-bold px-2 py-0.5 rounded border border-paw-ink-300 text-paw-ink-700">
                      Slot: {b.timeSlot} WIB
                    </span>
                    <span className="text-[10px] font-bold text-paw-pink-600 bg-paw-pink-100 px-2 py-0.5 rounded-full">
                      {b.bookingCode}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 mb-3">
                    <img
                      src={b.petAvatar}
                      alt={b.petName}
                      onError={handleImageError}
                      className="w-14 h-14 rounded-2xl object-cover border-2 border-paw-ink-900 shrink-0 shadow-tactile-sm"
                    />
                    <div>
                      <h4 className="font-extrabold text-base text-paw-ink-900">{b.petName}</h4>
                      <p className="text-xs text-paw-ink-500">{b.petBreed}</p>
                      <p className="text-[11px] font-bold text-paw-pink-600">{b.packageName}</p>
                      <p className="text-[10px] text-paw-ink-700 font-semibold mt-1 bg-paw-cream-200 px-2 py-0.5 rounded border border-paw-ink-200 inline-block">
                        👤 Pemilik: <strong className="text-paw-pink-600">{b.customerName || 'Sarah & Milo'}</strong> {b.customerPhone ? `(${b.customerPhone})` : ''}
                      </p>
                    </div>
                  </div>

                  {/* High-Contrast Temperament Caution Alert */}
                  {b.specialNotes && (
                    <div className="bg-amber-100 border-2 border-amber-500 text-amber-950 p-2.5 rounded-xl text-xs font-bold flex items-start gap-2 mb-3">
                      <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <span>{b.specialNotes}</span>
                    </div>
                  )}

                  {/* Primary Large Touch Target Action */}
                  <button
                    onClick={() => handleStartGrooming(b.id)}
                    className="w-full py-3 px-4 rounded-xl bg-paw-matcha-500 hover:bg-paw-matcha-700 text-white font-extrabold text-xs sm:text-sm border-2 border-paw-ink-900 shadow-tactile-sm transition-all flex items-center justify-center gap-2"
                  >
                    <Scissors className="w-4 h-4" />
                    Mulai Pengerjaan Anabul
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* COLUMN 2: SEDANG DIKERJAKAN */}
        <div className="bg-paw-pink-50 border-2 border-paw-ink-900 rounded-blob p-4 sm:p-5 shadow-tactile flex flex-col min-h-[500px]">
          <div className="flex items-center justify-between pb-3 mb-4 border-b-2 border-paw-ink-900">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-paw-pink-500 border border-paw-ink-900 animate-ping" />
              <h3 className="font-extrabold text-sm text-paw-ink-900 uppercase tracking-wider">
                Sedang Dikerjakan ({inProgressBookings.length})
              </h3>
            </div>
            <span className="text-[10px] bg-paw-pink-200 font-mono font-bold px-2 py-0.5 rounded-full border border-paw-pink-400 text-paw-pink-800">
              Live Bath & Cut
            </span>
          </div>

          <div className="space-y-4 flex-1">
            {inProgressBookings.length === 0 ? (
              <div className="h-40 flex flex-col items-center justify-center text-center text-paw-ink-300 text-xs font-bold border-2 border-dashed border-paw-ink-200 rounded-2xl p-4">
                Belum ada anabul di meja grooming
              </div>
            ) : (
              inProgressBookings.map((b) => {
                const completedSteps = b.steps.filter((s) => s.done).length;
                return (
                  <div
                    key={b.id}
                    className="bg-white border-2 border-paw-ink-900 rounded-2xl p-4 shadow-tactile relative"
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <span className="bg-paw-pink-500 text-white font-mono text-[10px] font-black px-2 py-0.5 rounded border border-paw-ink-900">
                        In Progress ({completedSteps}/5)
                      </span>
                      <span className="text-[10px] font-bold text-paw-ink-700 bg-paw-cream-100 px-2 py-0.5 rounded-full border border-paw-ink-200">
                        {b.bookingCode}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 mb-3">
                      <img
                        src={b.petAvatar}
                        alt={b.petName}
                        onError={handleImageError}
                        className="w-14 h-14 rounded-2xl object-cover border-2 border-paw-ink-900 shrink-0 shadow-tactile-sm"
                      />
                      <div>
                        <h4 className="font-extrabold text-base text-paw-ink-900">{b.petName}</h4>
                        <p className="text-xs text-paw-ink-500">{b.petBreed}</p>
                        <p className="text-[11px] font-bold text-paw-pink-600">{b.packageName}</p>
                        <p className="text-[10px] text-paw-ink-700 font-semibold mt-1 bg-paw-cream-200 px-2 py-0.5 rounded border border-paw-ink-200 inline-block">
                          👤 Pemilik: <strong className="text-paw-pink-600">{b.customerName || 'Sarah & Milo'}</strong> {b.customerPhone ? `(${b.customerPhone})` : ''}
                        </p>
                      </div>
                    </div>

                    {/* Progress Micro Steps List */}
                    <div className="bg-paw-cream-50 p-2.5 rounded-xl border border-paw-ink-100 mb-3 space-y-1.5">
                      {b.steps.map((st, i) => (
                        <div key={st.id} className="flex items-center justify-between text-[11px]">
                          <span className={`${st.done ? 'line-through text-paw-ink-400' : st.inProgress ? 'font-extrabold text-paw-pink-600' : 'text-paw-ink-600'}`}>
                            {i + 1}. {st.title}
                          </span>
                          {st.done ? (
                            <span className="text-paw-matcha-700 font-bold">✓ Selesai</span>
                          ) : st.inProgress ? (
                            <span className="text-paw-pink-600 font-bold animate-pulse">● Aktif</span>
                          ) : null}
                        </div>
                      ))}
                    </div>

                    {/* Operational Buttons */}
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => onAdvanceStep(b.id)}
                        className="py-2.5 px-3 rounded-xl bg-paw-cream-100 hover:bg-paw-cream-200 text-paw-ink-900 font-extrabold text-xs border border-paw-ink-900 flex items-center justify-center gap-1"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        Next Step
                      </button>
                      <button
                        onClick={() => handleMarkReady(b.id)}
                        className="py-2.5 px-3 rounded-xl bg-paw-matcha-500 hover:bg-paw-matcha-700 text-white font-extrabold text-xs border border-paw-ink-900 shadow-tactile-sm flex items-center justify-center gap-1"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        Siap Dijemput
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* COLUMN 3: SIAP DIJEMPUT */}
        <div className="bg-paw-matcha-50 border-2 border-paw-ink-900 rounded-blob p-4 sm:p-5 shadow-tactile flex flex-col min-h-[500px]">
          <div className="flex items-center justify-between pb-3 mb-4 border-b-2 border-paw-ink-900">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-paw-matcha-500 border border-paw-ink-900" />
              <h3 className="font-extrabold text-sm text-paw-ink-900 uppercase tracking-wider">
                Siap Dijemput ({readyBookings.length})
              </h3>
            </div>
            <span className="text-[10px] bg-paw-matcha-200 font-mono font-bold px-2 py-0.5 rounded-full border border-paw-matcha-400 text-paw-matcha-800">
              Lobi Depan
            </span>
          </div>

          <div className="space-y-4 flex-1">
            {readyBookings.length === 0 ? (
              <div className="h-40 flex flex-col items-center justify-center text-center text-paw-ink-300 text-xs font-bold border-2 border-dashed border-paw-ink-200 rounded-2xl p-4">
                Belum ada anabul yang selesai ditata
              </div>
            ) : (
              readyBookings.map((b) => (
                <div
                  key={b.id}
                  className="bg-white border-2 border-paw-ink-900 rounded-2xl p-4 shadow-tactile hover:-translate-y-0.5 transition-all"
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="bg-paw-matcha-100 text-paw-matcha-700 border border-paw-matcha-400 text-[10px] font-extrabold px-2 py-0.5 rounded">
                      ✨ Wangi & Rapi
                    </span>
                    <span className="text-[10px] font-mono text-paw-ink-500">{b.bookingCode}</span>
                  </div>

                  <div className="flex items-center gap-3 mb-3">
                    <img
                      src={b.petAvatar}
                      alt={b.petName}
                      onError={handleImageError}
                      className="w-14 h-14 rounded-2xl object-cover border-2 border-paw-ink-900 shrink-0 shadow-tactile-sm"
                    />
                    <div>
                      <h4 className="font-extrabold text-base text-paw-ink-900">{b.petName}</h4>
                      <p className="text-xs text-paw-ink-500">{b.petBreed}</p>
                      <p className="text-[11px] font-bold text-paw-matcha-700">Sudah Selesai Semua Tahapan</p>
                      <p className="text-[10px] text-paw-ink-700 font-semibold mt-1 bg-paw-cream-200 px-2 py-0.5 rounded border border-paw-ink-200 inline-block">
                        👤 Pemilik: <strong className="text-paw-pink-600">{b.customerName || 'Sarah & Milo'}</strong> {b.customerPhone ? `(${b.customerPhone})` : ''}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => handleComplete(b.id)}
                    className="w-full py-2.5 px-4 rounded-xl bg-paw-ink-900 text-white font-extrabold text-xs hover:bg-paw-ink-700 transition-all flex items-center justify-center gap-2"
                  >
                    <CheckCircle className="w-4 h-4 text-paw-matcha-400" />
                    Telah Diserahkan ke Pemilik (Selesai)
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
