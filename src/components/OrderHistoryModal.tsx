import React, { useState, useMemo } from 'react';
import { Booking, User } from '../types';
import { 
  X, 
  Receipt, 
  Clock, 
  CheckCircle2, 
  RotateCcw, 
  Sparkles, 
  Radio, 
  Calendar,
  AlertCircle,
  ArrowRight,
  ExternalLink
} from 'lucide-react';
import { handleImageError } from '../utils/imageFallback';

interface OrderHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookings: Booking[];
  currentUser: User | null;
  onGoToBooking: () => void;
  onViewTracker: (bookingId?: string) => void;
}

export const OrderHistoryModal: React.FC<OrderHistoryModalProps> = ({
  isOpen,
  onClose,
  bookings,
  currentUser,
  onGoToBooking,
  onViewTracker,
}) => {
  const [filterTab, setFilterTab] = useState<'ALL' | 'ACTIVE' | 'COMPLETED' | 'REFUNDED'>('ALL');

  // Filter bookings belonging exclusively to current user
  const userBookings = useMemo(() => {
    if (!currentUser) return [];
    if (currentUser.id === 'usr-customer') {
      return bookings.filter((b) => !b.customerId || b.customerId === 'usr-customer');
    }
    return bookings.filter((b) => b.customerId === currentUser.id);
  }, [bookings, currentUser]);

  const activeCount = userBookings.filter(
    (b) => b.status === 'QUEUE' || b.status === 'IN_PROGRESS' || b.status === 'READY_FOR_PICKUP'
  ).length;
  const completedCount = userBookings.filter((b) => b.status === 'COMPLETED').length;
  const refundedCount = userBookings.filter((b) => b.status === 'CANCELLED').length;

  const filteredBookings = useMemo(() => {
    if (filterTab === 'ACTIVE') {
      return userBookings.filter(
        (b) => b.status === 'QUEUE' || b.status === 'IN_PROGRESS' || b.status === 'READY_FOR_PICKUP'
      );
    }
    if (filterTab === 'COMPLETED') {
      return userBookings.filter((b) => b.status === 'COMPLETED');
    }
    if (filterTab === 'REFUNDED') {
      return userBookings.filter((b) => b.status === 'CANCELLED');
    }
    return userBookings;
  }, [userBookings, filterTab]);

  if (!isOpen) return null;

  return (
    <div 
      data-requirement="F-17"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto animate-fade-in"
    >
      <div className="bg-white border-2 border-paw-ink-900 rounded-blob max-w-3xl w-full p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b-2 border-paw-ink-100 mb-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-paw-pink-100 border-2 border-paw-ink-900 flex items-center justify-center text-paw-pink-600 shadow-tactile-sm">
              <Receipt className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <h3 className="font-extrabold text-xl text-paw-ink-900">
                Riwayat Pesanan & Refund
              </h3>
              <p className="text-xs text-paw-ink-500">
                Daftar transaksi spa anabul milik <span className="font-bold text-paw-pink-600">{currentUser?.name || 'Pelanggan'}</span>.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full border-2 border-paw-ink-900 bg-white font-bold flex items-center justify-center hover:bg-paw-pink-100 text-xs shadow-tactile-sm transition-all"
            aria-label="Tutup"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-4 shrink-0 text-xs font-bold">
          <button
            onClick={() => setFilterTab('ALL')}
            className={`px-3.5 py-1.5 rounded-xl border-2 transition-all flex items-center gap-1.5 shrink-0 ${
              filterTab === 'ALL'
                ? 'bg-paw-pink-500 text-white border-paw-ink-900 shadow-tactile-sm'
                : 'bg-white text-paw-ink-700 border-paw-ink-100 hover:border-paw-ink-900'
            }`}
          >
            <span>Semua</span>
            <span className="bg-black/10 px-1.5 py-0.2 rounded-full text-[10px]">
              {userBookings.length}
            </span>
          </button>
          <button
            onClick={() => setFilterTab('ACTIVE')}
            className={`px-3.5 py-1.5 rounded-xl border-2 transition-all flex items-center gap-1.5 shrink-0 ${
              filterTab === 'ACTIVE'
                ? 'bg-paw-matcha-500 text-white border-paw-ink-900 shadow-tactile-sm'
                : 'bg-white text-paw-ink-700 border-paw-ink-100 hover:border-paw-ink-900'
            }`}
          >
            <Radio className="w-3 h-3" />
            <span>Sedang Berjalan</span>
            <span className="bg-black/10 px-1.5 py-0.2 rounded-full text-[10px]">
              {activeCount}
            </span>
          </button>
          <button
            onClick={() => setFilterTab('COMPLETED')}
            className={`px-3.5 py-1.5 rounded-xl border-2 transition-all flex items-center gap-1.5 shrink-0 ${
              filterTab === 'COMPLETED'
                ? 'bg-blue-600 text-white border-paw-ink-900 shadow-tactile-sm'
                : 'bg-white text-paw-ink-700 border-paw-ink-100 hover:border-paw-ink-900'
            }`}
          >
            <CheckCircle2 className="w-3 h-3" />
            <span>Selesai</span>
            <span className="bg-black/10 px-1.5 py-0.2 rounded-full text-[10px]">
              {completedCount}
            </span>
          </button>
          <button
            onClick={() => setFilterTab('REFUNDED')}
            className={`px-3.5 py-1.5 rounded-xl border-2 transition-all flex items-center gap-1.5 shrink-0 ${
              filterTab === 'REFUNDED'
                ? 'bg-red-500 text-white border-paw-ink-900 shadow-tactile-sm'
                : 'bg-white text-paw-ink-700 border-paw-ink-100 hover:border-paw-ink-900'
            }`}
          >
            <RotateCcw className="w-3 h-3" />
            <span>Refund / Dibatalkan</span>
            <span className="bg-black/10 px-1.5 py-0.2 rounded-full text-[10px]">
              {refundedCount}
            </span>
          </button>
        </div>

        {/* Bookings List */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-1">
          {filteredBookings.length === 0 ? (
            <div className="text-center py-12 px-4 bg-paw-cream-50 rounded-2xl border-2 border-dashed border-paw-pink-200">
              <div className="w-14 h-14 rounded-2xl bg-paw-pink-100 border-2 border-paw-ink-900 flex items-center justify-center text-2xl mx-auto mb-3 shadow-tactile-sm">
                📋
              </div>
              <h4 className="font-extrabold text-base text-paw-ink-900 mb-1">
                Belum Ada Riwayat Transaksi
              </h4>
              <p className="text-xs text-paw-ink-500 max-w-sm mx-auto mb-4">
                {filterTab === 'ALL'
                  ? 'Kamu belum memiliki riwayat reservasi salon spa di PAWPIE. Yuk jadwalkan spa wangi untuk anabulmu!'
                  : 'Tidak ada transaksi dengan status ini.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onGoToBooking();
                }}
                className="px-4 py-2 rounded-xl bg-paw-pink-500 text-white font-extrabold text-xs border-2 border-paw-ink-900 shadow-tactile hover:bg-paw-pink-600 transition-all inline-flex items-center gap-1.5"
              >
                <Sparkles className="w-4 h-4" />
                Booking Spa Sekarang
              </button>
            </div>
          ) : (
            filteredBookings.map((booking) => {
              const isCancelled = booking.status === 'CANCELLED';
              const isCompleted = booking.status === 'COMPLETED';
              const isInProgress = booking.status === 'IN_PROGRESS';
              const isReady = booking.status === 'READY_FOR_PICKUP';
              const isQueue = booking.status === 'QUEUE';

              return (
                <div
                  key={booking.id}
                  className={`p-4 sm:p-5 rounded-2xl border-2 border-paw-ink-900 shadow-tactile-sm transition-all bg-white relative ${
                    isCancelled ? 'bg-red-50/30 border-red-300' : ''
                  }`}
                >
                  {/* Top Info Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-paw-ink-100 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-black text-paw-ink-900 bg-paw-cream-200 px-2 py-0.5 rounded-lg border border-paw-ink-200">
                        {booking.bookingCode}
                      </span>
                      <span className="text-xs text-paw-ink-500 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {booking.date} @ {booking.timeSlot} WIB
                      </span>
                    </div>

                    {/* Status Badge */}
                    {isCancelled && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-black bg-red-100 text-red-700 border border-red-300">
                        <RotateCcw className="w-3 h-3" />
                        Dibatalkan & Refund 100%
                      </span>
                    )}
                    {isCompleted && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-black bg-green-100 text-green-700 border border-green-300">
                        <CheckCircle2 className="w-3 h-3" />
                        Selesai Grooming
                      </span>
                    )}
                    {isInProgress && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-black bg-paw-pink-100 text-paw-pink-600 border border-paw-pink-300 animate-pulse">
                        <Radio className="w-3 h-3" />
                        Sedang Dikerjakan
                      </span>
                    )}
                    {isReady && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-black bg-paw-matcha-100 text-paw-matcha-700 border border-paw-matcha-400">
                        ✨ Siap Dijemput
                      </span>
                    )}
                    {isQueue && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-black bg-paw-butter-100 text-paw-ink-900 border border-paw-butter-400">
                        <Clock className="w-3 h-3" />
                        Menunggu Giliran
                      </span>
                    )}
                  </div>

                  {/* Body Content */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={booking.petAvatar}
                        alt={booking.petName}
                        onError={handleImageError}
                        className="w-14 h-14 rounded-2xl object-cover border-2 border-paw-ink-900 shadow-sm shrink-0"
                      />
                      <div>
                        <h4 className="font-extrabold text-sm text-paw-ink-900">
                          {booking.petName}{' '}
                          <span className="text-xs font-normal text-paw-ink-500">
                            ({booking.petBreed})
                          </span>
                        </h4>
                        <p className="text-xs font-bold text-paw-pink-600">
                          {booking.packageName}
                        </p>
                        <p className="text-[11px] text-paw-ink-500 mt-0.5">
                          Metode Bayar:{' '}
                          <span className="font-semibold text-paw-ink-700">
                            {booking.paymentDetails?.methodLabel || (booking.paymentMethod?.toUpperCase() || 'QRIS')}
                          </span>
                        </p>
                      </div>
                    </div>

                    <div className="text-left sm:text-right shrink-0">
                      <span className="text-[10px] text-paw-ink-500 font-bold block">
                        TOTAL BIAYA:
                      </span>
                      <span className="text-base font-extrabold text-paw-ink-900">
                        Rp {booking.packagePrice.toLocaleString('id-ID')}
                      </span>
                    </div>
                  </div>

                  {/* Refund Notice if Cancelled */}
                  {isCancelled && (
                    <div className="mt-3 p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-900 space-y-1 font-sans">
                      <div className="flex items-center gap-1.5 font-bold">
                        <AlertCircle className="w-3.5 h-3.5 text-red-600" />
                        <span>Bukti Pengembalian Dana (100% Refund):</span>
                      </div>
                      <p className="text-[11px] text-red-800">
                        Dana sebesar <strong>Rp {booking.packagePrice.toLocaleString('id-ID')}</strong> telah dikembalikan via{' '}
                        <strong>{booking.refundMethod || 'Metode Pembayaran Asal'}</strong>.
                      </p>
                      <div className="text-[11px] text-red-700 flex flex-wrap gap-x-3">
                        <span>Alasan: <em>{booking.cancelReason || 'Permintaan Pelanggan'}</em></span>
                        {booking.cancelledAt && <span>Waktu: <em>{booking.cancelledAt}</em></span>}
                      </div>
                    </div>
                  )}

                  {/* Bottom Action Footer */}
                  <div className="mt-4 pt-3 border-t border-paw-ink-100 flex items-center justify-between gap-2">
                    <span className="text-[11px] text-paw-ink-500 font-medium">
                      Groomer: <strong>{booking.groomerName}</strong>
                    </span>

                    {(isInProgress || isReady || isQueue) && (
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onViewTracker(booking.id);
                        }}
                        className="px-3 py-1.5 rounded-xl bg-paw-matcha-500 hover:bg-paw-matcha-700 text-white font-extrabold text-xs border border-paw-ink-900 shadow-tactile-sm flex items-center gap-1.5 transition-all"
                      >
                        <Radio className="w-3.5 h-3.5" />
                        Pantau di Live Tracker →
                      </button>
                    )}

                    {(isCompleted || isCancelled) && (
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onGoToBooking();
                        }}
                        className="px-3 py-1.5 rounded-xl bg-paw-pink-50 hover:bg-paw-pink-100 text-paw-pink-600 font-extrabold text-xs border border-paw-pink-300 flex items-center gap-1.5 transition-all"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        Pesan Ulang Paket
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
