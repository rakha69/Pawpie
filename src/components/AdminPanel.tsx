import React, { useState } from 'react';
import { Booking, Product, TimeSlot } from '../types';
import { handleImageError } from '../utils/imageFallback';
import { clearAllPawpieStorage } from '../utils/storage';
import { 
  BarChart3, 
  Package, 
  Clock, 
  Receipt, 
  CheckCircle, 
  Printer, 
  Plus, 
  DollarSign,
  TrendingUp,
  ShieldCheck,
  AlertCircle,
  RotateCcw,
  Search,
  Filter
} from 'lucide-react';

interface AdminPanelProps {
  bookings: Booking[];
  products: Product[];
  slots: TimeSlot[];
  onVerifyPayment: (bookingId: string) => void;
  onUpdateProductStock: (productId: string, newStock: number) => void;
  onUpdateSlotQuota: (slotId: string, newQuota: number) => void;
  onAddNewProduct: (newProduct: Product) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  bookings,
  products,
  slots,
  onVerifyPayment,
  onUpdateProductStock,
  onUpdateSlotQuota,
  onAddNewProduct,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'POS' | 'INVENTORY' | 'QUOTA' | 'REVENUE'>('POS');
  const [selectedReceiptBooking, setSelectedReceiptBooking] = useState<Booking | null>(null);

  // Search & Filter for Kasir POS
  const [posSearch, setPosSearch] = useState<string>('');
  const [posFilter, setPosFilter] = useState<'ALL' | 'VERIFIED' | 'UNPAID' | 'REFUNDED'>('ALL');

  const filteredBookings = bookings.filter((b) => {
    // Status filter
    if (posFilter === 'VERIFIED' && b.paymentStatus !== 'VERIFIED') return false;
    if (posFilter === 'UNPAID' && (b.paymentStatus === 'VERIFIED' || b.paymentStatus === 'REFUNDED')) return false;
    if (posFilter === 'REFUNDED' && b.paymentStatus !== 'REFUNDED') return false;

    // Search query
    if (!posSearch.trim()) return true;
    const q = posSearch.toLowerCase();
    return (
      b.bookingCode.toLowerCase().includes(q) ||
      b.petName.toLowerCase().includes(q) ||
      b.packageName.toLowerCase().includes(q) ||
      (b.paymentDetails?.methodLabel || '').toLowerCase().includes(q) ||
      (b.paymentMethod || '').toLowerCase().includes(q) ||
      b.date.includes(q) ||
      b.timeSlot.includes(q)
    );
  });

  const verifiedCount = bookings.filter((b) => b.paymentStatus === 'VERIFIED').length;
  const unpaidCount = bookings.filter((b) => b.paymentStatus !== 'VERIFIED' && b.paymentStatus !== 'REFUNDED').length;
  const refundedCount = bookings.filter((b) => b.paymentStatus === 'REFUNDED').length;

  // Stats calculation
  const totalGroomingRevenue = bookings
    .filter((b) => b.paymentStatus === 'VERIFIED')
    .reduce((sum, b) => sum + b.packagePrice, 0);

  const totalProductSales = 1845000; // Mock current month retail sales
  const grandTotalRevenue = totalGroomingRevenue + totalProductSales;

  return (
    <div 
      data-requirement="F-14 F-15 F-16 NF-01"
      className="max-w-7xl mx-auto my-6 px-4"
    >
      {/* Admin Subnav */}
      <div className="bg-white border-2 border-paw-ink-900 rounded-3xl p-3 shadow-tactile mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <img 
            src="/images/pawpie-logo.png" 
            alt="PAWPIE HQ" 
            className="w-9 h-9 object-contain drop-shadow-[2px_2px_0px_#1E1B22]" 
          />
          <span className="font-extrabold text-base text-paw-ink-900 hidden sm:inline">
            PAWPIE HQ • Kasir & Admin
          </span>
        </div>

        <div className="flex gap-1.5 overflow-x-auto">
          {[
            { id: 'POS', label: 'Kasir & Verifikasi', icon: Receipt },
            { id: 'INVENTORY', label: 'Stok Produk', icon: Package },
            { id: 'QUOTA', label: 'Kuota Jam Slot', icon: Clock },
            { id: 'REVENUE', label: 'Laporan Pendapatan', icon: BarChart3 },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeSubTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSubTab(tab.id as any)}
                className={`px-3.5 py-2 rounded-2xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                  isActive
                    ? 'border-2 border-paw-ink-900 bg-paw-pink-500 text-white shadow-tactile-sm'
                    : 'text-paw-ink-700 hover:bg-paw-pink-50'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => {
              if (window.confirm('Reset seluruh data lokal (Booking, Produk, Kuota) kembali ke kondisi awal?')) {
                clearAllPawpieStorage();
                window.location.reload();
              }
            }}
            className="px-3 py-2 rounded-2xl text-xs font-bold text-red-600 hover:bg-red-50 border border-transparent hover:border-red-300 flex items-center gap-1 transition-all ml-1"
            title="Reset Data Simulasi ke Default"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Reset Data</span>
          </button>
        </div>
      </div>

      {/* SUBTAB 1: KASIR & VERIFIKASI PEMBAYARAN */}
      {activeSubTab === 'POS' && (
        <div className="space-y-6">
          <div className="bg-white border-2 border-paw-ink-900 rounded-blob p-6 shadow-tactile">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <h3 className="text-xl font-extrabold text-paw-ink-900">
                  Daftar Transaksi & Verifikasi Bukti Bayar 🧾
                </h3>
                <p className="text-xs text-paw-ink-500">
                  Verifikasi pembayaran QRIS/Transfer dan cetak nota fisik gabungan.
                </p>
              </div>

              {/* Search Bar & Filter Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                <div className="relative">
                  <input
                    type="text"
                    value={posSearch}
                    onChange={(e) => setPosSearch(e.target.value)}
                    placeholder="Cari resi, anabul, paket, metode..."
                    className="w-full sm:w-64 pl-8 pr-3 py-2 rounded-xl border border-paw-ink-900 text-xs font-medium bg-paw-cream-50 focus:bg-white transition-colors"
                  />
                  <Search className="w-3.5 h-3.5 text-paw-ink-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
                  {posSearch && (
                    <button
                      onClick={() => setPosSearch('')}
                      className="text-[10px] text-paw-ink-400 hover:text-paw-ink-800 absolute right-2.5 top-1/2 -translate-y-1/2"
                    >
                      ✕
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-1 bg-paw-cream-100 p-1 rounded-xl border border-paw-ink-200">
                  <button
                    type="button"
                    onClick={() => setPosFilter('ALL')}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all ${
                      posFilter === 'ALL'
                        ? 'bg-paw-ink-900 text-white shadow-sm'
                        : 'text-paw-ink-700 hover:bg-white'
                    }`}
                  >
                    Semua ({bookings.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setPosFilter('VERIFIED')}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all ${
                      posFilter === 'VERIFIED'
                        ? 'bg-paw-matcha-600 text-white shadow-sm'
                        : 'text-emerald-700 hover:bg-white'
                    }`}
                  >
                    Lunas ({verifiedCount})
                  </button>
                  <button
                    type="button"
                    onClick={() => setPosFilter('UNPAID')}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all ${
                      posFilter === 'UNPAID'
                        ? 'bg-amber-500 text-white shadow-sm'
                        : 'text-amber-700 hover:bg-white'
                    }`}
                  >
                    Menunggu ({unpaidCount})
                  </button>
                  <button
                    type="button"
                    onClick={() => setPosFilter('REFUNDED')}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all ${
                      posFilter === 'REFUNDED'
                        ? 'bg-red-500 text-white shadow-sm'
                        : 'text-red-700 hover:bg-white'
                    }`}
                  >
                    Refund ({refundedCount})
                  </button>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b-2 border-paw-ink-900 bg-paw-cream-100 font-extrabold text-paw-ink-900">
                    <th className="p-3">KODE RESI</th>
                    <th className="p-3">ANABUL & PEMILIK</th>
                    <th className="p-3">LAYANAN</th>
                    <th className="p-3">JADWAL</th>
                    <th className="p-3">TAGIHAN</th>
                    <th className="p-3">STATUS BAYAR</th>
                    <th className="p-3 text-right">AKSI KASIR</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-paw-ink-100">
                  {filteredBookings.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="p-8 text-center text-paw-ink-400">
                        <div className="text-2xl mb-1">🔍</div>
                        <div className="font-bold text-sm text-paw-ink-700">Tidak ada transaksi yang cocok</div>
                        <div className="text-xs text-paw-ink-400">Coba ubah kata kunci pencarian atau filter status Anda.</div>
                      </td>
                    </tr>
                  ) : (
                    filteredBookings.map((b) => (
                      <tr key={b.id} className="hover:bg-paw-pink-50/50 transition-colors">
                        <td className="p-3 font-mono font-bold text-paw-ink-900">
                          {b.bookingCode}
                          {b.rescheduledAt && (
                            <span className="block text-[9px] text-paw-pink-600 font-sans font-bold">
                              [Rescheduled]
                            </span>
                          )}
                        </td>
                        <td className="p-3">
                          <div className="font-extrabold text-paw-ink-900">{b.petName}</div>
                          <div className="text-[10px] text-paw-ink-500">
                            {b.petBreed} • <span className="font-bold text-paw-pink-600">👤 {b.customerName || 'Sarah & Milo'}</span>
                          </div>
                        </td>
                        <td className="p-3 font-semibold text-paw-ink-700">
                          {b.packageName}
                        </td>
                        <td className="p-3 font-mono">
                          {b.date} @ {b.timeSlot}
                        </td>
                        <td className="p-3 font-black text-paw-pink-600">
                          Rp {b.packagePrice.toLocaleString('id-ID')}
                        </td>
                        <td className="p-3">
                          {b.paymentStatus === 'VERIFIED' ? (
                            <div className="space-y-0.5">
                              <span className="inline-flex items-center gap-1 bg-paw-matcha-100 text-paw-matcha-700 font-bold px-2.5 py-0.5 rounded-full border border-paw-matcha-400 text-[10px]">
                                <CheckCircle className="w-3 h-3" /> Lunas
                              </span>
                              <div className="text-[10px] text-paw-ink-500 font-medium">
                                {b.paymentDetails?.methodLabel || (b.paymentMethod ? b.paymentMethod.toUpperCase() : 'QRIS')}
                              </div>
                            </div>
                          ) : b.paymentStatus === 'REFUNDED' ? (
                            <div className="space-y-0.5">
                              <span className="inline-flex items-center gap-1 bg-red-100 text-red-700 font-bold px-2.5 py-0.5 rounded-full border border-red-300 text-[10px]">
                                ✕ Refund 100%
                              </span>
                              <div className="text-[10px] text-red-600 font-medium truncate max-w-[130px]" title={b.cancelReason || 'Dibatalkan'}>
                                {b.cancelReason || 'Dibatalkan'}
                              </div>
                            </div>
                          ) : (
                            <span className="inline-flex items-center gap-1 bg-paw-butter-100 text-paw-ink-900 font-bold px-2.5 py-0.5 rounded-full border border-paw-butter-400 text-[10px]">
                              Menunggu Verifikasi
                            </span>
                          )}
                        </td>
                        <td className="p-3 text-right space-x-1.5 whitespace-nowrap">
                          {b.paymentStatus !== 'VERIFIED' && b.paymentStatus !== 'REFUNDED' && (
                            <button
                              onClick={() => onVerifyPayment(b.id)}
                              className="px-2.5 py-1.5 rounded-xl bg-paw-matcha-500 text-white font-extrabold hover:bg-paw-matcha-700 transition-all border border-paw-ink-900 shadow-tactile-sm"
                            >
                              Setujui Pembayaran
                            </button>
                          )}
                          <button
                            onClick={() => setSelectedReceiptBooking(b)}
                            className="px-2.5 py-1.5 rounded-xl bg-white text-paw-ink-900 font-bold hover:bg-paw-cream-100 border border-paw-ink-900 shadow-tactile-sm inline-flex items-center gap-1"
                          >
                            <Printer className="w-3 h-3" /> Struk
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Struk Print Modal Simulation */}
          {selectedReceiptBooking && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
              <div className="bg-white border-2 border-paw-ink-900 rounded-blob p-6 max-w-sm w-full shadow-2xl font-mono text-xs text-paw-ink-900">
                <div className="text-center pb-3 border-b-2 border-dashed border-paw-ink-200">
                  <img 
                    src="/images/pawpie-logo.png" 
                    alt="PAWPIE" 
                    className="w-12 h-12 mx-auto object-contain mb-1" 
                  />
                  <h4 className="font-extrabold text-base mt-1">PAWPIE PET CARE</h4>
                  <p className="text-[10px] text-paw-ink-500">Jl. Sutera Barat No. 99 • Telp: 0813-1021-4043</p>
                </div>

                <div className="py-3 space-y-1.5 border-b-2 border-dashed border-paw-ink-200">
                  <div className="flex justify-between">
                    <span>No. Resi:</span>
                    <span className="font-bold">{selectedReceiptBooking.bookingCode}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tanggal:</span>
                    <span>{selectedReceiptBooking.date} {selectedReceiptBooking.timeSlot}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Kasir:</span>
                    <span>Admin SiPetCare</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Pemilik:</span>
                    <span className="font-bold text-paw-pink-600">{selectedReceiptBooking.customerName || 'Sarah & Milo'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Anabul:</span>
                    <span className="font-bold">{selectedReceiptBooking.petName}</span>
                  </div>
                </div>

                <div className="py-3 space-y-2 border-b-2 border-dashed border-paw-ink-200">
                  <div className="flex justify-between font-bold">
                    <span>{selectedReceiptBooking.packageName}</span>
                    <span>Rp {selectedReceiptBooking.packagePrice.toLocaleString('id-ID')}</span>
                  </div>
                </div>

                <div className="py-3 space-y-1 text-sm font-black flex justify-between">
                  <span>TOTAL TAGIHAN:</span>
                  <span className="text-paw-pink-600">Rp {selectedReceiptBooking.packagePrice.toLocaleString('id-ID')}</span>
                </div>

                <div className="py-2 border-t border-dashed border-paw-ink-200 text-[10px] space-y-0.5 text-paw-ink-600">
                  <div className="flex justify-between">
                    <span>Metode Bayar:</span>
                    <span className="font-bold text-paw-ink-900">
                      {selectedReceiptBooking.paymentDetails?.methodLabel || (selectedReceiptBooking.paymentMethod ? selectedReceiptBooking.paymentMethod.toUpperCase() : 'QRIS PAWPIE')}
                    </span>
                  </div>
                  {selectedReceiptBooking.paymentDetails?.transactionId && (
                    <div className="flex justify-between">
                      <span>No. Transaksi:</span>
                      <span className="font-mono">{selectedReceiptBooking.paymentDetails.transactionId}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-emerald-700 font-bold">
                    <span>Status:</span>
                    <span>LUNAS (VERIFIED)</span>
                  </div>
                </div>

                <p className="text-[10px] text-center text-paw-ink-500 my-3">
                  Terima kasih telah mempercayakan anabul tercinta pada PAWPIE! ✨
                </p>

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      window.print();
                    }}
                    className="flex-1 py-2 rounded-xl bg-paw-pink-500 text-white font-sans font-bold border border-paw-ink-900"
                  >
                    Cetak Nota (Print)
                  </button>
                  <button
                    onClick={() => setSelectedReceiptBooking(null)}
                    className="px-4 py-2 rounded-xl bg-paw-cream-100 text-paw-ink-900 font-sans font-bold border border-paw-ink-900"
                  >
                    Tutup
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* SUBTAB 2: MANAJEMEN INVENTORI STOK */}
      {activeSubTab === 'INVENTORY' && (
        <div className="bg-white border-2 border-paw-ink-900 rounded-blob p-6 shadow-tactile">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <h3 className="text-xl font-extrabold text-paw-ink-900">
                Kontrol Stok Barang Petshop
              </h3>
              <p className="text-xs text-paw-ink-500">
                Peringatan stok menipis dan penyesuaian inventori otomatis saat transaksi.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {products.map((p) => {
              const isLowStock = p.stock <= 10;
              return (
                <div
                  key={p.id}
                  className="p-4 rounded-2xl border-2 border-paw-ink-900 bg-paw-cream-50 flex items-center justify-between gap-3"
                >
                  <img
                    src={p.imageUrl}
                    alt={p.name}
                    onError={handleImageError}
                    className="w-16 h-16 rounded-xl object-cover border border-paw-ink-900 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-extrabold text-xs text-paw-ink-900 truncate">{p.name}</h4>
                    <p className="text-xs font-bold text-paw-pink-600">
                      Rp {p.price.toLocaleString('id-ID')}
                    </p>
                    <div className="mt-1 flex items-center gap-1.5">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${isLowStock ? 'bg-red-100 text-red-700 border-red-300' : 'bg-paw-matcha-100 text-paw-matcha-700 border-paw-matcha-300'}`}>
                        {isLowStock ? '⚠️ Sisa Sedikit!' : 'Aman'} ({p.stock} pcs)
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <button
                      onClick={() => onUpdateProductStock(p.id, p.stock + 5)}
                      className="px-2 py-1 bg-white border border-paw-ink-900 rounded-lg text-xs font-bold hover:bg-paw-pink-100"
                    >
                      +5 Restock
                    </button>
                    <button
                      disabled={p.stock <= 0}
                      onClick={() => onUpdateProductStock(p.id, Math.max(0, p.stock - 1))}
                      className="px-2 py-1 bg-white border border-paw-ink-900 rounded-lg text-xs font-bold hover:bg-paw-pink-100 disabled:opacity-40"
                    >
                      -1 Koreksi
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SUBTAB 3: KUOTA & JAM OPERASIONAL */}
      {activeSubTab === 'QUOTA' && (
        <div className="bg-white border-2 border-paw-ink-900 rounded-blob p-6 shadow-tactile">
          <div className="mb-6">
            <h3 className="text-xl font-extrabold text-paw-ink-900">
              Pengaturan Kuota Slot Waktu Harian
            </h3>
            <p className="text-xs text-paw-ink-500">
              Batas kuota maksimal per slot jam untuk mencegah penumpukan anabul di salon.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {slots.map((s) => (
              <div
                key={s.id}
                className="p-4 rounded-2xl border-2 border-paw-ink-900 bg-paw-cream-50 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono font-bold text-lg text-paw-ink-900">{s.time} WIB</span>
                  <span className="text-[11px] font-bold text-paw-ink-500">
                    Terisi: {s.booked}
                  </span>
                </div>

                <div className="my-2 bg-white p-2.5 rounded-xl border border-paw-ink-100 text-xs">
                  <div className="flex justify-between text-paw-ink-700">
                    <span>Maksimal Kuota:</span>
                    <span className="font-extrabold text-paw-pink-600">{s.quota} Slot</span>
                  </div>
                </div>

                <div className="flex gap-2 mt-2">
                  <button
                    onClick={() => onUpdateSlotQuota(s.id, Math.max(s.booked, s.quota - 1))}
                    disabled={s.quota <= s.booked}
                    className="flex-1 py-1.5 bg-white border border-paw-ink-900 rounded-xl text-xs font-bold hover:bg-paw-pink-100 disabled:opacity-40"
                  >
                    - Kurangi
                  </button>
                  <button
                    onClick={() => onUpdateSlotQuota(s.id, s.quota + 1)}
                    className="flex-1 py-1.5 bg-paw-pink-500 text-white border border-paw-ink-900 rounded-xl text-xs font-bold hover:bg-paw-pink-600 shadow-tactile-sm"
                  >
                    + Tambah
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUBTAB 4: LAPORAN REVENUE BULANAN */}
      {activeSubTab === 'REVENUE' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-paw-pink-50 border-2 border-paw-ink-900 rounded-blob p-6 shadow-tactile">
              <span className="text-xs font-extrabold text-paw-pink-600 uppercase tracking-wider block mb-1">
                Total Jasa Grooming Terbayar
              </span>
              <p className="text-3xl font-black text-paw-ink-900 font-mono">
                Rp {totalGroomingRevenue.toLocaleString('id-ID')}
              </p>
              <p className="text-xs text-paw-ink-500 mt-2">Dari {bookings.filter(b => b.paymentStatus === 'VERIFIED').length} transaksi salon</p>
            </div>

            <div className="bg-paw-butter-50 border-2 border-paw-ink-900 rounded-blob p-6 shadow-tactile">
              <span className="text-xs font-extrabold text-paw-butter-500 uppercase tracking-wider block mb-1">
                Penjualan Retail Petshop
              </span>
              <p className="text-3xl font-black text-paw-ink-900 font-mono">
                Rp {totalProductSales.toLocaleString('id-ID')}
              </p>
              <p className="text-xs text-paw-ink-500 mt-2">Snack, pakan & aksesoris</p>
            </div>

            <div className="bg-paw-matcha-50 border-2 border-paw-ink-900 rounded-blob p-6 shadow-tactile">
              <span className="text-xs font-extrabold text-paw-matcha-700 uppercase tracking-wider block mb-1">
                Grand Total Omset Bersih
              </span>
              <p className="text-3xl font-black text-paw-matcha-700 font-mono">
                Rp {grandTotalRevenue.toLocaleString('id-ID')}
              </p>
              <p className="text-xs text-paw-matcha-700 mt-2">↑ 18.4% dibanding bulan lalu</p>
            </div>
          </div>

          <div className="bg-white border-2 border-paw-ink-900 rounded-blob p-6 shadow-tactile">
            <h3 className="text-lg font-extrabold text-paw-ink-900 mb-2">
              Statistik Layanan Paling Diminati Pemilik Anabul
            </h3>
            <div className="space-y-3">
              {[
                { name: 'Strawberry Milk Spa 🍓🥛', percent: 68, color: 'bg-paw-pink-500' },
                { name: 'Matcha Anti-Kutu & Jamur 🍵🌿', percent: 22, color: 'bg-paw-matcha-500' },
                { name: 'The Royalty Full Groom 👑✨', percent: 10, color: 'bg-purple-500' },
              ].map((stat) => (
                <div key={stat.name} className="space-y-1">
                  <div className="flex justify-between text-xs font-extrabold text-paw-ink-900">
                    <span>{stat.name}</span>
                    <span>{stat.percent}%</span>
                  </div>
                  <div className="h-3 w-full bg-paw-cream-200 rounded-full overflow-hidden border border-paw-ink-900">
                    <div
                      className={`h-full ${stat.color} transition-all duration-500`}
                      style={{ width: `${stat.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
