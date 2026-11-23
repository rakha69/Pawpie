import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  ShieldCheck,
  QrCode,
  Building2,
  Smartphone,
  CreditCard,
  CheckCircle2,
  Copy,
  Clock,
  Check,
  ArrowRight,
  AlertCircle,
  ExternalLink,
  Lock,
  ChevronDown,
  Sparkles,
  X
} from 'lucide-react';
import { PaymentMethodType, PaymentDetails } from '../types';
import { formatIndonesianPhone, isValidIndonesianPhone } from '../utils/validation';

interface PaymentGatewayModalProps {
  isOpen: boolean;
  onClose: () => void;
  amount: number;
  title: string;
  orderCode: string;
  customerName?: string;
  customerPhone?: string;
  onSuccess: (details: PaymentDetails) => void;
}

export const PaymentGatewayModal: React.FC<PaymentGatewayModalProps> = ({
  isOpen,
  onClose,
  amount,
  title,
  orderCode,
  customerName = 'Pelanggan Setia PAWPIE',
  customerPhone = '0813-1021-4043',
  onSuccess,
}) => {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethodType>('qris');
  const [selectedBank, setSelectedBank] = useState<'BCA' | 'Mandiri' | 'BNI' | 'BRI'>('BCA');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [completedDetails, setCompletedDetails] = useState<PaymentDetails | null>(null);

  // QRIS Countdown timer (15 minutes)
  const [timeLeft, setTimeLeft] = useState<number>(900);

  // Credit card form state
  const [cardNumber, setCardNumber] = useState<string>('4111 2222 3333 4444');
  const [cardHolder, setCardHolder] = useState<string>(customerName.toUpperCase());
  const [cardExpiry, setCardExpiry] = useState<string>('12/28');
  const [cardCvv, setCardCvv] = useState<string>('888');

  // E-Wallet phone state
  const [walletPhone, setWalletPhone] = useState<string>(customerPhone);

  useEffect(() => {
    if (!isOpen) {
      setIsProcessing(false);
      setIsSuccess(false);
      setCopied(false);
      setTimeLeft(900);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen]);

  if (!isOpen) return null;

  // Format seconds to mm:ss
  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const s = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Generate Virtual Account Number based on selected Bank
  const getVaNumber = (bank: 'BCA' | 'Mandiri' | 'BNI' | 'BRI') => {
    const cleanPhone = walletPhone.replace(/\D/g, '').slice(-8) || '10214043';
    switch (bank) {
      case 'BCA':
        return `8277 0813 ${cleanPhone}`;
      case 'Mandiri':
        return `8912 0813 ${cleanPhone}`;
      case 'BNI':
        return `9881 0813 ${cleanPhone}`;
      case 'BRI':
        return `1044 0813 ${cleanPhone}`;
      default:
        return `8277 0813 ${cleanPhone}`;
    }
  };

  const handleCopyVa = (val: string) => {
    navigator.clipboard.writeText(val.replace(/\s/g, ''));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const executePayment = (method: PaymentMethodType) => {
    setIsProcessing(true);

    let label = 'QRIS';
    let extraDetails: Partial<PaymentDetails> = {};

    if (method === 'qris') {
      label = 'QRIS SiPetCare PAWPIE (Instant)';
      extraDetails = {
        transactionId: `QRIS-${Date.now().toString().slice(-8)}`,
      };
    } else if (method === 'va') {
      label = `Virtual Account ${selectedBank}`;
      extraDetails = {
        vaBank: selectedBank,
        vaNumber: getVaNumber(selectedBank),
        transactionId: `VA-${selectedBank}-${Date.now().toString().slice(-6)}`,
      };
    } else if (method === 'dana') {
      label = 'DANA E-Wallet';
      extraDetails = {
        ewalletNumber: walletPhone,
        transactionId: `DANA-${Date.now().toString().slice(-7)}`,
      };
    } else if (method === 'gopay') {
      label = 'GoPay E-Wallet';
      extraDetails = {
        ewalletNumber: walletPhone,
        transactionId: `GOPAY-${Date.now().toString().slice(-7)}`,
      };
    } else if (method === 'shopeepay') {
      label = 'ShopeePay (Cashback 30%)';
      extraDetails = {
        ewalletNumber: walletPhone,
        transactionId: `SPAY-${Date.now().toString().slice(-7)}`,
      };
    } else if (method === 'credit_card') {
      label = 'Kartu Kredit (Visa/Mastercard)';
      extraDetails = {
        cardLast4: cardNumber.replace(/\s/g, '').slice(-4) || '4444',
        transactionId: `CC-${Date.now().toString().slice(-8)}`,
      };
    }

    const finalDetails: PaymentDetails = {
      method,
      methodLabel: label,
      paidAt: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB',
      ...extraDetails,
    };

    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      setCompletedDetails(finalDetails);

      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#FB4F7D', '#22C55E', '#FEF08A', '#38BDF8'],
      });
    }, 1400);
  };

  const handleFinish = () => {
    if (completedDetails) {
      onSuccess(completedDetails);
    }
    onClose();
  };

  return (
    <div 
      data-requirement="F-06 F-07 NF-01"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-3 sm:p-4 overflow-y-auto animate-fade-in"
    >
      <div className="bg-white border-2 border-paw-ink-900 rounded-3xl max-w-2xl w-full shadow-tactile-lg overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="bg-paw-pink-100 border-b-2 border-paw-ink-900 p-4 sm:p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-paw-pink-500 text-white border-2 border-paw-ink-900 flex items-center justify-center shadow-tactile-sm">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-base sm:text-lg text-paw-ink-900">
                  PAWPIE Payment Gateway
                </h3>
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2 py-0.5 rounded-full border border-emerald-400 flex items-center gap-1">
                  <Lock className="w-2.5 h-2.5" /> 256-bit Encrypted
                </span>
              </div>
              <p className="text-xs text-paw-ink-600 truncate max-w-xs sm:max-w-md">
                {title} • No. Pesanan: <span className="font-mono font-bold text-paw-ink-900">{orderCode}</span>
              </p>
            </div>
          </div>

          {!isProcessing && !isSuccess && (
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full border-2 border-paw-ink-900 bg-white font-bold flex items-center justify-center hover:bg-paw-pink-200 text-xs shrink-0 shadow-tactile-sm transition-all"
            >
              ✕
            </button>
          )}
        </div>

        {/* Total Amount Tag */}
        <div className="bg-paw-cream-50 px-5 py-3 border-b-2 border-paw-ink-900 flex items-center justify-between">
          <span className="text-xs font-bold text-paw-ink-600">Total Pembayaran:</span>
          <span className="font-black text-xl text-paw-pink-600">
            Rp {amount.toLocaleString('id-ID')}
          </span>
        </div>

        {/* Content Body */}
        {isSuccess && completedDetails ? (
          /* SUCCESS SCREEN */
          <div className="p-6 sm:p-8 text-center space-y-4 overflow-y-auto">
            <div className="w-16 h-16 rounded-full bg-emerald-100 border-2 border-paw-ink-900 text-emerald-600 flex items-center justify-center mx-auto shadow-tactile animate-bounce">
              <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
            </div>
            <div>
              <span className="bg-emerald-100 text-emerald-800 text-xs font-extrabold px-3 py-1 rounded-full border border-emerald-400">
                PEMBAYARAN TERVERIFIKASI
              </span>
              <h2 className="text-2xl font-black text-paw-ink-900 mt-2">
                Pembayaran Berhasil! 🎉
              </h2>
              <p className="text-xs text-paw-ink-600 max-w-md mx-auto mt-1">
                Transaksi Anda telah berhasil diverifikasi oleh sistem. Pesanan akan langsung diproses otomatis.
              </p>
            </div>

            <div className="bg-paw-cream-100 p-4 rounded-2xl border-2 border-paw-ink-900 max-w-md mx-auto text-left font-mono text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-paw-ink-500">Metode:</span>
                <span className="font-bold text-paw-ink-900">{completedDetails.methodLabel}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-paw-ink-500">No. Transaksi:</span>
                <span className="font-bold text-paw-ink-900">{completedDetails.transactionId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-paw-ink-500">Waktu Bayar:</span>
                <span className="font-bold text-paw-ink-900">{completedDetails.paidAt}</span>
              </div>
              <div className="flex justify-between pt-1 border-t border-paw-ink-300 font-extrabold text-sm">
                <span>Total Dibayar:</span>
                <span className="text-paw-pink-600">Rp {amount.toLocaleString('id-ID')}</span>
              </div>
            </div>

            <button
              onClick={handleFinish}
              className="w-full max-w-md py-3 rounded-2xl bg-paw-pink-500 text-white font-extrabold text-sm border-2 border-paw-ink-900 shadow-tactile hover:bg-paw-pink-600 active:translate-x-0.5 active:translate-y-0.5 transition-all mx-auto flex items-center justify-center gap-2"
            >
              <span>Lanjutkan ke Pesanan Anda</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : isProcessing ? (
          /* PROCESSING SCREEN */
          <div className="p-12 text-center space-y-4 my-auto">
            <div className="w-16 h-16 rounded-full border-4 border-paw-pink-500 border-t-transparent animate-spin mx-auto" />
            <h4 className="font-black text-lg text-paw-ink-900">
              Memproses Pembayaran...
            </h4>
            <p className="text-xs text-paw-ink-600 max-w-sm mx-auto">
              Sedang menghubungkan ke server gateway perbankan & memverifikasi transaksi Anda. Harap tunggu sebentar.
            </p>
          </div>
        ) : (
          /* PAYMENT SELECTION SCREEN */
          <div className="flex-1 overflow-y-auto grid grid-cols-1 md:grid-cols-12 min-h-0">
            {/* Left Column: Payment Method List */}
            <div className="md:col-span-5 bg-paw-cream-50/50 p-3 sm:p-4 border-b-2 md:border-b-0 md:border-r-2 border-paw-ink-900 space-y-1.5 overflow-y-auto">
              <div className="text-[11px] font-extrabold text-paw-ink-500 px-2 uppercase tracking-wider mb-2">
                Pilih Metode Pembayaran:
              </div>

              {/* QRIS */}
              <button
                type="button"
                onClick={() => setSelectedMethod('qris')}
                className={`w-full p-2.5 rounded-xl border-2 text-left flex items-center justify-between transition-all ${selectedMethod === 'qris'
                  ? 'bg-paw-pink-500 text-white border-paw-ink-900 shadow-tactile-sm'
                  : 'bg-white text-paw-ink-900 border-paw-ink-900 hover:bg-paw-pink-50'
                  }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className={`p-1.5 rounded-lg border border-paw-ink-900 ${selectedMethod === 'qris' ? 'bg-white text-paw-pink-600' : 'bg-paw-pink-100 text-paw-pink-600'}`}>
                    <QrCode className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-extrabold text-xs">QRIS (Semua E-Wallet & Bank)</div>
                    <div className={`text-[10px] ${selectedMethod === 'qris' ? 'text-pink-100' : 'text-paw-ink-500'}`}>BCA, Mandiri, GoPay, OVO, Shopee</div>
                  </div>
                </div>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-400 text-paw-ink-900 shrink-0">
                  INSTANT
                </span>
              </button>

              {/* Virtual Account */}
              <button
                type="button"
                onClick={() => setSelectedMethod('va')}
                className={`w-full p-2.5 rounded-xl border-2 text-left flex items-center justify-between transition-all ${selectedMethod === 'va'
                  ? 'bg-paw-pink-500 text-white border-paw-ink-900 shadow-tactile-sm'
                  : 'bg-white text-paw-ink-900 border-paw-ink-900 hover:bg-paw-pink-50'
                  }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className={`p-1.5 rounded-lg border border-paw-ink-900 ${selectedMethod === 'va' ? 'bg-white text-blue-600' : 'bg-blue-100 text-blue-600'}`}>
                    <Building2 className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-extrabold text-xs">Virtual Account</div>
                    <div className={`text-[10px] ${selectedMethod === 'va' ? 'text-pink-100' : 'text-paw-ink-500'}`}>BCA, Mandiri, BNI, BRI</div>
                  </div>
                </div>
                <span className="text-xs font-bold">›</span>
              </button>

              {/* DANA */}
              <button
                type="button"
                onClick={() => setSelectedMethod('dana')}
                className={`w-full p-2.5 rounded-xl border-2 text-left flex items-center justify-between transition-all ${selectedMethod === 'dana'
                  ? 'bg-paw-pink-500 text-white border-paw-ink-900 shadow-tactile-sm'
                  : 'bg-white text-paw-ink-900 border-paw-ink-900 hover:bg-paw-pink-50'
                  }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className={`p-1.5 rounded-lg border border-paw-ink-900 ${selectedMethod === 'dana' ? 'bg-white text-[#118EEA]' : 'bg-sky-100 text-[#118EEA]'}`}>
                    <Smartphone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-extrabold text-xs">DANA</div>
                    <div className={`text-[10px] ${selectedMethod === 'dana' ? 'text-pink-100' : 'text-paw-ink-500'}`}>Dompet Digital DANA</div>
                  </div>
                </div>
                <span className="text-xs font-bold">›</span>
              </button>

              {/* GoPay */}
              <button
                type="button"
                onClick={() => setSelectedMethod('gopay')}
                className={`w-full p-2.5 rounded-xl border-2 text-left flex items-center justify-between transition-all ${selectedMethod === 'gopay'
                  ? 'bg-paw-pink-500 text-white border-paw-ink-900 shadow-tactile-sm'
                  : 'bg-white text-paw-ink-900 border-paw-ink-900 hover:bg-paw-pink-50'
                  }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className={`p-1.5 rounded-lg border border-paw-ink-900 ${selectedMethod === 'gopay' ? 'bg-white text-[#00AA13]' : 'bg-emerald-100 text-[#00AA13]'}`}>
                    <Smartphone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-extrabold text-xs">GoPay</div>
                    <div className={`text-[10px] ${selectedMethod === 'gopay' ? 'text-pink-100' : 'text-paw-ink-500'}`}>Gojek & GoPay Coins</div>
                  </div>
                </div>
                <span className="text-xs font-bold">›</span>
              </button>

              {/* ShopeePay */}
              <button
                type="button"
                onClick={() => setSelectedMethod('shopeepay')}
                className={`w-full p-2.5 rounded-xl border-2 text-left flex items-center justify-between transition-all ${selectedMethod === 'shopeepay'
                  ? 'bg-paw-pink-500 text-white border-paw-ink-900 shadow-tactile-sm'
                  : 'bg-white text-paw-ink-900 border-paw-ink-900 hover:bg-paw-pink-50'
                  }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className={`p-1.5 rounded-lg border border-paw-ink-900 ${selectedMethod === 'shopeepay' ? 'bg-white text-[#EE4D2D]' : 'bg-orange-100 text-[#EE4D2D]'}`}>
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-extrabold text-xs">ShopeePay</div>
                    <div className={`text-[10px] ${selectedMethod === 'shopeepay' ? 'text-pink-100' : 'text-paw-ink-500'}`}>Cashback Koin 30%</div>
                  </div>
                </div>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-300 text-paw-ink-900 shrink-0">
                  PROMO
                </span>
              </button>

              {/* Credit Card */}
              <button
                type="button"
                onClick={() => setSelectedMethod('credit_card')}
                className={`w-full p-2.5 rounded-xl border-2 text-left flex items-center justify-between transition-all ${selectedMethod === 'credit_card'
                  ? 'bg-paw-pink-500 text-white border-paw-ink-900 shadow-tactile-sm'
                  : 'bg-white text-paw-ink-900 border-paw-ink-900 hover:bg-paw-pink-50'
                  }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className={`p-1.5 rounded-lg border border-paw-ink-900 ${selectedMethod === 'credit_card' ? 'bg-white text-purple-600' : 'bg-purple-100 text-purple-600'}`}>
                    <CreditCard className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-extrabold text-xs">Kartu Kredit / Debit</div>
                    <div className={`text-[10px] ${selectedMethod === 'credit_card' ? 'text-pink-100' : 'text-paw-ink-500'}`}>Visa, Mastercard, JCB</div>
                  </div>
                </div>
                <span className="text-xs font-bold">›</span>
              </button>
            </div>

            {/* Right Column: Active Payment Method Detail */}
            <div className="md:col-span-7 p-4 sm:p-5 flex flex-col justify-between overflow-y-auto space-y-4">
              {/* DETAILS FOR QRIS */}
              {selectedMethod === 'qris' && (
                <div className="space-y-4 text-center">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-paw-ink-900">
                      Scan QRIS Code
                    </span>
                    <span className="flex items-center gap-1 text-[11px] font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full border border-amber-300">
                      <Clock className="w-3 h-3" />
                      Kedaluwarsa dlm {formatTime(timeLeft)}
                    </span>
                  </div>

                  {/* QRIS Graphic */}
                  <div className="bg-paw-cream-50 p-4 rounded-2xl border-2 border-paw-ink-900 max-w-[240px] mx-auto shadow-tactile-sm">
                    <div className="bg-white p-3 rounded-xl border border-paw-ink-900">
                      <div className="flex items-center justify-between mb-2 pb-1 border-b border-paw-ink-200">
                        <span className="font-black text-xs text-paw-ink-900">QRIS</span>
                        <span className="text-[10px] font-bold text-paw-pink-600">PAWPIE PAY</span>
                      </div>
                      {/* Generated SVG QR Code pattern mockup with logo in center */}
                      <div className="relative w-40 h-40 mx-auto bg-slate-900 p-2 rounded-lg flex flex-col justify-between text-white font-mono text-[9px] select-none">
                        <div className="flex justify-between items-center text-[10px]">
                          <span className="bg-white text-black font-extrabold px-1 rounded">QR</span>
                          <span className="text-emerald-400 font-bold">NMID: ID1029</span>
                        </div>
                        <div className="my-auto text-center space-y-1">
                          <div className="w-10 h-10 mx-auto rounded-full bg-white p-1 border-2 border-paw-pink-500 flex items-center justify-center">
                            <img src="/images/pawpie-logo.png" alt="PAWPIE" className="w-full h-full object-contain" />
                          </div>
                          <div className="text-[8px] text-slate-300 font-sans font-bold">
                            PAWPIE PET CARE
                          </div>
                        </div>
                        <div className="text-[8px] text-center text-slate-400 truncate">
                          {orderCode}
                        </div>
                      </div>
                      <p className="text-[10px] text-paw-ink-500 mt-2 font-medium">
                        Dukung: GoPay, OVO, DANA, BCA Mobile, Livin, BRImo, ShopeePay
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-paw-ink-600">
                    Buka aplikasi perbankan atau e-wallet pilihan Anda, lalu scan QR di atas.
                  </p>

                  <button
                    type="button"
                    onClick={() => executePayment('qris')}
                    className="w-full py-3 rounded-2xl bg-paw-matcha-500 hover:bg-paw-matcha-700 text-white font-black text-xs sm:text-sm border-2 border-paw-ink-900 shadow-tactile active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center justify-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Simulasikan Scan & Pembayaran Selesai</span>
                  </button>
                </div>
              )}

              {/* DETAILS FOR VIRTUAL ACCOUNT */}
              {selectedMethod === 'va' && (
                <div className="space-y-4">
                  <div className="text-xs font-extrabold text-paw-ink-900">
                    Pilih Bank Virtual Account:
                  </div>

                  {/* Bank Selector Tabs */}
                  <div className="grid grid-cols-4 gap-2">
                    {(['BCA', 'Mandiri', 'BNI', 'BRI'] as const).map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setSelectedBank(b)}
                        className={`py-2 px-1 rounded-xl text-xs font-black border-2 transition-all ${selectedBank === b
                          ? 'bg-paw-ink-900 text-white border-paw-ink-900 shadow-tactile-sm'
                          : 'bg-white text-paw-ink-900 border-paw-ink-900 hover:bg-paw-pink-50'
                          }`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>

                  {/* VA Number Card */}
                  <div className="bg-paw-cream-100 p-4 rounded-2xl border-2 border-paw-ink-900 space-y-2">
                    <div className="flex items-center justify-between text-xs text-paw-ink-600 font-bold">
                      <span>Nomor Virtual Account {selectedBank}:</span>
                      <span className="text-[10px] bg-white px-2 py-0.5 rounded-full border border-paw-ink-900">
                        Proses Otomatis
                      </span>
                    </div>

                    <div className="flex items-center justify-between bg-white p-2.5 rounded-xl border border-paw-ink-900">
                      <span className="font-mono font-black text-base text-paw-ink-900 tracking-wider">
                        {getVaNumber(selectedBank)}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopyVa(getVaNumber(selectedBank))}
                        className="px-2.5 py-1 rounded-lg bg-paw-pink-100 hover:bg-paw-pink-200 text-paw-pink-600 text-xs font-extrabold border border-paw-pink-300 flex items-center gap-1 transition-all"
                      >
                        {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copied ? 'Tersalin' : 'Salin'}</span>
                      </button>
                    </div>

                    <p className="text-[11px] text-paw-ink-500">
                      Transfer tepat sesuai total nominal <span className="font-bold text-paw-ink-900">Rp {amount.toLocaleString('id-ID')}</span> agar terverifikasi otomatis.
                    </p>
                  </div>

                  {/* Instructions snippet */}
                  <div className="bg-white p-3 rounded-xl border border-paw-ink-200 text-[11px] space-y-1 text-paw-ink-700">
                    <div className="font-bold text-paw-ink-900">Petunjuk Transfer M-Banking {selectedBank}:</div>
                    <ol className="list-decimal pl-4 space-y-0.5 text-[10px]">
                      <li>Buka aplikasi m-Banking {selectedBank} Anda.</li>
                      <li>Pilih menu <strong>Transfer</strong> &gt; <strong>Virtual Account</strong>.</li>
                      <li>Tempel nomor VA di atas lalu konfirmasi pembayaran.</li>
                    </ol>
                  </div>

                  <button
                    type="button"
                    onClick={() => executePayment('va')}
                    className="w-full py-3 rounded-2xl bg-paw-matcha-500 hover:bg-paw-matcha-700 text-white font-black text-xs sm:text-sm border-2 border-paw-ink-900 shadow-tactile active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center justify-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Simulasikan Transfer M-Banking Selesai</span>
                  </button>
                </div>
              )}

              {/* DETAILS FOR DANA */}
              {selectedMethod === 'dana' && (
                <div className="space-y-4">
                  <div className="bg-[#118EEA]/10 border-2 border-[#118EEA] p-4 rounded-2xl space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-[#118EEA] text-white flex items-center justify-center font-bold text-xs">
                        DANA
                      </div>
                      <div>
                        <div className="font-extrabold text-xs text-paw-ink-900">Hubungkan Akun DANA</div>
                        <div className="text-[10px] text-paw-ink-500">Pembayaran 1-Klik Instan Bebas Biaya Layanan</div>
                      </div>
                    </div>

                    <div className="pt-2">
                      <label className="text-[11px] font-bold text-paw-ink-700 block mb-1">
                        Nomor Handphone Terdaftar DANA:
                      </label>
                      <input
                        type="text"
                        value={walletPhone}
                        onChange={(e) => setWalletPhone(formatIndonesianPhone(e.target.value))}
                        className="w-full p-2.5 rounded-xl border border-paw-ink-900 font-mono text-sm font-bold bg-white"
                        placeholder="+62813-XXXX-XXXX"
                      />
                    </div>
                  </div>

                  <div className="bg-emerald-50 border border-emerald-300 p-2.5 rounded-xl text-xs font-bold text-emerald-800 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                    <span>Saldo DANA terdeteksi mencukupi (Rp 500.000). Siap didebit langsung.</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => executePayment('dana')}
                    className="w-full py-3 rounded-2xl bg-[#118EEA] hover:bg-[#0e78c7] text-white font-black text-xs sm:text-sm border-2 border-paw-ink-900 shadow-tactile active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center justify-center gap-2"
                  >
                    <span>Bayar Rp {amount.toLocaleString('id-ID')} dengan DANA</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* DETAILS FOR GOPAY */}
              {selectedMethod === 'gopay' && (
                <div className="space-y-4">
                  <div className="bg-[#00AA13]/10 border-2 border-[#00AA13] p-4 rounded-2xl space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-[#00AA13] text-white flex items-center justify-center font-bold text-xs">
                        GoPay
                      </div>
                      <div>
                        <div className="font-extrabold text-xs text-paw-ink-900">Pembayaran Instan GoPay</div>
                        <div className="text-[10px] text-paw-ink-500">Terhubung langsung ke akun Gojek</div>
                      </div>
                    </div>

                    <div className="pt-2">
                      <label className="text-[11px] font-bold text-paw-ink-700 block mb-1">
                        Nomor Handphone GoPay:
                      </label>
                      <input
                        type="text"
                        value={walletPhone}
                        onChange={(e) => setWalletPhone(formatIndonesianPhone(e.target.value))}
                        className="w-full p-2.5 rounded-xl border border-paw-ink-900 font-mono text-sm font-bold bg-white"
                        placeholder="+62813-XXXX-XXXX"
                      />
                    </div>
                  </div>

                  <div className="bg-paw-cream-100 p-3 rounded-xl border border-paw-ink-200 text-xs text-paw-ink-800 flex items-center justify-between">
                    <span>Dapatkan GoPay Coins:</span>
                    <span className="font-bold text-[#00AA13]">+2.500 Coins ✨</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => executePayment('gopay')}
                    className="w-full py-3 rounded-2xl bg-[#00AA13] hover:bg-[#008f10] text-white font-black text-xs sm:text-sm border-2 border-paw-ink-900 shadow-tactile active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center justify-center gap-2"
                  >
                    <span>Konfirmasi & Bayar via GoPay</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* DETAILS FOR SHOPEEPAY */}
              {selectedMethod === 'shopeepay' && (
                <div className="space-y-4">
                  <div className="bg-[#EE4D2D]/10 border-2 border-[#EE4D2D] p-4 rounded-2xl space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-[#EE4D2D] text-white flex items-center justify-center font-bold text-xs">
                        Shopee
                      </div>
                      <div>
                        <div className="font-extrabold text-xs text-paw-ink-900">ShopeePay Direct</div>
                        <div className="text-[10px] text-paw-ink-500">Gunakan koin Shopee untuk hemat ekstra</div>
                      </div>
                    </div>

                    <div className="pt-2">
                      <label className="text-[11px] font-bold text-paw-ink-700 block mb-1">
                        Nomor Terdaftar ShopeePay:
                      </label>
                      <input
                        type="text"
                        value={walletPhone}
                        onChange={(e) => setWalletPhone(formatIndonesianPhone(e.target.value))}
                        className="w-full p-2.5 rounded-xl border border-paw-ink-900 font-mono text-sm font-bold bg-white"
                        placeholder="+62813-XXXX-XXXX"
                      />
                    </div>
                  </div>

                  <div className="bg-amber-50 border border-amber-300 p-2.5 rounded-xl text-xs font-bold text-amber-900 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>Voucher Cashback 30% Terpasang Otomatis!</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => executePayment('shopeepay')}
                    className="w-full py-3 rounded-2xl bg-[#EE4D2D] hover:bg-[#d63c1e] text-white font-black text-xs sm:text-sm border-2 border-paw-ink-900 shadow-tactile active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center justify-center gap-2"
                  >
                    <span>Bayar dengan ShopeePay</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* DETAILS FOR CREDIT CARD */}
              {selectedMethod === 'credit_card' && (
                <div className="space-y-3">
                  {/* Visual Card Mockup */}
                  <div className="bg-gradient-to-tr from-paw-ink-900 via-slate-800 to-paw-pink-600 p-4 rounded-2xl border-2 border-paw-ink-900 text-white shadow-tactile-sm space-y-3 font-mono">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-black tracking-widest">PAWPIE PAY</span>
                      <div className="flex gap-1 font-bold">
                        <span className="text-amber-400">VISA</span>
                        <span>/</span>
                        <span className="text-red-400">MC</span>
                      </div>
                    </div>
                    <div className="text-sm sm:text-base font-black tracking-widest text-center py-1">
                      {cardNumber || '•••• •••• •••• ••••'}
                    </div>
                    <div className="flex justify-between text-[10px] text-slate-300">
                      <div>
                        <div className="text-[8px] uppercase">Cardholder</div>
                        <div className="font-bold truncate max-w-[150px]">{cardHolder || 'ANABUL LOVER'}</div>
                      </div>
                      <div>
                        <div className="text-[8px] uppercase">Expires</div>
                        <div className="font-bold">{cardExpiry || 'MM/YY'}</div>
                      </div>
                    </div>
                  </div>

                  {/* Form fields */}
                  <div className="space-y-2">
                    <div>
                      <label className="text-[10px] font-bold text-paw-ink-700 block mb-0.5">Nomor Kartu (16 Digit):</label>
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        className="w-full p-2 rounded-xl border border-paw-ink-900 text-xs font-mono font-bold"
                        placeholder="4111 2222 3333 4444"
                        maxLength={19}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-[10px] font-bold text-paw-ink-700 block mb-0.5">Masa Berlaku:</label>
                        <input
                          type="text"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          className="w-full p-2 rounded-xl border border-paw-ink-900 text-xs font-mono font-bold"
                          placeholder="12/28"
                          maxLength={5}
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-paw-ink-700 block mb-0.5">CVV (3 Digit):</label>
                        <input
                          type="password"
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value)}
                          className="w-full p-2 rounded-xl border border-paw-ink-900 text-xs font-mono font-bold"
                          placeholder="•••"
                          maxLength={4}
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => executePayment('credit_card')}
                    className="w-full py-3 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-black text-xs sm:text-sm border-2 border-paw-ink-900 shadow-tactile active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center justify-center gap-2"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>Bayar Rp {amount.toLocaleString('id-ID')} (3D Secure)</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
