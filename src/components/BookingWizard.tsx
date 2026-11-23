import React, { useState, useEffect } from 'react';
import { Pet, GroomingPackage, TimeSlot, Booking, PaymentDetails } from '../types';
import { 
  Check, 
  Sparkles, 
  Clock, 
  AlertTriangle, 
  ArrowRight, 
  ShieldCheck, 
  Heart, 
  Calendar, 
  Plus,
  QrCode,
  Building2,
  Smartphone,
  CreditCard,
  CheckCircle2
} from 'lucide-react';
import { handleImageError } from '../utils/imageFallback';
import confetti from 'canvas-confetti';
import { PaymentGatewayModal } from './PaymentGatewayModal';

interface BookingWizardProps {
  pets: Pet[];
  packages: GroomingPackage[];
  slots: TimeSlot[];
  onCompleteBooking: (newBooking: Booking) => void;
  onOpenAddPet: () => void;
  onViewTracker: () => void;
  initialPetId?: string;
  initialSlotTime?: string;
  customerId?: string;
  customerName?: string;
  customerPhone?: string;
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

export const BookingWizard: React.FC<BookingWizardProps> = ({
  pets,
  packages,
  slots,
  onCompleteBooking,
  onOpenAddPet,
  onViewTracker,
  initialPetId,
  initialSlotTime,
  customerId,
  customerName,
  customerPhone,
}) => {
  const availableDates = React.useMemo(() => generateUpcomingDates(), []);
  const [step, setStep] = useState<number>(initialPetId ? 2 : 1);
  const [selectedPetId, setSelectedPetId] = useState<string>(initialPetId || pets[0]?.id || '');
  const [selectedPackageId, setSelectedPackageId] = useState<string>(packages[0]?.id || '');
  const [selectedDate, setSelectedDate] = useState<string>(() => availableDates[0]?.date || new Date().toISOString().split('T')[0]);
  const [selectedSlotTime, setSelectedSlotTime] = useState<string>(initialSlotTime || '');
  const [specialNotes, setSpecialNotes] = useState<string>('');

  useEffect(() => {
    if (initialPetId) {
      setSelectedPetId(initialPetId);
      setStep(2);
    }
  }, [initialPetId]);

  useEffect(() => {
    if (initialSlotTime) {
      setSelectedSlotTime(initialSlotTime);
      setIsLocked(true);
      setLockCountdown(600);
    }
  }, [initialSlotTime]);
  
  // Temporary 10-minute optimistic lock state
  const [lockCountdown, setLockCountdown] = useState<number>(600); // 10 minutes in seconds
  const [isLocked, setIsLocked] = useState<boolean>(false);
  const [paymentProofUploaded, setPaymentProofUploaded] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [bookingSuccess, setBookingSuccess] = useState<Booking | null>(null);
  const [isPaymentGatewayOpen, setIsPaymentGatewayOpen] = useState<boolean>(false);
  const [activePaymentDetails, setActivePaymentDetails] = useState<PaymentDetails | null>(null);

  const selectedPet = pets.find((p) => p.id === selectedPetId);
  const selectedPackage = packages.find((pkg) => pkg.id === selectedPackageId);

  const handleFinishBooking = (details?: PaymentDetails) => {
    if (!selectedPet || !selectedPackage || !selectedSlotTime) return;

    setIsSubmitting(true);

    const bookingCode = `PP-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.floor(100 + Math.random() * 900)}`;
    const payDetails = details || activePaymentDetails;

    const newBooking: Booking = {
      id: `bkg-${Date.now()}`,
      customerId: customerId || selectedPet.ownerId || 'usr-customer',
      customerName: customerName || 'Sarah & Milo',
      customerPhone: customerPhone || '0813-1021-4043',
      bookingCode,
      petId: selectedPet.id,
      petName: selectedPet.name,
      petSpecies: selectedPet.species,
      petBreed: selectedPet.breed,
      petAvatar: selectedPet.avatarUrl,
      packageId: selectedPackage.id,
      packageName: selectedPackage.name,
      packagePrice: selectedPackage.price,
      date: selectedDate,
      timeSlot: selectedSlotTime,
      status: 'QUEUE',
      paymentStatus: 'VERIFIED',
      paymentMethod: payDetails?.method || 'qris',
      paymentDetails: payDetails || undefined,
      groomerName: 'Groomer Senior PAWPIE',
      specialNotes: specialNotes || selectedPet.notes || 'Perawatan standar penuh kasih sayang.',
      createdAt: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
      paymentProofUploaded: true,
      steps: [
        { id: 's1', title: 'Check-in & Kondisi Fisik', description: 'Pemeriksaan suhu, kutu & jamur awal', done: false },
        { id: 's2', title: 'Mandi & Formula Khusus', description: selectedPackage.name, done: false },
        { id: 's3', title: 'Blower & Sisir Halus', description: 'Pengeringan lembut bebas stres', done: false },
        { id: 's4', title: 'Higienitas Kuku & Telinga', description: 'Pembersihan steril', done: false },
        { id: 's5', title: 'Siap Dijemput ✨', description: 'Disemprot parfum anabul & pita cantik', done: false },
      ],
    };

    setTimeout(() => {
      setIsSubmitting(false);
      setBookingSuccess(newBooking);
      onCompleteBooking(newBooking);

      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#FB4F7D', '#FFB6C1', '#22C55E', '#FEF08A'],
      });
    }, 900);
  };

  const handleGatewaySuccess = (details: PaymentDetails) => {
    setActivePaymentDetails(details);
    setPaymentProofUploaded(true);
    handleFinishBooking(details);
  };

  // Countdown timer for locked slot
  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    if (isLocked && lockCountdown > 0) {
      timer = setInterval(() => {
        setLockCountdown((prev) => prev - 1);
      }, 1000);
    } else if (lockCountdown === 0 && isLocked) {
      alert('Sesi booking Anda telah berakhir. Silakan pilih kembali jam slot yang tersedia.');
      setIsLocked(false);
      setSelectedSlotTime('');
      setLockCountdown(600);
    }
    return () => clearInterval(timer);
  }, [isLocked, lockCountdown]);

  const handleSelectSlot = (slot: TimeSlot) => {
    if (slot.booked >= slot.quota) return;
    setSelectedSlotTime(slot.time);
    setIsLocked(true);
    setLockCountdown(600); // Reset to 10 mins
  };

  const formatCountdown = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  // SUCCESS SCREEN
  if (bookingSuccess) {
    return (
      <div className="max-w-xl mx-auto my-8 p-6 sm:p-8 bg-white border-2 border-paw-ink-900 rounded-blob shadow-tactile-lg text-center animate-fade-in">
        <div className="w-20 h-20 mx-auto rounded-full bg-paw-pink-100 border-2 border-paw-ink-900 flex items-center justify-center text-3xl shadow-tactile mb-4">
          🎉🍓
        </div>
        <span className="inline-block bg-paw-matcha-100 text-paw-matcha-700 font-extrabold text-xs px-3 py-1 rounded-full border border-paw-matcha-500 mb-2">
          JADWAL TERKUNCI & TERKONFIRMASI
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-paw-ink-900 mb-2">
          Reservasi Berhasil Dibuat!
        </h2>
        <p className="text-sm text-paw-ink-500 mb-6 max-w-md mx-auto">
          Slot waktu <span className="font-bold text-paw-ink-900">{bookingSuccess.date} jam {bookingSuccess.timeSlot} WIB</span> sudah diamankan untuk <span className="font-bold text-paw-pink-600">{bookingSuccess.petName}</span>.
        </p>

        <div className="bg-paw-cream-100 p-4 rounded-2xl border-2 border-dashed border-paw-pink-300 text-left mb-6 font-mono text-xs space-y-2">
          <div className="flex justify-between">
            <span className="text-paw-ink-500">KODE BOOKING:</span>
            <span className="font-bold text-paw-ink-900">{bookingSuccess.bookingCode}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-paw-ink-500">ANABUL:</span>
            <span className="font-bold text-paw-ink-900">{bookingSuccess.petName} ({bookingSuccess.petBreed})</span>
          </div>
          <div className="flex justify-between">
            <span className="text-paw-ink-500">PAKET:</span>
            <span className="font-bold text-paw-ink-900">{bookingSuccess.packageName}</span>
          </div>
          <div className="flex justify-between border-t border-paw-pink-200 pt-2 text-sm">
            <span className="text-paw-ink-700 font-sans font-bold">TOTAL BIAYA:</span>
            <span className="font-bold text-paw-pink-600">Rp {bookingSuccess.packagePrice.toLocaleString('id-ID')}</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={onViewTracker}
            className="flex-1 py-3 px-5 rounded-2xl bg-paw-matcha-500 text-white font-extrabold border-2 border-paw-ink-900 shadow-tactile hover:bg-paw-matcha-700 transition-all flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            Buka Live Tracker Sekarang
          </button>
          <button
            onClick={() => {
              setBookingSuccess(null);
              setStep(1);
              setSelectedSlotTime('');
              setIsLocked(false);
            }}
            className="py-3 px-5 rounded-2xl bg-white text-paw-ink-900 font-bold border-2 border-paw-ink-900 shadow-tactile hover:bg-paw-cream-100 transition-all"
          >
            Booking Lagi
          </button>
        </div>
      </div>
    );
  }

  return (
    <div 
      data-requirement="F-03 F-04 F-05 NF-04"
      className="max-w-4xl mx-auto my-6 px-4"
    >
      {/* Stepper Progress Bar */}
      <div className="bg-white border-2 border-paw-ink-900 rounded-3xl p-4 sm:p-6 shadow-tactile mb-6">
        <div className="flex items-center justify-between relative">
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-paw-cream-300 -translate-y-1/2 z-0" />
          <div
            className="absolute top-1/2 left-0 h-1 bg-paw-pink-500 -translate-y-1/2 z-0 transition-all duration-300"
            style={{ width: `${((step - 1) / 3) * 100}%` }}
          />

          {[
            { num: 1, label: 'Pilih Anabul' },
            { num: 2, label: 'Paket Spa' },
            { num: 3, label: 'Jadwal Slot' },
            { num: 4, label: 'Konfirmasi' },
          ].map((item) => {
            const isCompleted = step > item.num;
            const isCurrent = step === item.num;
            return (
              <div key={item.num} className="relative z-10 flex flex-col items-center">
                <button
                  onClick={() => item.num < step && setStep(item.num)}
                  disabled={item.num > step}
                  className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full font-bold flex items-center justify-center border-2 border-paw-ink-900 transition-all ${
                    isCompleted
                      ? 'bg-paw-matcha-500 text-white shadow-tactile-sm'
                      : isCurrent
                      ? 'bg-paw-pink-500 text-white shadow-tactile ring-4 ring-paw-pink-200 scale-110'
                      : 'bg-white text-paw-ink-500'
                  }`}
                >
                  {isCompleted ? <Check className="w-5 h-5 stroke-[3]" /> : item.num}
                </button>
                <span
                  className={`text-[11px] sm:text-xs font-bold mt-1.5 hidden sm:block ${
                    isCurrent ? 'text-paw-pink-600' : 'text-paw-ink-700'
                  }`}
                >
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* STEP 1: PILIH ANABUL */}
      {step === 1 && (
        <div className="bg-white border-2 border-paw-ink-900 rounded-blob p-6 sm:p-8 shadow-tactile animate-fade-in">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <span className="text-xs font-bold tracking-wider uppercase text-paw-pink-500 bg-paw-pink-100 px-3 py-1 rounded-full border border-paw-pink-200">
                Langkah 1 dari 4
              </span>
              <h2 className="text-2xl font-extrabold text-paw-ink-900 mt-2">
                Pilih Anabul Kesayangan 🐾
              </h2>
              <p className="text-sm text-paw-ink-500">
                Pilih profil hewan yang akan dipanjakan hari ini atau daftarkan yang baru.
              </p>
            </div>
            <button
              onClick={onOpenAddPet}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-paw-cream-100 border-2 border-paw-ink-900 font-extrabold text-xs text-paw-ink-900 hover:bg-paw-pink-100 transition-all shadow-tactile-sm self-start sm:self-auto"
            >
              <Plus className="w-4 h-4 text-paw-pink-500" />
              + Daftarkan Anabul Baru
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {pets.length === 0 ? (
              <div className="col-span-full p-8 text-center bg-paw-pink-50/60 rounded-3xl border-2 border-dashed border-paw-pink-300">
                <div className="text-4xl mb-3">🐶🐱</div>
                <h3 className="font-extrabold text-paw-ink-900 text-lg mb-1">
                  Kamu Belum Memiliki Anabul Terdaftar
                </h3>
                <p className="text-xs text-paw-ink-600 max-w-md mx-auto mb-5">
                  Untuk melanjutkan pemesanan jadwal salon spa, daftarkan profil anabul kamu terlebih dahulu (nama, ras, bobot & riwayat karakter).
                </p>
                <button
                  type="button"
                  onClick={onOpenAddPet}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-paw-pink-500 text-white font-extrabold text-xs sm:text-sm border-2 border-paw-ink-900 shadow-tactile hover:bg-paw-pink-600 transition-all"
                >
                  <Plus className="w-4 h-4" />
                  + Daftarkan Anabul Sekarang
                </button>
              </div>
            ) : (
              pets.map((pet) => {
                const isSelected = selectedPetId === pet.id;
                return (
                  <div
                    key={pet.id}
                    onClick={() => setSelectedPetId(pet.id)}
                    className={`cursor-pointer rounded-2xl p-4 border-2 transition-all relative ${
                      isSelected
                        ? 'border-paw-ink-900 bg-paw-pink-50 shadow-tactile ring-2 ring-paw-pink-400'
                        : 'border-paw-ink-100 bg-white hover:border-paw-ink-900 hover:shadow-tactile-sm'
                    }`}
                  >
                    {isSelected && (
                      <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-paw-pink-500 text-white flex items-center justify-center border border-paw-ink-900 shadow-sm">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                    )}
                    <div className="flex items-center gap-3 mb-3">
                      <img
                        src={pet.avatarUrl}
                        alt={pet.name}
                        onError={handleImageError}
                        className="w-14 h-14 rounded-2xl object-cover border-2 border-paw-ink-900 shadow-tactile-sm"
                      />
                      <div>
                        <h4 className="font-extrabold text-base text-paw-ink-900">{pet.name}</h4>
                        <p className="text-xs text-paw-ink-500 capitalize">
                          {pet.species?.toLowerCase() === 'cat' ? '🐱 Kucing' : pet.species?.toLowerCase() === 'dog' ? '🐶 Anjing' : pet.species?.toLowerCase() === 'monkey' ? '🐵 Monyet' : pet.species?.toLowerCase() === 'rabbit' ? '🐰 Kelinci' : `🐾 ${pet.species}`} • {pet.breed}
                        </p>
                      </div>
                    </div>

                    <div className="text-[11px] space-y-1 bg-white/70 p-2.5 rounded-xl border border-paw-pink-100">
                      <div className="flex justify-between">
                        <span className="text-paw-ink-500">Berat & Umur:</span>
                        <span className="font-semibold text-paw-ink-900">{pet.weightKg} kg • {pet.age}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-paw-ink-500">Karakter:</span>
                        <span className="font-semibold text-paw-pink-600">{pet.temperament}</span>
                      </div>
                      {pet.notes && (
                        <p className="text-[10px] text-paw-ink-700 italic border-t border-paw-pink-100 pt-1 mt-1 truncate">
                          "{pet.notes}"
                        </p>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <div className="flex justify-end">
            <button
              onClick={() => setStep(2)}
              disabled={!selectedPetId}
              className="px-6 py-3 rounded-2xl bg-paw-pink-500 text-white font-extrabold border-2 border-paw-ink-900 shadow-tactile hover:bg-paw-pink-600 transition-all flex items-center gap-2 disabled:opacity-50"
            >
              Lanjut Pilih Paket Spa
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: PILIH PAKET GROOMING */}
      {step === 2 && (
        <div className="bg-white border-2 border-paw-ink-900 rounded-blob p-6 sm:p-8 shadow-tactile animate-fade-in">
          <div className="mb-6">
            <span className="text-xs font-bold tracking-wider uppercase text-paw-pink-500 bg-paw-pink-100 px-3 py-1 rounded-full border border-paw-pink-200">
              Langkah 2 dari 4
            </span>
            <h2 className="text-2xl font-extrabold text-paw-ink-900 mt-2">
              Pilih Layanan Grooming & Spa 🍓
            </h2>
            <p className="text-sm text-paw-ink-500">
              Setiap paket menggunakan formula organik, hypoallergenic, dan ramah anabul.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {packages.map((pkg) => {
              const isSelected = selectedPackageId === pkg.id;
              return (
                <div
                  key={pkg.id}
                  onClick={() => setSelectedPackageId(pkg.id)}
                  className={`cursor-pointer rounded-2xl p-5 border-2 transition-all relative flex flex-col justify-between ${
                    isSelected
                      ? 'border-paw-ink-900 bg-paw-pink-50 shadow-tactile ring-2 ring-paw-pink-400'
                      : 'border-paw-ink-100 bg-white hover:border-paw-ink-900 hover:shadow-tactile-sm'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <span className="bg-paw-pink-200 text-paw-ink-900 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border border-paw-ink-900">
                        {pkg.tag}
                      </span>
                      <span className="flex items-center gap-1 text-xs font-bold text-paw-ink-500">
                        <Clock className="w-3.5 h-3.5 text-paw-pink-500" />
                        {pkg.durationMinutes} Menit
                      </span>
                    </div>

                    <h3 className="font-extrabold text-lg text-paw-ink-900 mb-1">{pkg.name}</h3>
                    <p className="text-xs text-paw-ink-500 mb-3">{pkg.description}</p>

                    <div className="space-y-1 mb-4">
                      {pkg.inclusions.map((inc, i) => (
                        <div key={i} className="flex items-center gap-1.5 text-xs text-paw-ink-700">
                          <Check className="w-3.5 h-3.5 text-paw-matcha-500 stroke-[3] shrink-0" />
                          <span>{inc}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-paw-pink-100 pt-3">
                    <div>
                      <span className="text-[11px] text-paw-ink-500 block">Biaya Jasa:</span>
                      <span className="font-extrabold text-xl text-paw-pink-600">
                        Rp {pkg.price.toLocaleString('id-ID')}
                      </span>
                    </div>
                    <div className={`w-6 h-6 rounded-full border-2 border-paw-ink-900 flex items-center justify-center ${isSelected ? 'bg-paw-pink-500 text-white' : 'bg-white'}`}>
                      {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between">
            <button
              onClick={() => setStep(1)}
              className="px-5 py-3 rounded-2xl bg-paw-cream-100 text-paw-ink-900 font-bold border-2 border-paw-ink-900 hover:bg-paw-cream-200 transition-all text-sm"
            >
              Kembali
            </button>
            <button
              onClick={() => setStep(3)}
              disabled={!selectedPackageId}
              className="px-6 py-3 rounded-2xl bg-paw-pink-500 text-white font-extrabold border-2 border-paw-ink-900 shadow-tactile hover:bg-paw-pink-600 transition-all flex items-center gap-2 text-sm"
            >
              Lanjut Pilih Slot Waktu
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: PILIH TANGGAL & SLOT REAL-TIME */}
      {step === 3 && (
        <div className="bg-white border-2 border-paw-ink-900 rounded-blob p-6 sm:p-8 shadow-tactile animate-fade-in">
          <div className="mb-6">
            <span className="text-xs font-bold tracking-wider uppercase text-paw-pink-500 bg-paw-pink-100 px-3 py-1 rounded-full border border-paw-pink-200">
              Langkah 3 dari 4
            </span>
            <h2 className="text-2xl font-extrabold text-paw-ink-900 mt-2">
              Pilih Tanggal & Jam Kedatangan ⏱️
            </h2>
            <p className="text-sm text-paw-ink-500">
              Sistem menggunakan kuota real-time untuk mencegah jadwal ganda (double-booking).
            </p>
          </div>

          {/* Tanggal Selector */}
          <div className="mb-6">
            <label className="block text-xs font-bold uppercase tracking-wider text-paw-ink-700 mb-2">
              Pilih Tanggal:
            </label>
            <div className="flex gap-2 sm:gap-3 overflow-x-auto pb-2">
              {availableDates.map((d) => (
                <button
                  key={d.date}
                  type="button"
                  onClick={() => setSelectedDate(d.date)}
                  className={`px-4 py-3 rounded-2xl border-2 text-center min-w-[90px] transition-all ${
                    selectedDate === d.date
                      ? 'border-paw-ink-900 bg-paw-pink-500 text-white shadow-tactile scale-105'
                      : 'border-paw-ink-100 bg-white hover:border-paw-ink-900'
                  }`}
                >
                  <span className="block text-[11px] font-bold opacity-80">{d.day}</span>
                  <span className="block text-sm font-extrabold">{d.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Jam Slot Matrix */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold uppercase tracking-wider text-paw-ink-700">
                Pilih Jam Slot Operasional (09:00 - 17:00):
              </label>
              {isLocked && selectedSlotTime && (
                <div className="flex items-center gap-1.5 bg-paw-pink-100 text-paw-pink-600 px-3 py-1 rounded-full border border-paw-pink-300 font-mono text-xs font-bold animate-pulse">
                  <span>🔒 Slot Dikunci Sementara:</span>
                  <span>{formatCountdown(lockCountdown)}</span>
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {slots.map((slot) => {
                const isFull = slot.booked >= slot.quota;
                const isSelected = selectedSlotTime === slot.time;
                const remaining = slot.quota - slot.booked;

                return (
                  <button
                    key={slot.id}
                    type="button"
                    disabled={isFull}
                    onClick={() => handleSelectSlot(slot)}
                    className={`p-3.5 rounded-2xl border-2 text-left transition-all relative flex flex-col justify-between ${
                      isSelected
                        ? 'border-paw-ink-900 bg-paw-pink-500 text-white shadow-tactile scale-105'
                        : isFull
                        ? 'border-gray-200 bg-gray-50 text-gray-400 cursor-not-allowed opacity-60'
                        : 'border-paw-ink-200 bg-white hover:border-paw-ink-900 hover:shadow-tactile-sm'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-mono font-bold text-base sm:text-lg">
                        {slot.time}
                      </span>
                      {isSelected ? (
                        <Check className="w-4 h-4 text-white stroke-[3]" />
                      ) : (
                        <Clock className={`w-3.5 h-3.5 ${isFull ? 'text-gray-300' : 'text-paw-pink-500'}`} />
                      )}
                    </div>
                    <span
                      className={`text-[10px] font-bold ${
                        isSelected
                          ? 'text-white/90'
                          : isFull
                          ? 'text-red-400'
                          : remaining === 1
                          ? 'text-paw-warning-500 font-extrabold'
                          : 'text-paw-matcha-700'
                      }`}
                    >
                      {isFull ? 'Penuh ❌' : remaining === 1 ? 'Sisa 1 Slot 🔥' : `Sisa ${remaining} Slot`}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Catatan Tambahan */}
          <div className="mb-6">
            <label className="block text-xs font-bold uppercase tracking-wider text-paw-ink-700 mb-1">
              Catatan Khusus untuk Groomer (Opsional):
            </label>
            <input
              type="text"
              value={specialNotes}
              onChange={(e) => setSpecialNotes(e.target.value)}
              placeholder="Contoh: Takut air dingin, jangan potong kumis, ada bekas luka di punggung..."
              className="w-full px-4 py-2.5 rounded-xl border-2 border-paw-ink-200 focus:border-paw-ink-900 focus:outline-none text-sm placeholder:text-paw-ink-300 bg-paw-cream-50"
            />
          </div>

          <div className="flex items-center justify-between">
            <button
              onClick={() => setStep(2)}
              className="px-5 py-3 rounded-2xl bg-paw-cream-100 text-paw-ink-900 font-bold border-2 border-paw-ink-900 hover:bg-paw-cream-200 transition-all text-sm"
            >
              Kembali
            </button>
            <button
              onClick={() => setStep(4)}
              disabled={!selectedSlotTime}
              className="px-6 py-3 rounded-2xl bg-paw-pink-500 text-white font-extrabold border-2 border-paw-ink-900 shadow-tactile hover:bg-paw-pink-600 transition-all flex items-center gap-2 text-sm disabled:opacity-50"
            >
              Lanjut ke Ringkasan Biaya
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: REVIEW & PEMBAYARAN */}
      {step === 4 && selectedPet && selectedPackage && (
        <div className="bg-white border-2 border-paw-ink-900 rounded-blob p-6 sm:p-8 shadow-tactile animate-fade-in">
          <div className="mb-6">
            <span className="text-xs font-bold tracking-wider uppercase text-paw-pink-500 bg-paw-pink-100 px-3 py-1 rounded-full border border-paw-pink-200">
              Langkah 4 dari 4
            </span>
            <h2 className="text-2xl font-extrabold text-paw-ink-900 mt-2">
              Ringkasan Booking & Pembayaran 🍓
            </h2>
            <p className="text-sm text-paw-ink-500">
              Periksa kembali data anabul dan jadwal sebelum melakukan pembayaran.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Left: Summary Detail */}
            <div className="bg-paw-cream-50 p-5 rounded-2xl border-2 border-paw-ink-900 space-y-3">
              <h4 className="font-extrabold text-sm text-paw-ink-900 uppercase tracking-wider pb-2 border-b border-paw-ink-100">
                Detail Reservasi
              </h4>
              <div className="flex items-center gap-3">
                <img
                  src={selectedPet.avatarUrl}
                  alt={selectedPet.name}
                  onError={handleImageError}
                  className="w-12 h-12 rounded-xl object-cover border border-paw-ink-900"
                />
                <div>
                  <p className="font-extrabold text-sm text-paw-ink-900">{selectedPet.name}</p>
                  <p className="text-xs text-paw-ink-500">{selectedPet.breed} • {selectedPet.weightKg} kg</p>
                </div>
              </div>

              <div className="text-xs space-y-2 border-t border-paw-ink-100 pt-3">
                <div className="flex justify-between">
                  <span className="text-paw-ink-500">Paket:</span>
                  <span className="font-bold text-paw-ink-900">{selectedPackage.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-paw-ink-500">Jadwal:</span>
                  <span className="font-bold text-paw-pink-600">{selectedDate} @ {selectedSlotTime} WIB</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-paw-ink-500">Durasi:</span>
                  <span className="font-bold text-paw-ink-900">~{selectedPackage.durationMinutes} Menit</span>
                </div>
                {specialNotes && (
                  <div className="bg-white p-2.5 rounded-lg border border-paw-pink-200 text-[11px] text-paw-ink-700">
                    <span className="font-bold">Catatan:</span> {specialNotes}
                  </div>
                )}
              </div>

              <div className="border-t-2 border-dashed border-paw-ink-200 pt-3 flex justify-between items-center">
                <span className="font-extrabold text-sm text-paw-ink-900">TOTAL BIAYA:</span>
                <span className="font-black text-2xl text-paw-pink-600">
                  Rp {selectedPackage.price.toLocaleString('id-ID')}
                </span>
              </div>
            </div>

            {/* Right: Payment Method & Gateway Selection */}
            <div className="bg-white p-5 rounded-2xl border-2 border-paw-ink-900 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-extrabold text-sm text-paw-ink-900 uppercase tracking-wider flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-paw-pink-500" />
                    Metode Pembayaran
                  </h4>
                  <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2 py-0.5 rounded-full border border-emerald-400">
                    OJK & 256-bit
                  </span>
                </div>

                {activePaymentDetails ? (
                  /* ALREADY PAID VIA GATEWAY */
                  <div className="bg-emerald-50 border-2 border-paw-ink-900 p-4 rounded-2xl text-center space-y-2.5 shadow-tactile-sm">
                    <div className="w-10 h-10 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-sm">
                      <CheckCircle2 className="w-6 h-6 stroke-[3]" />
                    </div>
                    <div>
                      <span className="text-[10px] bg-emerald-200 text-emerald-800 font-extrabold px-2 py-0.5 rounded-full">
                        TERVERIFIKASI
                      </span>
                      <h5 className="font-black text-sm text-paw-ink-900 mt-1">
                        Lunas via {activePaymentDetails.methodLabel}!
                      </h5>
                    </div>
                    <div className="text-[11px] font-mono text-paw-ink-700 bg-white p-2.5 rounded-xl border border-emerald-300 text-left space-y-1">
                      <div className="flex justify-between">
                        <span>No. Trx:</span>
                        <span className="font-bold text-paw-ink-900">{activePaymentDetails.transactionId}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Waktu:</span>
                        <span>{activePaymentDetails.paidAt}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsPaymentGatewayOpen(true)}
                      className="text-[11px] text-paw-pink-600 font-bold hover:underline"
                    >
                      Ubah / Bayar Ulang
                    </button>
                  </div>
                ) : (
                  /* NOT YET PAID: CHOOSE / OPEN GATEWAY */
                  <div className="space-y-3">
                    <div className="bg-paw-cream-50 p-3.5 rounded-2xl border-2 border-paw-ink-900 space-y-2.5">
                      <div className="text-xs font-bold text-paw-ink-700">
                        Pilihan Metode Pembayaran Tersedia:
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-[11px]">
                        <div className="p-2 bg-white rounded-xl border border-paw-ink-900 flex items-center gap-1.5 font-bold text-paw-ink-900 shadow-sm">
                          <QrCode className="w-3.5 h-3.5 text-paw-pink-500 shrink-0" />
                          <span className="truncate">QRIS Instant</span>
                        </div>
                        <div className="p-2 bg-white rounded-xl border border-paw-ink-900 flex items-center gap-1.5 font-bold text-paw-ink-900 shadow-sm">
                          <Building2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                          <span className="truncate">Virtual Account</span>
                        </div>
                        <div className="p-2 bg-white rounded-xl border border-paw-ink-900 flex items-center gap-1.5 font-bold text-paw-ink-900 shadow-sm">
                          <Smartphone className="w-3.5 h-3.5 text-[#118EEA] shrink-0" />
                          <span className="truncate">DANA / GoPay</span>
                        </div>
                        <div className="p-2 bg-white rounded-xl border border-paw-ink-900 flex items-center gap-1.5 font-bold text-paw-ink-900 shadow-sm">
                          <CreditCard className="w-3.5 h-3.5 text-purple-600 shrink-0" />
                          <span className="truncate">ShopeePay / CC</span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setIsPaymentGatewayOpen(true)}
                        className="w-full py-3.5 px-4 rounded-2xl bg-paw-pink-500 hover:bg-paw-pink-600 text-white font-black text-sm border-2 border-paw-ink-900 shadow-tactile active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center justify-center gap-2 group"
                      >
                        <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                        <span>Bayar Sekarang</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-4 flex items-center justify-start">
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="px-4 py-2.5 rounded-xl bg-paw-cream-100 hover:bg-paw-cream-200 text-paw-ink-900 font-bold border border-paw-ink-900 text-xs shadow-tactile-sm transition-all"
                >
                  ← Kembali ke Jadwal
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Payment Gateway Modal */}
      {selectedPackage && (
        <PaymentGatewayModal
          isOpen={isPaymentGatewayOpen}
          onClose={() => setIsPaymentGatewayOpen(false)}
          amount={selectedPackage.price}
          title={`Reservasi Grooming: ${selectedPackage.name}`}
          orderCode={`PP-${selectedDate.replace(/-/g, '')}-${selectedSlotTime.replace(':', '')}`}
          customerName={selectedPet?.name ? `Owner ${selectedPet.name}` : 'Pet Owner'}
          customerPhone="0813-1021-4043"
          onSuccess={handleGatewaySuccess}
        />
      )}
    </div>
  );
};
