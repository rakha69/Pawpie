import React, { useState } from 'react';
import { Booking, TimeSlot } from '../types';
import { 
  Check, 
  Clock, 
  Radio, 
  Phone, 
  Sparkles, 
  AlertCircle, 
  Heart, 
  Scissors, 
  ShieldCheck,
  Calendar,
  DollarSign,
  AlertTriangle,
  RotateCcw,
  CheckCircle2,
  X
} from 'lucide-react';
import { handleImageError } from '../utils/imageFallback';
import confetti from 'canvas-confetti';

interface LiveTrackerProps {
  bookings: Booking[];
  slots?: TimeSlot[];
  onAdvanceStep: (bookingId: string) => void;
  onGoToBooking: () => void;
  onSwitchToGroomer: () => void;
  onRescheduleBooking?: (bookingId: string, newDate: string, newTimeSlot: string) => void;
  onCancelAndRefund?: (bookingId: string, reason: string) => void;
  currentUserId?: string;
  onOpenHistory?: () => void;
}

// Generate 7 upcoming dates dynamically based on current local date
const generateUpcomingDates = () => {
  const daysOfWeek = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Ags', 'Sep', 'Okt', 'Nov', 'Des'];

  const results = [];
  const now = new Date();

  for (let i = 0; i < 7; i++) {
    const target = new Date(now);
    target.setDate(now.getDate() + i);

    const year = target.getFullYear();
    const month = String(target.getMonth() + 1).padStart(2, '0');
    const day = String(target.getDate()).padStart(2, '0');
    const dateStr = `${year}-${month}-${day}`;

    let dayLabel = daysOfWeek[target.getDay()];
    if (i === 0) dayLabel = 'Hari Ini';
    else if (i === 1) dayLabel = 'Besok';

    const dateLabel = `${target.getDate()} ${monthNames[target.getMonth()]}`;

    results.push({
      date: dateStr,
      day: dayLabel,
      label: dateLabel,
    });
  }

  return results;
};

export const LiveTracker: React.FC<LiveTrackerProps> = ({
  bookings,
  slots = [],
  onAdvanceStep,
  onGoToBooking,
  onSwitchToGroomer,
  onRescheduleBooking,
  onCancelAndRefund,
  currentUserId,
  onOpenHistory,
}) => {
  // Helper to check ownership
  const isOwnerBooking = (b: Booking) =>
    b.customerId === currentUserId || (!b.customerId && currentUserId === 'usr-customer');

  // Filter active bookings:
  // - Exclude COMPLETED and CANCELLED
  // - If READY_FOR_PICKUP, only display for the owner (or admin)
  const activeBookings = bookings.filter((b) => {
    if (b.status === 'COMPLETED' || b.status === 'CANCELLED') return false;
    if (b.status === 'READY_FOR_PICKUP') {
      return isOwnerBooking(b) || currentUserId === 'usr-admin';
    }
    return true;
  });

  const currentlyWorkingBooking = activeBookings.find((b) => b.status === 'IN_PROGRESS');

  const [selectedBookingId, setSelectedBookingId] = useState<string>(() => {
    return currentlyWorkingBooking?.id || activeBookings[0]?.id || '';
  });

  // Keep selectedBookingId synced with active bookings or auto-switch to in-progress animal
  React.useEffect(() => {
    const isSelectedActive = activeBookings.some((b) => b.id === selectedBookingId);
    if (!isSelectedActive && activeBookings.length > 0) {
      setSelectedBookingId(currentlyWorkingBooking?.id || activeBookings[0].id);
    }
  }, [activeBookings, currentlyWorkingBooking, selectedBookingId]);

  // Modals state
  const [isRescheduleOpen, setIsRescheduleOpen] = useState<boolean>(false);
  const [isRefundOpen, setIsRefundOpen] = useState<boolean>(false);

  const availableDates = React.useMemo(() => generateUpcomingDates(), []);
  const currentBooking = activeBookings.find((b) => b.id === selectedBookingId) || activeBookings[0] || null;

  // Reschedule Form state
  const [targetDate, setTargetDate] = useState<string>(() => currentBooking?.date || availableDates[0]?.date || '');
  const [targetSlot, setTargetSlot] = useState<string>(() => currentBooking?.timeSlot || '11:00');

  // Refund Form state
  const [refundReason, setRefundReason] = useState<string>('Anabul kurang enak badan / butuh istirahat');
  const [customRefundReason, setCustomRefundReason] = useState<string>('');

  if (!currentBooking) {
    return (
      <div className="max-w-2xl mx-auto my-12 p-8 bg-white border-2 border-paw-ink-900 rounded-blob shadow-tactile text-center">
        <div className="w-16 h-16 mx-auto rounded-full bg-paw-pink-100 border-2 border-paw-ink-900 flex items-center justify-center text-3xl mb-4">
          🐾
        </div>
        <h3 className="text-xl font-extrabold text-paw-ink-900 mb-2">
          Belum Ada Antrean Aktif di Salon
        </h3>
        <p className="text-sm text-paw-ink-500 mb-6 max-w-md mx-auto">
          Tidak ada anabul yang sedang dalam antrean atau pengerjaan saat ini. Kamu bisa melihat riwayat pesananmu atau booking jadwal baru!
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={onGoToBooking}
            className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-paw-pink-500 text-white font-extrabold border-2 border-paw-ink-900 shadow-tactile hover:bg-paw-pink-600 transition-all inline-flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            Booking Grooming Sekarang
          </button>
          {onOpenHistory && (
            <button
              onClick={onOpenHistory}
              className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-white text-paw-ink-900 font-extrabold border-2 border-paw-ink-900 shadow-tactile hover:bg-paw-cream-100 transition-all inline-flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4 text-paw-pink-500" />
              Lihat Riwayat Pesanan Saya
            </button>
          )}
        </div>
      </div>
    );
  }

  const isCancelled = currentBooking.status === 'CANCELLED';
  const isReady = currentBooking.status === 'READY_FOR_PICKUP';
  const isInProgress = currentBooking.status === 'IN_PROGRESS';
  const isQueue = currentBooking.status === 'QUEUE';
  const isOwner = !currentBooking.customerId || currentBooking.customerId === currentUserId || currentUserId === 'usr-admin';

  const handleConfirmReschedule = () => {
    if (!targetDate || !targetSlot) return;
    if (onRescheduleBooking) {
      onRescheduleBooking(currentBooking.id, targetDate, targetSlot);
      confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
    }
    setIsRescheduleOpen(false);
  };

  const handleConfirmRefund = () => {
    const finalReason = refundReason === 'Lainnya' ? (customRefundReason || 'Alasan Pribadi') : refundReason;
    if (onCancelAndRefund) {
      onCancelAndRefund(currentBooking.id, finalReason);
    }
    setIsRefundOpen(false);
  };

  return (
    <div 
      data-requirement="F-10 F-11 F-12 F-13 NF-06"
      className="max-w-4xl mx-auto my-6 px-4"
    >
      {/* Sleek Selector for active bookings (Only when > 1 active booking) */}
      {activeBookings.length > 1 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-4">
          <span className="text-xs font-extrabold text-paw-ink-500 shrink-0">
            Pilih Anabul:
          </span>
          {activeBookings.map((b) => {
            const isSelected = selectedBookingId === b.id;
            const isWorking = b.status === 'IN_PROGRESS';
            const isReady = b.status === 'READY_FOR_PICKUP';

            return (
              <button
                key={b.id}
                onClick={() => setSelectedBookingId(b.id)}
                className={`px-3.5 py-1.5 rounded-2xl border-2 font-bold text-xs flex items-center gap-2 transition-all shrink-0 ${
                  isSelected
                    ? 'border-paw-ink-900 bg-paw-pink-500 text-white shadow-tactile-sm'
                    : 'border-paw-ink-200 bg-white text-paw-ink-700 hover:border-paw-ink-900'
                }`}
              >
                <img
                  src={b.petAvatar}
                  alt={b.petName}
                  onError={handleImageError}
                  className="w-4 h-4 rounded-full object-cover border border-paw-ink-900 shrink-0"
                />
                <span>{b.petName}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                  isSelected
                    ? 'bg-white/20 text-white'
                    : isWorking
                    ? 'bg-paw-pink-100 text-paw-pink-600'
                    : isReady
                    ? 'bg-paw-matcha-100 text-paw-matcha-700'
                    : 'bg-paw-butter-100 text-paw-ink-900'
                }`}>
                  {isWorking ? '● Dikerjakan' : isReady ? '✨ Siap Jemput' : 'Antre'}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Hero Header Card */}
      <div className="bg-white border-2 border-paw-ink-900 rounded-blob p-6 sm:p-8 shadow-tactile mb-6 relative overflow-hidden">
        {/* Playful background water bubble pattern */}
        <div className="absolute top-0 right-0 w-36 h-36 bg-paw-pink-100 rounded-full blur-2xl -z-0 opacity-70 pointer-events-none" />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img
                src={currentBooking.petAvatar}
                alt={currentBooking.petName}
                onError={handleImageError}
                className="w-20 h-20 rounded-2xl object-cover border-2 border-paw-ink-900 shadow-tactile"
              />
              <span className="absolute -bottom-2 -right-2 bg-paw-cream-50 border-2 border-paw-ink-900 text-xs px-2 py-0.5 rounded-full font-bold shadow-tactile-sm">
                {currentBooking.petSpecies?.toLowerCase() === 'cat' ? '🐱' : currentBooking.petSpecies?.toLowerCase() === 'dog' ? '🐶' : currentBooking.petSpecies?.toLowerCase() === 'monkey' ? '🐵' : currentBooking.petSpecies?.toLowerCase() === 'rabbit' ? '🐰' : '🐾'}
              </span>
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <h2 className="text-2xl font-extrabold text-paw-ink-900">
                  {currentBooking.petName}
                </h2>
                <span className="text-xs bg-paw-pink-100 text-paw-pink-700 font-bold px-2.5 py-0.5 rounded-full border border-paw-pink-300">
                  {currentBooking.petBreed}
                </span>
                <span className="text-xs bg-paw-cream-200 text-paw-ink-900 font-extrabold px-2.5 py-0.5 rounded-full border border-paw-ink-300 flex items-center gap-1 shadow-tactile-sm">
                  👤 Pemilik: <strong className="text-paw-pink-600">{currentBooking.customerName || 'Sarah & Milo'}</strong>
                  {currentBooking.customerPhone && (
                    <span className="text-paw-ink-500 font-normal ml-0.5">({currentBooking.customerPhone})</span>
                  )}
                </span>
              </div>
              <p className="text-xs font-bold text-paw-ink-500">
                Paket: <span className="text-paw-ink-900">{currentBooking.packageName}</span>
              </p>
              <p className="text-[11px] text-paw-ink-500 mt-0.5 font-mono">
                Kode: {currentBooking.bookingCode} • Jadwal: <span className="font-bold text-paw-pink-600">{currentBooking.date} @ {currentBooking.timeSlot} WIB</span>
              </p>
              <div className="flex flex-wrap items-center gap-2 mt-1.5">
                <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border flex items-center gap-1 ${
                  currentBooking.paymentStatus === 'VERIFIED'
                    ? 'text-emerald-800 bg-emerald-100 border-emerald-300'
                    : currentBooking.paymentStatus === 'REFUNDED'
                    ? 'text-red-800 bg-red-100 border-red-300'
                    : 'text-amber-800 bg-amber-100 border-amber-300'
                }`}>
                  <Check className="w-3 h-3 stroke-[3]" />
                  {currentBooking.paymentStatus === 'REFUNDED'
                    ? 'Dana Telah Direfund'
                    : currentBooking.paymentDetails?.methodLabel || (currentBooking.paymentStatus === 'VERIFIED' ? 'Lunas (QRIS PAWPIE)' : 'Bayar di Kasir')}
                </span>
                {currentBooking.paymentDetails?.transactionId && (
                  <span className="text-[10px] font-mono text-paw-ink-500">
                    Trx: {currentBooking.paymentDetails.transactionId}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Current Status Pill */}
          <div className="flex flex-col items-start sm:items-end gap-2">
            {isCancelled && (
              <div className="bg-red-100 text-red-800 border-2 border-red-400 px-4 py-2 rounded-2xl font-extrabold text-sm shadow-tactile-sm flex items-center gap-2">
                <span>✕</span>
                DIBATALKAN & REFUND
              </div>
            )}
            {isReady && !isCancelled && (
              <div className="bg-paw-matcha-100 text-paw-matcha-700 border-2 border-paw-matcha-500 px-4 py-2 rounded-2xl font-extrabold text-sm shadow-tactile-sm flex items-center gap-1.5 animate-bounce">
                <Sparkles className="w-4 h-4" />
                SIAP DIJEMPUT
              </div>
            )}
            {isInProgress && !isCancelled && (
              <div className="bg-paw-pink-100 text-paw-pink-600 border-2 border-paw-pink-400 px-4 py-2 rounded-2xl font-extrabold text-sm shadow-tactile-sm flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-paw-pink-500 animate-ping" />
                SEDANG DIKERJAKAN GROOMER
              </div>
            )}
            {isQueue && !isCancelled && (
              <div className="bg-paw-butter-100 text-paw-ink-900 border-2 border-paw-butter-400 px-4 py-2 rounded-2xl font-extrabold text-sm shadow-tactile-sm flex items-center gap-2">
                <Clock className="w-4 h-4 text-paw-butter-500" />
                MENUNGGU GILIRAN ANTREAN
              </div>
            )}
            <span className="text-[11px] text-paw-ink-500 font-medium">
              Penanggung Jawab: <span className="font-bold text-paw-ink-900">{currentBooking.groomerName}</span>
            </span>
          </div>
        </div>

        {/* Reschedule & Refund Actions for Customer - HANYA MUNCUL JIKA ANABUL MASIH MENUNGGU ANTREAN (QUEUE) */}
        {isOwner && isQueue && !isCancelled && (
          <div className="mt-4 pt-4 border-t-2 border-paw-ink-100 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setTargetDate(currentBooking.date);
                  setTargetSlot(currentBooking.timeSlot);
                  setIsRescheduleOpen(true);
                }}
                className="px-3.5 py-1.5 rounded-xl bg-white hover:bg-paw-pink-50 text-paw-ink-900 font-extrabold text-xs border border-paw-ink-900 shadow-tactile-sm flex items-center gap-1.5 transition-all"
              >
                <Calendar className="w-3.5 h-3.5 text-paw-pink-500" />
                <span>Reschedule Jadwal</span>
              </button>
              <button
                type="button"
                onClick={() => setIsRefundOpen(true)}
                className="px-3.5 py-1.5 rounded-xl bg-white hover:bg-red-50 text-red-600 font-extrabold text-xs border border-red-300 hover:border-red-500 shadow-tactile-sm flex items-center gap-1.5 transition-all"
              >
                <DollarSign className="w-3.5 h-3.5 text-red-500" />
                <span>Batalkan & Refund 100%</span>
              </button>
            </div>

            {currentBooking.rescheduledAt && (
              <span className="text-[10px] text-paw-pink-600 font-bold bg-paw-pink-50 px-2.5 py-1 rounded-full border border-paw-pink-200">
                Pernah di-reschedule: {currentBooking.rescheduledAt}
              </span>
            )}
          </div>
        )}

        {/* Timeline Section: Tahapan Pengerjaan Anabul Real-time (Bersatu dalam 1 Kolom Terpadu) */}
        <div className="mt-8 pt-6 border-t-2 border-paw-ink-100">
          <div className="mb-6">
            <h3 className="text-lg font-extrabold text-paw-ink-900">
              Tahapan Pengerjaan Anabul Real-time
            </h3>
            <p className="text-xs text-paw-ink-500 mt-0.5">
              Pantau progres perawatan anabul secara transparan langsung dari meja salon.
            </p>
          </div>

        {/* Steps Stepper */}
        <div className="space-y-6 relative before:absolute before:inset-0 before:left-5 before:w-1 before:bg-paw-cream-300 before:z-0">
          {currentBooking.steps.map((step, idx) => {
            return (
              <div key={step.id} className="relative z-10 flex items-start gap-4">
                {/* Circle Icon Indicator */}
                <div
                  className={`w-10 h-10 rounded-full border-2 border-paw-ink-900 flex items-center justify-center font-bold text-sm shrink-0 transition-all ${
                    isCancelled
                      ? 'bg-slate-100 text-slate-400 border-slate-300'
                      : step.done
                      ? 'bg-paw-matcha-500 text-white shadow-tactile-sm'
                      : step.inProgress
                      ? 'bg-paw-pink-500 text-white shadow-tactile-sm animate-pulse'
                      : 'bg-white text-paw-ink-400'
                  }`}
                >
                  {isCancelled ? '✕' : step.done ? <Check className="w-5 h-5 stroke-[3]" /> : idx + 1}
                </div>

                {/* Step Details */}
                <div
                  className={`flex-1 p-4 rounded-2xl border-2 transition-all ${
                    isCancelled
                      ? 'bg-slate-50 border-slate-200 opacity-60'
                      : step.inProgress
                      ? 'bg-paw-pink-50 border-paw-ink-900 shadow-tactile-sm'
                      : step.done
                      ? 'bg-white border-paw-ink-900'
                      : 'bg-paw-cream-50/50 border-paw-ink-100'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                    <h4
                      className={`font-extrabold text-sm ${
                        isCancelled ? 'text-slate-500 line-through' : step.inProgress ? 'text-paw-pink-600' : 'text-paw-ink-900'
                      }`}
                    >
                      {step.title}
                    </h4>
                    {step.timestamp && (
                      <span className="text-[11px] font-mono text-paw-ink-500 bg-white/80 px-2 py-0.5 rounded-md border border-paw-ink-200">
                        {step.timestamp}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-paw-ink-600">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Action simulator for customer testing */}
        {!isCancelled && (
          <div className="mt-8 pt-4 border-t-2 border-dashed border-paw-ink-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-paw-cream-50 p-4 rounded-2xl">
            <div className="text-xs text-paw-ink-500">
              💡 <em>Demo Simulator</em>: Coba majukan status pengerjaan untuk melihat notifikasi otomatis.
            </div>
            <button
              onClick={() => onAdvanceStep(currentBooking.id)}
              className="w-full sm:w-auto px-4 py-2 rounded-xl bg-paw-matcha-500 hover:bg-paw-matcha-700 text-white font-extrabold text-xs border-2 border-paw-ink-900 shadow-tactile-sm transition-all"
            >
              Majukan 1 Langkah Pengerjaan ⚡
            </button>
          </div>
        )}
      </div>
      </div>

      {/* Groomer Notes & Safety Alert */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white border-2 border-paw-ink-900 rounded-3xl p-5 shadow-tactile">
          <div className="flex items-center gap-2 mb-2 text-paw-pink-600 font-extrabold text-sm">
            <Heart className="w-4 h-4 fill-paw-pink-500" />
            Catatan Anabul dari Pemilik
          </div>
          <p className="text-xs text-paw-ink-700 leading-relaxed bg-paw-cream-50 p-3 rounded-xl border border-paw-ink-100">
            "{currentBooking.specialNotes || 'Tidak ada instruksi khusus. Anabul sehat dan siap dimanjakan.'}"
          </p>
        </div>

        <div className="bg-white border-2 border-paw-ink-900 rounded-3xl p-5 shadow-tactile flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2 text-paw-matcha-700 font-extrabold text-sm">
              <Phone className="w-4 h-4" />
              Ada Pertanyaan Langsung ke Resepsionis?
            </div>
            <p className="text-xs text-paw-ink-500 mb-3">
              Petshop kami siap mengirimkan foto atau video anabul via WhatsApp jika Anda cemas.
            </p>
          </div>
          <a
            href={`https://wa.me/6281310214043?text=${encodeURIComponent(`Halo Admin PAWPIE, saya ingin menanyakan kondisi anabul saya (${currentBooking.petName} - No. Resi: ${currentBooking.bookingCode})`)}`}
            target="_blank"
            rel="noreferrer"
            className="w-full py-2.5 px-4 rounded-xl bg-paw-matcha-500 text-white font-extrabold text-xs border-2 border-paw-ink-900 shadow-tactile-sm hover:bg-paw-matcha-700 transition-all flex items-center justify-center gap-2"
          >
            Chat WhatsApp Admin PAWPIE (0813-1021-4043)
          </a>
        </div>
      </div>

      {/* ==================== MODAL RESCHEDULE ==================== */}
      {isRescheduleOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-white border-2 border-paw-ink-900 rounded-3xl max-w-lg w-full p-6 shadow-tactile-lg space-y-4 font-sans">
            <div className="flex items-center justify-between pb-3 border-b-2 border-paw-ink-100">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-paw-pink-100 text-paw-pink-600 border border-paw-ink-900 flex items-center justify-center font-bold">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-base text-paw-ink-900">Reschedule Jadwal Grooming</h3>
                  <p className="text-xs text-paw-ink-500">Pilih tanggal dan jam slot baru untuk {currentBooking.petName}</p>
                </div>
              </div>
              <button
                onClick={() => setIsRescheduleOpen(false)}
                className="w-8 h-8 rounded-full border border-paw-ink-900 bg-white hover:bg-paw-pink-50 flex items-center justify-center font-bold text-xs"
              >
                ✕
              </button>
            </div>

            {/* Date selection */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-paw-ink-700 mb-2">
                Pilih Tanggal Baru:
              </label>
              <div className="flex gap-2 overflow-x-auto pb-2">
                {availableDates.map((d) => (
                  <button
                    key={d.date}
                    type="button"
                    onClick={() => setTargetDate(d.date)}
                    className={`px-3 py-2.5 rounded-xl border-2 text-center min-w-[80px] transition-all text-xs ${
                      targetDate === d.date
                        ? 'border-paw-ink-900 bg-paw-pink-500 text-white shadow-tactile-sm font-black'
                        : 'border-paw-ink-100 bg-white text-paw-ink-700 hover:border-paw-ink-900'
                    }`}
                  >
                    <span className="block text-[10px] opacity-80">{d.day}</span>
                    <span className="block font-extrabold">{d.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Time Slot selection */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-paw-ink-700 mb-2">
                Pilih Jam Slot Kedatangan:
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {slots.map((s) => {
                  const isFull = s.booked >= s.quota;
                  const isSelected = targetSlot === s.time;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      disabled={isFull}
                      onClick={() => setTargetSlot(s.time)}
                      className={`p-2 rounded-xl border-2 text-center transition-all ${
                        isSelected
                          ? 'border-paw-ink-900 bg-paw-pink-500 text-white shadow-tactile-sm'
                          : isFull
                          ? 'border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed opacity-60'
                          : 'border-paw-ink-900 bg-white text-paw-ink-900 hover:bg-paw-pink-50'
                      }`}
                    >
                      <div className="font-mono font-black text-xs">{s.time} WIB</div>
                      <div className="text-[9px] font-bold">
                        {isFull ? 'PENUH' : `Sisa ${s.quota - s.booked}`}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-paw-cream-100 p-3 rounded-xl border border-paw-ink-200 text-xs text-paw-ink-700">
              Jadwal baru: <strong className="text-paw-pink-600">{targetDate} @ {targetSlot} WIB</strong>. Slot lama Anda akan otomatis dilepaskan untuk pelanggan lain.
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsRescheduleOpen(false)}
                className="flex-1 py-2.5 rounded-xl bg-white border border-paw-ink-900 text-xs font-bold hover:bg-paw-pink-50"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleConfirmReschedule}
                className="flex-1 py-2.5 rounded-xl bg-paw-pink-500 text-white font-extrabold text-xs border border-paw-ink-900 shadow-tactile-sm hover:bg-paw-pink-600"
              >
                Konfirmasi Reschedule ✨
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== MODAL BATALKAN & REFUND ==================== */}
      {isRefundOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-white border-2 border-paw-ink-900 rounded-3xl max-w-md w-full p-6 shadow-tactile-lg space-y-4 font-sans">
            <div className="flex items-center justify-between pb-3 border-b-2 border-paw-ink-100">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-red-100 text-red-600 border border-paw-ink-900 flex items-center justify-center font-bold">
                  <DollarSign className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-base text-paw-ink-900">Batalkan & Ajukan Refund 100%</h3>
                  <p className="text-xs text-paw-ink-500">Jaminan uang kembali penuh tanpa potongan</p>
                </div>
              </div>
              <button
                onClick={() => setIsRefundOpen(false)}
                className="w-8 h-8 rounded-full border border-paw-ink-900 bg-white hover:bg-red-50 flex items-center justify-center font-bold text-xs"
              >
                ✕
              </button>
            </div>

            {/* Refund Info Summary */}
            <div className="bg-red-50/70 border border-red-200 p-3.5 rounded-2xl text-xs space-y-1.5 font-mono">
              <div className="flex justify-between">
                <span className="text-paw-ink-600">Kode Booking:</span>
                <span className="font-bold text-paw-ink-900">{currentBooking.bookingCode}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-paw-ink-600">Layanan:</span>
                <span className="font-bold text-paw-ink-900">{currentBooking.packageName}</span>
              </div>
              <div className="flex justify-between pt-1 border-t border-red-200 text-sm font-black">
                <span className="text-red-900">Total Refund:</span>
                <span className="text-red-600">Rp {currentBooking.packagePrice.toLocaleString('id-ID')}</span>
              </div>
              <div className="text-[10px] text-red-700 font-sans mt-1">
                Dana otomatis dikembalikan via {currentBooking.paymentDetails?.methodLabel || 'Metode Pembayaran Asal (QRIS/E-Wallet)'}.
              </div>
            </div>

            {/* Reason selector */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-paw-ink-700 mb-2">
                Pilih Alasan Pembatalan:
              </label>
              <div className="space-y-1.5 text-xs">
                {[
                  'Anabul kurang enak badan / butuh istirahat',
                  'Ada keperluan mendesak di jam tersebut',
                  'Ingin memesan ulang untuk anabul yang lain',
                  'Lainnya',
                ].map((reason) => (
                  <label
                    key={reason}
                    className={`flex items-center gap-2 p-2.5 rounded-xl border cursor-pointer transition-all ${
                      refundReason === reason
                        ? 'bg-red-50 border-red-400 font-bold text-red-900'
                        : 'bg-white border-paw-ink-200 hover:bg-paw-cream-50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="refundReason"
                      checked={refundReason === reason}
                      onChange={() => setRefundReason(reason)}
                      className="w-4 h-4 accent-red-600"
                    />
                    <span>{reason}</span>
                  </label>
                ))}
              </div>

              {refundReason === 'Lainnya' && (
                <input
                  type="text"
                  value={customRefundReason}
                  onChange={(e) => setCustomRefundReason(e.target.value)}
                  placeholder="Tulis alasan pembatalan..."
                  className="w-full mt-2 p-2 rounded-xl border border-paw-ink-900 text-xs font-medium"
                />
              )}
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsRefundOpen(false)}
                className="flex-1 py-2.5 rounded-xl bg-white border border-paw-ink-900 text-xs font-bold hover:bg-paw-pink-50"
              >
                Kembali
              </button>
              <button
                type="button"
                onClick={handleConfirmRefund}
                className="flex-1 py-2.5 rounded-xl bg-red-600 text-white font-extrabold text-xs border border-paw-ink-900 shadow-tactile-sm hover:bg-red-700 transition-all"
              >
                Konfirmasi Refund 100%
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
