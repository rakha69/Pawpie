import React, { useState } from 'react';
import { AppRole } from '../types';
import { 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  ShieldCheck, 
  Sparkles, 
  Heart, 
  Scissors, 
  Store, 
  ArrowRight 
} from 'lucide-react';

interface DosAndDontsModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentRole: AppRole;
  onGoToBooking?: () => void;
  onOpenPetManager?: () => void;
}

export const DosAndDontsModal: React.FC<DosAndDontsModalProps> = ({
  isOpen,
  onClose,
  currentRole,
  onGoToBooking,
  onOpenPetManager,
}) => {
  const [activeTab, setActiveTab] = useState<AppRole>(currentRole);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto animate-fade-in">
      <div className="bg-white border-2 border-paw-ink-900 rounded-blob max-w-2xl w-full p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto font-sans">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b-2 border-paw-ink-100 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-paw-pink-100 border-2 border-paw-ink-900 flex items-center justify-center text-2xl shadow-tactile-sm">
              📋🐾
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-xl text-paw-ink-900">
                  Panduan Wajib: DOs & DONTs Salon PAWPIE
                </h3>
                <span className="bg-paw-matcha-100 text-paw-matcha-700 text-[10px] font-bold px-2 py-0.5 rounded-full border border-paw-matcha-400">
                  Certified Care
                </span>
              </div>
              <p className="text-xs text-paw-ink-500 mt-0.5">
                Protokol keselamatan, etika perawatan, dan tips persiapan anabul sebelum & saat spa.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full border-2 border-paw-ink-900 bg-white font-bold flex items-center justify-center hover:bg-paw-pink-200 text-xs shrink-0"
          >
            ✕
          </button>
        </div>

        {/* Role Selector Tabs */}
        <div className="flex bg-paw-cream-100 p-1 rounded-2xl border-2 border-paw-ink-900 mb-6">
          <button
            type="button"
            onClick={() => setActiveTab('CUSTOMER')}
            className={`flex-1 py-2 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all ${
              activeTab === 'CUSTOMER'
                ? 'bg-paw-pink-500 text-white shadow-tactile-sm'
                : 'text-paw-ink-700 hover:text-paw-ink-900'
            }`}
          >
            <span>🙋‍♀️</span> Untuk Pet Owner
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('GROOMER')}
            className={`flex-1 py-2 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all ${
              activeTab === 'GROOMER'
                ? 'bg-paw-matcha-500 text-white shadow-tactile-sm'
                : 'text-paw-ink-700 hover:text-paw-ink-900'
            }`}
          >
            <Scissors className="w-3.5 h-3.5" /> Untuk Groomer
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('ADMIN')}
            className={`flex-1 py-2 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all ${
              activeTab === 'ADMIN'
                ? 'bg-paw-ink-900 text-white shadow-tactile-sm'
                : 'text-paw-ink-700 hover:text-paw-ink-900'
            }`}
          >
            <Store className="w-3.5 h-3.5" /> Untuk Admin Kasir
          </button>
        </div>

        {/* CONTENT FOR PET OWNER */}
        {activeTab === 'CUSTOMER' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* DO SECTION */}
              <div className="bg-paw-matcha-50 border-2 border-paw-ink-900 rounded-2xl p-4 shadow-tactile-sm">
                <div className="flex items-center gap-2 mb-3 text-paw-matcha-700 font-black text-sm">
                  <CheckCircle2 className="w-5 h-5 stroke-[2.5]" />
                  <span>DO (Wajib Dilakukan):</span>
                </div>
                <ul className="space-y-2.5 text-xs text-paw-ink-900">
                  <li className="flex items-start gap-2">
                    <span className="text-paw-matcha-700 font-bold">✓</span>
                    <span><strong>Beri makan 2 jam sebelum grooming</strong> agar anabul tidak mual atau kembung saat di-treatment.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-paw-matcha-700 font-bold">✓</span>
                    <span><strong>Catat alergi & karakter khusus:</strong> Beritahu kami bila anabul takut blower atau galak potong kuku.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-paw-matcha-700 font-bold">✓</span>
                    <span><strong>Hadir tepat waktu</strong> sesuai jam slot reservasi (toleransi keterlambatan maksimal 30 menit).</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-paw-matcha-700 font-bold">✓</span>
                    <span><strong>Jemput anabul segera</strong> begitu notifikasi <em>"Siap Dijemput"</em> muncul agar anabul tidak gelisah.</span>
                  </li>
                </ul>
              </div>

              {/* DONT SECTION */}
              <div className="bg-red-50 border-2 border-paw-ink-900 rounded-2xl p-4 shadow-tactile-sm">
                <div className="flex items-center gap-2 mb-3 text-red-600 font-black text-sm">
                  <XCircle className="w-5 h-5 stroke-[2.5]" />
                  <span>DONT (Dilarang Keras):</span>
                </div>
                <ul className="space-y-2.5 text-xs text-paw-ink-900">
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 font-bold">✗</span>
                    <span><strong>Jangan bawa saat demam / sakit:</strong> Anabul dengan luka jahitan basah atau muntah tidak boleh mandi.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 font-bold">✗</span>
                    <span><strong>Jangan beri makan tepat sebelum datang:</strong> Anabul mudah stres jika perutnya penuh saat mandi air.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 font-bold">✗</span>
                    <span><strong>Jangan memasang harness/rantai leher yang terlalu ketat</strong> atau pakaian tebal yang basah.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 font-bold">✗</span>
                    <span><strong>Jangan menitipkan anabul menginap semalaman:</strong> PAWPIE salon tutup pukul 18.00 (tidak ada rawat inap).</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Quick Actions connected to rest of the app */}
            <div className="bg-paw-cream-50 p-4 rounded-2xl border-2 border-paw-ink-900 flex flex-col md:flex-row items-center justify-between gap-3.5 overflow-hidden">
              <div className="text-xs text-paw-ink-700 font-semibold text-center md:text-left">
                Sudah siap memanjakan anabul sesuai panduan di atas?
              </div>
              <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 w-full md:w-auto shrink-0 justify-center md:justify-end">
                {onOpenPetManager && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenPetManager();
                    }}
                    className="flex-1 sm:flex-none px-4 py-2 rounded-xl bg-white text-paw-ink-900 font-extrabold text-xs border border-paw-ink-900 shadow-tactile-sm hover:bg-paw-pink-50 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all flex items-center justify-center gap-1.5 whitespace-nowrap h-9"
                  >
                    Cek Data Alergi Anabul
                  </button>
                )}
                {onGoToBooking && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onGoToBooking();
                    }}
                    className="flex-1 sm:flex-none px-4 py-2 rounded-xl bg-paw-pink-500 text-white font-extrabold text-xs border border-paw-ink-900 shadow-tactile-sm hover:bg-paw-pink-600 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all flex items-center justify-center gap-1.5 whitespace-nowrap h-9"
                  >
                    <Sparkles className="w-3.5 h-3.5 shrink-0" />
                    Booking Slot Sekarang
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* CONTENT FOR GROOMER */}
        {activeTab === 'GROOMER' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-paw-matcha-50 border-2 border-paw-ink-900 rounded-2xl p-4 shadow-tactile-sm">
                <div className="flex items-center gap-2 mb-3 text-paw-matcha-700 font-black text-sm">
                  <CheckCircle2 className="w-5 h-5 stroke-[2.5]" />
                  <span>DO (Standar Pelayanan Groomer):</span>
                </div>
                <ul className="space-y-2.5 text-xs text-paw-ink-900">
                  <li className="flex items-start gap-2">
                    <span className="text-paw-matcha-700 font-bold">✓</span>
                    <span><strong>Pemeriksaan fisik awal:</strong> Cek telinga, parasit kutu, jamur, dan timbang berat di tahapan Check-in.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-paw-matcha-700 font-bold">✓</span>
                    <span><strong>Sterilisasi alat:</strong> Desinfeksi mata pisau clipper dan gunting setiap kali berganti anabul.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-paw-matcha-700 font-bold">✓</span>
                    <span><strong>Gunakan air hangat suam kuku (37°C)</strong> dan blower mode hening untuk anabul yang gelisah.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-paw-matcha-700 font-bold">✓</span>
                    <span><strong>Update status tepat waktu di papan Kanban:</strong> Agar pemilik anabul bisa memantau tanpa cemas.</span>
                  </li>
                </ul>
              </div>

              <div className="bg-red-50 border-2 border-paw-ink-900 rounded-2xl p-4 shadow-tactile-sm">
                <div className="flex items-center gap-2 mb-3 text-red-600 font-black text-sm">
                  <XCircle className="w-5 h-5 stroke-[2.5]" />
                  <span>DONT (Pelanggaran Prosedur):</span>
                </div>
                <ul className="space-y-2.5 text-xs text-paw-ink-900">
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 font-bold">✗</span>
                    <span><strong>Dilarang meninggalkan anabul tanpa pengawasan</strong> di atas meja gunting atau di dalam bak mandi.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 font-bold">✗</span>
                    <span><strong>Jangan menyetel suhu blower ke level maksimal</strong> yang berisiko membuat kulit anabul iritasi/panas.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 font-bold">✗</span>
                    <span><strong>Dilarang memotong kumis anjing/kucing (vibrissae):</strong> Kumis adalah indera sensorik utama hewan.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 font-bold">✗</span>
                    <span><strong>Jangan memaksakan potong kuku terlalu dalam:</strong> Hindari mengenai pembuluh darah kuku (*quick*).</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="p-3 bg-amber-50 rounded-xl border border-amber-300 text-xs font-bold text-amber-900 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
              <span>Prioritas utama: Keamanan & kenyamanan anabul selalu nomor satu di atas kecepatan waktu.</span>
            </div>
          </div>
        )}

        {/* CONTENT FOR ADMIN */}
        {activeTab === 'ADMIN' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-paw-matcha-50 border-2 border-paw-ink-900 rounded-2xl p-4 shadow-tactile-sm">
                <div className="flex items-center gap-2 mb-3 text-paw-matcha-700 font-black text-sm">
                  <CheckCircle2 className="w-5 h-5 stroke-[2.5]" />
                  <span>DO (Aturan Kasir & Toko):</span>
                </div>
                <ul className="space-y-2.5 text-xs text-paw-ink-900">
                  <li className="flex items-start gap-2">
                    <span className="text-paw-matcha-700 font-bold">✓</span>
                    <span><strong>Cocokkan mutasi QRIS/Bank</strong> dengan kode resi sebelum menekan <em>"Setujui Pembayaran"</em>.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-paw-matcha-700 font-bold">✓</span>
                    <span><strong>Cetak struk resmi</strong> untuk setiap transaksi gabungan jasa salon dan produk pakan petshop.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-paw-matcha-700 font-bold">✓</span>
                    <span><strong>Lakukan restock barang</strong> segera saat sistem memberi badge <em>"⚠️ Sisa Sedikit!"</em> (&le;10 pcs).</span>
                  </li>
                </ul>
              </div>

              <div className="bg-red-50 border-2 border-paw-ink-900 rounded-2xl p-4 shadow-tactile-sm">
                <div className="flex items-center gap-2 mb-3 text-red-600 font-black text-sm">
                  <XCircle className="w-5 h-5 stroke-[2.5]" />
                  <span>DONT (Pantangan Admin):</span>
                </div>
                <ul className="space-y-2.5 text-xs text-paw-ink-900">
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 font-bold">✗</span>
                    <span><strong>Jangan menambah kuota slot jam melebihi kapasitas</strong> groomer yang bertugas (maksimal 3 hewan per jam).</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 font-bold">✗</span>
                    <span><strong>Jangan mengubah data stok tanpa bukti transaksi</strong> fisik atau nota penerimaan distributor.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 font-bold">✗</span>
                    <span><strong>Jangan menghapus riwayat transaksi:</strong> Semua data dibutuhkan untuk laporan rekapitulasi bulanan.</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="p-3 bg-paw-cream-100 rounded-xl border border-paw-ink-200 text-xs text-paw-ink-700 flex items-center justify-between">
              <span>SOP Kasir PAWPIE telah mematuhi standar penguncian kuota dan integritas stok otomatis.</span>
              <span className="font-mono font-bold text-paw-pink-600">v1.0 COMPLIANT</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
