import React, { useState } from 'react';
import { Product, CartItem, PaymentDetails } from '../types';
import { 
  ShoppingBag, 
  Star, 
  Plus, 
  Minus, 
  Trash2, 
  Check, 
  ArrowRight, 
  ShieldCheck, 
  Tag,
  CreditCard,
  QrCode,
  Smartphone,
  Building2
} from 'lucide-react';
import { handleImageError } from '../utils/imageFallback';
import confetti from 'canvas-confetti';
import { PaymentGatewayModal } from './PaymentGatewayModal';

interface CatalogShopProps {
  products: Product[];
  cart: CartItem[];
  onAddToCart: (product: Product) => void;
  onUpdateCartQuantity: (productId: string, quantity: number) => void;
  onRemoveFromCart: (productId: string) => void;
  onClearCart: () => void;
  isCartOpen: boolean;
  onCloseCart: () => void;
}

export const CatalogShop: React.FC<CatalogShopProps> = ({
  products,
  cart,
  onAddToCart,
  onUpdateCartQuantity,
  onRemoveFromCart,
  onClearCart,
  isCartOpen,
  onCloseCart,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [pickupMethod, setPickupMethod] = useState<'PICKUP_WITH_GROOMING' | 'HOME_DELIVERY'>('PICKUP_WITH_GROOMING');
  const [customerName, setCustomerName] = useState<string>('');
  const [deliveryAddress, setDeliveryAddress] = useState<string>('');
  const [checkoutDone, setCheckoutDone] = useState<boolean>(false);
  const [isPaymentGatewayOpen, setIsPaymentGatewayOpen] = useState<boolean>(false);
  const [paidDetails, setPaidDetails] = useState<PaymentDetails | null>(null);

  const categories = ['Semua', 'Pakan', 'Snack & Vitamin', 'Aksesoris & Mainan', 'Shampo & Care'];

  const filteredProducts = products.filter((p) => {
    const matchesCat = selectedCategory === 'Semua' || p.category === selectedCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const cartSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const deliveryFee = pickupMethod === 'HOME_DELIVERY' ? 15000 : 0;
  const cartGrandTotal = cartSubtotal + deliveryFee;

  const handlePaymentSuccess = (details: PaymentDetails) => {
    setPaidDetails(details);
    setCheckoutDone(true);
    onClearCart();
    confetti({
      particleCount: 90,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FB4F7D', '#FFB6C1', '#FEF08A'],
    });
  };

  return (
    <div 
      data-requirement="F-15"
      className="max-w-7xl mx-auto my-6 px-4"
    >
      {/* Hero Banner Catalog */}
      <div className="bg-gradient-to-r from-paw-pink-100 via-paw-cream-50 to-paw-butter-50 border-2 border-paw-ink-900 rounded-blob p-6 sm:p-8 shadow-tactile mb-8 relative overflow-hidden">
        <div className="relative z-10 max-w-xl">
          <span className="inline-block bg-paw-pink-500 text-white font-extrabold text-xs px-3 py-1 rounded-full uppercase tracking-wider mb-2">
            PAWPIE E-CATALOG 🛍️
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-paw-ink-900 mb-2">
            Kebutuhan & Camilan Favorit Anabul
          </h1>
          <p className="text-xs sm:text-sm text-paw-ink-700 leading-relaxed">
            Dapat diambil langsung saat menjemput anabul selesai salon (*Combined Pickup*) atau dikirim langsung ke rumah Anda.
          </p>
        </div>
        <div className="hidden lg:block absolute right-8 top-1/2 -translate-y-1/2 text-8xl select-none opacity-80 rotate-6">
          🍓🐾
        </div>
      </div>

      {/* Filter Category & Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-6">
        {/* Category Pills */}
        <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-2xl text-xs font-bold whitespace-nowrap border-2 transition-all ${
                selectedCategory === cat
                  ? 'border-paw-ink-900 bg-paw-pink-500 text-white shadow-tactile'
                  : 'border-paw-ink-100 bg-white text-paw-ink-700 hover:border-paw-ink-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Cari pakan, snack, shampo..."
          className="px-4 py-2.5 rounded-2xl border-2 border-paw-ink-200 focus:border-paw-ink-900 text-xs font-semibold bg-white placeholder:text-paw-ink-300 w-full sm:w-64"
        />
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 mb-12">
        {filteredProducts.map((product) => {
          const cartItem = cart.find((c) => c.product.id === product.id);
          const currentQty = cartItem ? cartItem.quantity : 0;
          const isOutOfStock = product.stock <= 0;

          return (
            <div
              key={product.id}
              className="bg-white border-2 border-paw-ink-900 rounded-blob p-4 shadow-tactile flex flex-col justify-between hover:-translate-y-1 transition-all group"
            >
              <div>
                {/* Product Image & Badges */}
                <div className="relative rounded-2xl overflow-hidden border-2 border-paw-ink-900 aspect-square mb-3 bg-paw-cream-50">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    onError={handleImageError}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {product.badge && (
                    <span className="absolute top-2 left-2 bg-paw-pink-500 text-white text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border border-paw-ink-900 shadow-sm">
                      {product.badge}
                    </span>
                  )}
                  <span className="absolute bottom-2 right-2 bg-white/95 text-paw-ink-900 text-[10px] font-bold px-2 py-0.5 rounded-full border border-paw-ink-900 flex items-center gap-1 shadow-sm">
                    <Star className="w-3 h-3 text-paw-butter-400 fill-paw-butter-400" />
                    {product.rating} ({product.soldCount})
                  </span>
                </div>

                <div className="text-[10px] font-bold uppercase tracking-wider text-paw-pink-600 mb-1">
                  {product.category}
                </div>
                <h3 className="font-extrabold text-sm sm:text-base text-paw-ink-900 line-clamp-2 mb-1">
                  {product.name}
                </h3>
                <p className="text-xs text-paw-ink-500 line-clamp-2 mb-3">
                  {product.description}
                </p>
              </div>

              {/* Price & Action Button */}
              <div className="border-t border-paw-ink-100 pt-3 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-paw-ink-500 block">
                    Stok: {product.stock > 0 ? `${product.stock} pcs` : 'Habis'}
                  </span>
                  <span className="font-extrabold text-base sm:text-lg text-paw-ink-900">
                    Rp {product.price.toLocaleString('id-ID')}
                  </span>
                </div>

                {currentQty > 0 ? (
                  <div className="flex items-center gap-1.5 bg-paw-pink-50 border-2 border-paw-ink-900 rounded-xl p-1 shadow-tactile-sm">
                    <button
                      onClick={() => onUpdateCartQuantity(product.id, currentQty - 1)}
                      className="w-6 h-6 rounded-lg bg-white border border-paw-ink-900 flex items-center justify-center font-bold text-xs hover:bg-paw-pink-200"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="font-black text-xs px-1 text-paw-pink-600">{currentQty}</span>
                    <button
                      disabled={currentQty >= product.stock}
                      onClick={() => onAddToCart(product)}
                      className="w-6 h-6 rounded-lg bg-paw-pink-500 text-white border border-paw-ink-900 flex items-center justify-center font-bold text-xs hover:bg-paw-pink-600 disabled:opacity-40"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                ) : (
                  <button
                    disabled={isOutOfStock}
                    onClick={() => onAddToCart(product)}
                    className="px-3.5 py-2 rounded-xl bg-paw-pink-500 hover:bg-paw-pink-600 disabled:bg-gray-200 disabled:text-gray-400 text-white font-extrabold text-xs border-2 border-paw-ink-900 shadow-tactile-sm transition-all flex items-center gap-1.5"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    + Keranjang
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Cart Drawer / Slide-Over Modal */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-md bg-white border-l-2 border-paw-ink-900 h-full flex flex-col shadow-2xl">
            {/* Header */}
            <div className="p-5 border-b-2 border-paw-ink-900 bg-paw-pink-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-paw-pink-600" />
                <h3 className="font-extrabold text-base text-paw-ink-900">
                  Keranjang Belanja ({cart.length} Item)
                </h3>
              </div>
              <button
                onClick={onCloseCart}
                className="w-8 h-8 rounded-full border-2 border-paw-ink-900 bg-white font-bold flex items-center justify-center hover:bg-paw-pink-200 text-xs"
              >
                ✕
              </button>
            </div>

            {/* Cart Content */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {checkoutDone ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 border-2 border-paw-ink-900 flex items-center justify-center text-3xl shadow-tactile-sm">
                    🎉
                  </div>
                  <h4 className="font-extrabold text-lg text-paw-ink-900">
                    Pesanan Berhasil Dibayar!
                  </h4>
                  {paidDetails && (
                    <div className="bg-paw-cream-100 border border-paw-ink-900 p-3 rounded-2xl text-xs space-y-1 w-full text-left font-mono">
                      <div className="flex justify-between">
                        <span className="text-paw-ink-500">Metode:</span>
                        <span className="font-bold text-paw-ink-900">{paidDetails.methodLabel}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-paw-ink-500">No. Trx:</span>
                        <span className="font-bold text-paw-ink-900">{paidDetails.transactionId}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-paw-ink-500">Waktu:</span>
                        <span>{paidDetails.paidAt}</span>
                      </div>
                    </div>
                  )}
                  <p className="text-xs text-paw-ink-500">
                    Stok produk telah dikurangi otomatis. Nota pesanan telah dicatat di sistem kasir dan siap disiapkan.
                  </p>
                  <button
                    onClick={() => {
                      setCheckoutDone(false);
                      setPaidDetails(null);
                      onCloseCart();
                    }}
                    className="px-6 py-2.5 rounded-xl bg-paw-pink-500 text-white font-extrabold text-xs border border-paw-ink-900 shadow-tactile-sm hover:bg-paw-pink-600 transition-all"
                  >
                    Tutup & Lanjut Belanja
                  </button>
                </div>
              ) : cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center text-paw-ink-400 space-y-2">
                  <ShoppingBag className="w-12 h-12 stroke-[1.5]" />
                  <p className="font-bold text-sm text-paw-ink-700">Keranjang Masih Kosong</p>
                  <p className="text-xs text-paw-ink-400">Pilih snack atau pakan lezat untuk anabul yuk!</p>
                </div>
              ) : (
                <>
                  {/* Items List */}
                  {cart.map(({ product, quantity }) => (
                    <div
                      key={product.id}
                      className="flex items-center gap-3 p-3 bg-paw-cream-50 rounded-2xl border-2 border-paw-ink-100"
                    >
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        onError={handleImageError}
                        className="w-14 h-14 rounded-xl object-cover border border-paw-ink-900 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-extrabold text-xs text-paw-ink-900 truncate">
                          {product.name}
                        </h4>
                        <p className="text-xs font-bold text-paw-pink-600">
                          Rp {product.price.toLocaleString('id-ID')}
                        </p>

                        <div className="flex items-center gap-2 mt-1">
                          <button
                            onClick={() => onUpdateCartQuantity(product.id, quantity - 1)}
                            className="w-5 h-5 rounded bg-white border border-paw-ink-900 flex items-center justify-center text-xs font-bold"
                          >
                            -
                          </button>
                          <span className="font-mono text-xs font-bold">{quantity}</span>
                          <button
                            disabled={quantity >= product.stock}
                            onClick={() => onUpdateCartQuantity(product.id, quantity + 1)}
                            className="w-5 h-5 rounded bg-white border border-paw-ink-900 flex items-center justify-center text-xs font-bold disabled:opacity-40"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <button
                        onClick={() => onRemoveFromCart(product.id)}
                        className="text-paw-ink-300 hover:text-red-500 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}

                  {/* Pickup / Delivery Options */}
                  <div className="pt-4 border-t-2 border-dashed border-paw-ink-200">
                    <label className="block text-xs font-bold uppercase tracking-wider text-paw-ink-700 mb-2">
                      Metode Pengambilan Barang:
                    </label>
                    <div className="space-y-2">
                      <label
                        onClick={() => setPickupMethod('PICKUP_WITH_GROOMING')}
                        className={`flex items-center justify-between p-3 rounded-xl border-2 cursor-pointer transition-all ${
                          pickupMethod === 'PICKUP_WITH_GROOMING'
                            ? 'border-paw-ink-900 bg-paw-pink-100 shadow-tactile-sm'
                            : 'border-paw-ink-100 bg-white'
                        }`}
                      >
                        <div>
                          <span className="block font-extrabold text-xs text-paw-ink-900">
                            Ambil di Toko saat Jemput Grooming 🐾
                          </span>
                          <span className="text-[10px] text-paw-ink-500">
                            Disatukan dengan pengambilan anabul di resepsionis
                          </span>
                        </div>
                        <span className="text-xs font-bold text-paw-matcha-700">GRATIS</span>
                      </label>

                      <label
                        onClick={() => setPickupMethod('HOME_DELIVERY')}
                        className={`flex items-center justify-between p-3 rounded-xl border-2 cursor-pointer transition-all ${
                          pickupMethod === 'HOME_DELIVERY'
                            ? 'border-paw-ink-900 bg-paw-pink-100 shadow-tactile-sm'
                            : 'border-paw-ink-100 bg-white'
                        }`}
                      >
                        <div>
                          <span className="block font-extrabold text-xs text-paw-ink-900">
                            Kirim ke Alamat Rumah 🛵
                          </span>
                          <span className="text-[10px] text-paw-ink-500">
                            Kurir instan petshop lokal
                          </span>
                        </div>
                        <span className="text-xs font-bold text-paw-ink-900">+Rp 15.000</span>
                      </label>
                    </div>

                    {pickupMethod === 'HOME_DELIVERY' && (
                      <div className="mt-3">
                        <textarea
                          value={deliveryAddress}
                          onChange={(e) => setDeliveryAddress(e.target.value)}
                          placeholder="Masukkan alamat pengiriman lengkap..."
                          className="w-full p-2.5 text-xs rounded-xl border-2 border-paw-ink-200 focus:border-paw-ink-900"
                          rows={2}
                        />
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>

            {/* Footer Summary & Checkout */}
            {!checkoutDone && cart.length > 0 && (
              <div className="p-5 border-t-2 border-paw-ink-900 bg-paw-cream-50 space-y-3">
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between text-paw-ink-500">
                    <span>Subtotal Barang:</span>
                    <span>Rp {cartSubtotal.toLocaleString('id-ID')}</span>
                  </div>
                  <div className="flex justify-between text-paw-ink-500">
                    <span>Ongkos Kirim:</span>
                    <span>Rp {deliveryFee.toLocaleString('id-ID')}</span>
                  </div>
                  <div className="flex justify-between font-extrabold text-sm text-paw-ink-900 border-t border-paw-ink-200 pt-2">
                    <span>TOTAL PEMBAYARAN:</span>
                    <span className="text-paw-pink-600 font-black text-base">
                      Rp {cartGrandTotal.toLocaleString('id-ID')}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsPaymentGatewayOpen(true)}
                  className="w-full py-3.5 px-4 rounded-2xl bg-paw-pink-500 hover:bg-paw-pink-600 text-white font-extrabold text-sm border-2 border-paw-ink-900 shadow-tactile active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center justify-center gap-2 group"
                >
                  <ShieldCheck className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <span>Pilih Pembayaran & Bayar Sekarang</span>
                </button>

                <div className="flex items-center justify-center gap-2 pt-1 text-[10px] text-paw-ink-500 font-bold">
                  <span>QRIS</span>
                  <span>•</span>
                  <span>Virtual Account</span>
                  <span>•</span>
                  <span>DANA / GoPay / ShopeePay</span>
                  <span>•</span>
                  <span>Kartu Kredit</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Payment Gateway Modal */}
      <PaymentGatewayModal
        isOpen={isPaymentGatewayOpen}
        onClose={() => setIsPaymentGatewayOpen(false)}
        amount={cartGrandTotal}
        title={`Belanja Petshop PAWPIE (${cart.length} Produk)`}
        orderCode={`ORD-${Date.now().toString().slice(-6)}`}
        customerName={customerName || 'Pelanggan Petshop PAWPIE'}
        customerPhone="0813-1021-4043"
        onSuccess={handlePaymentSuccess}
      />
    </div>
  );
};
