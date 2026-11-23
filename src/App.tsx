import React, { useState, useEffect, useMemo } from 'react';
import { 
  AppRole, 
  Booking, 
  Pet, 
  Product, 
  TimeSlot, 
  CartItem, 
  GroomingStatus,
  User 
} from './types';
import { 
  INITIAL_PETS, 
  GROOMING_PACKAGES, 
  INITIAL_SLOTS, 
  INITIAL_BOOKINGS, 
  INITIAL_PRODUCTS,
  DEFAULT_USERS 
} from './data/mockData';
import { 
  loadFromStorage, 
  saveToStorage, 
  STORAGE_KEYS 
} from './utils/storage';
import { Navbar } from './components/Navbar';
import { HomeHero } from './components/HomeHero';
import { BookingWizard } from './components/BookingWizard';
import { LiveTracker } from './components/LiveTracker';
import { GroomerBoard } from './components/GroomerBoard';
import { CatalogShop } from './components/CatalogShop';
import { AdminPanel } from './components/AdminPanel';
import { PetManagerModal } from './components/PetManagerModal';
import { AuthPortal } from './components/AuthPortal';
import { DosAndDontsModal } from './components/DosAndDontsModal';
import { OrderHistoryModal } from './components/OrderHistoryModal';

export const App: React.FC = () => {
  // Global Auth & RBAC States with LocalStorage Persistence
  const [currentUser, setCurrentUser] = useState<User | null>(() =>
    loadFromStorage<User | null>(STORAGE_KEYS.CURRENT_USER, DEFAULT_USERS.customer)
  );
  const [currentRole, setCurrentRole] = useState<AppRole>(() =>
    loadFromStorage<AppRole>(STORAGE_KEYS.CURRENT_ROLE, 'CUSTOMER')
  );
  const [isAuthPortalOpen, setIsAuthPortalOpen] = useState<boolean>(false);
  const [isDosAndDontsOpen, setIsDosAndDontsOpen] = useState<boolean>(false);

  // Tab & Target States
  const [activeTab, setActiveTab] = useState<string>('home');
  const [bookingTargetPetId, setBookingTargetPetId] = useState<string | undefined>(undefined);
  const [bookingTargetSlotTime, setBookingTargetSlotTime] = useState<string | undefined>(undefined);

  // Core Data Entities with LocalStorage Persistence
  const [pets, setPets] = useState<Pet[]>(() =>
    loadFromStorage<Pet[]>(STORAGE_KEYS.PETS, INITIAL_PETS)
  );
  const [packages] = useState(GROOMING_PACKAGES);
  const [slots, setSlots] = useState<TimeSlot[]>(() =>
    loadFromStorage<TimeSlot[]>(STORAGE_KEYS.SLOTS, INITIAL_SLOTS)
  );
  const [bookings, setBookings] = useState<Booking[]>(() =>
    loadFromStorage<Booking[]>(STORAGE_KEYS.BOOKINGS, INITIAL_BOOKINGS)
  );
  const [products, setProducts] = useState<Product[]>(() =>
    loadFromStorage<Product[]>(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS)
  );
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isPetModalOpen, setIsPetModalOpen] = useState<boolean>(false);
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState<boolean>(false);

  // Auto-sync states to LocalStorage
  useEffect(() => {
    saveToStorage(STORAGE_KEYS.PETS, pets);
  }, [pets]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.BOOKINGS, bookings);
  }, [bookings]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.PRODUCTS, products);
  }, [products]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.SLOTS, slots);
  }, [slots]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.CURRENT_USER, currentUser);
  }, [currentUser]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.CURRENT_ROLE, currentRole);
  }, [currentRole]);

  // Auth & Role Handlers
  const handleRoleChange = (newRole: AppRole) => {
    setCurrentRole(newRole);
    if (newRole === 'CUSTOMER') {
      setCurrentUser(DEFAULT_USERS.customer);
    } else if (newRole === 'GROOMER') {
      setCurrentUser(DEFAULT_USERS.groomer);
    } else {
      setCurrentUser(DEFAULT_USERS.admin);
    }
  };

  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    setCurrentRole(user.role);
    setIsAuthPortalOpen(false);
  };

  // Cart Handlers
  const handleAddToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        if (existing.quantity >= product.stock) return prev;
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    // Deduct inventory stock automatically upon confirmation
    cart.forEach(({ product, quantity }) => {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === product.id ? { ...p, stock: Math.max(0, p.stock - quantity) } : p
        )
      );
    });
    setCart([]);
  };

  // Booking Creation Handler
  const handleCompleteBooking = (newBooking: Booking) => {
    setBookings((prev) => [newBooking, ...prev]);

    // Update slot booked count
    setSlots((prev) =>
      prev.map((s) =>
        s.time === newBooking.timeSlot ? { ...s, booked: s.booked + 1 } : s
      )
    );
  };

  // Grooming Step Progress Simulation (for Customer Tracker & Groomer Board)
  const handleAdvanceStep = (bookingId: string) => {
    setBookings((prev) =>
      prev.map((b) => {
        if (b.id !== bookingId) return b;

        const nextSteps = [...b.steps];
        const currentActiveIndex = nextSteps.findIndex((s) => s.inProgress);

        if (currentActiveIndex !== -1) {
          nextSteps[currentActiveIndex].done = true;
          nextSteps[currentActiveIndex].inProgress = false;
          nextSteps[currentActiveIndex].timestamp = new Date().toLocaleTimeString('id-ID', {
            hour: '2-digit',
            minute: '2-digit',
          }) + ' WIB';

          if (currentActiveIndex + 1 < nextSteps.length) {
            nextSteps[currentActiveIndex + 1].inProgress = true;
          } else {
            // All steps completed!
            return {
              ...b,
              status: 'READY_FOR_PICKUP',
              steps: nextSteps,
            };
          }
        } else {
          // If none active, start first undone
          const firstUndone = nextSteps.findIndex((s) => !s.done);
          if (firstUndone !== -1) {
            nextSteps[firstUndone].inProgress = true;
            return {
              ...b,
              status: 'IN_PROGRESS',
              steps: nextSteps,
            };
          }
        }

        return { ...b, steps: nextSteps };
      })
    );
  };

  // Groomer Status Direct Update (Kanban)
  const handleUpdateStatus = (bookingId: string, newStatus: GroomingStatus) => {
    setBookings((prev) =>
      prev.map((b) => {
        if (b.id !== bookingId) return b;

        const updatedSteps = [...b.steps];
        if (newStatus === 'IN_PROGRESS') {
          updatedSteps[0].done = true;
          updatedSteps[1].inProgress = true;
        } else if (newStatus === 'READY_FOR_PICKUP') {
          updatedSteps.forEach((s) => {
            s.done = true;
            s.inProgress = false;
          });
        }

        return {
          ...b,
          status: newStatus,
          steps: updatedSteps,
        };
      })
    );
  };

  // Admin POS Payment Verification
  const handleVerifyPayment = (bookingId: string) => {
    setBookings((prev) =>
      prev.map((b) =>
        b.id === bookingId ? { ...b, paymentStatus: 'VERIFIED' } : b
      )
    );
  };

  // Customer Reschedule Booking Handler
  const handleRescheduleBooking = (bookingId: string, newDate: string, newTimeSlot: string) => {
    setBookings((prev) =>
      prev.map((b) => {
        if (b.id !== bookingId) return b;
        
        // Adjust slot availability
        const oldTime = b.timeSlot;
        if (oldTime !== newTimeSlot) {
          setSlots((prevSlots) =>
            prevSlots.map((s) => {
              if (s.time === oldTime) return { ...s, booked: Math.max(0, s.booked - 1) };
              if (s.time === newTimeSlot) return { ...s, booked: s.booked + 1 };
              return s;
            })
          );
        }

        return {
          ...b,
          date: newDate,
          timeSlot: newTimeSlot,
          rescheduledAt: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB',
        };
      })
    );
  };

  // Customer Cancel & Refund Handler
  const handleCancelAndRefund = (bookingId: string, reason: string) => {
    setBookings((prev) =>
      prev.map((b) => {
        if (b.id !== bookingId) return b;

        // Release slot quota
        setSlots((prevSlots) =>
          prevSlots.map((s) =>
            s.time === b.timeSlot ? { ...s, booked: Math.max(0, s.booked - 1) } : s
          )
        );

        return {
          ...b,
          status: 'CANCELLED',
          paymentStatus: 'REFUNDED',
          cancelledAt: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB',
          cancelReason: reason,
          refundAmount: b.packagePrice,
          refundMethod: b.paymentDetails?.methodLabel || 'QRIS / Metode Bayar Asal',
        };
      })
    );
  };

  // Admin Stock & Quota Management
  const handleUpdateProductStock = (productId: string, newStock: number) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, stock: newStock } : p))
    );
  };

  const handleUpdateSlotQuota = (slotId: string, newQuota: number) => {
    setSlots((prev) =>
      prev.map((s) => (s.id === slotId ? { ...s, quota: newQuota } : s))
    );
  };

  // Filter pets by current user (Data Isolation for Multi-User)
  const currentUserPets = useMemo(() => {
    if (!currentUser) return [];
    // Sarah & Milo default demo account sees the default pets
    if (currentUser.id === 'usr-customer') {
      return pets.filter((p) => !p.ownerId || p.ownerId === 'usr-customer');
    }
    // Any newly registered / logged-in user only sees their own pets
    return pets.filter((p) => p.ownerId === currentUser.id);
  }, [pets, currentUser]);

  // Pet Profile Management
  const handleAddPet = (newPet: Pet) => {
    const petWithOwner: Pet = {
      ...newPet,
      ownerId: newPet.ownerId || currentUser?.id || 'usr-customer',
    };
    setPets((prev) => [...prev, petWithOwner]);
  };

  const handleDeletePet = (petId: string) => {
    setPets((prev) => prev.filter((p) => p.id !== petId));
  };

  const activeBooking = bookings.find((b) => b.status === 'IN_PROGRESS' || b.status === 'QUEUE');
  const cartItemTotal = cart.reduce((sum, item) => sum + item.quantity, 0);

  // If Auth Portal is opened
  if (isAuthPortalOpen) {
    return (
      <AuthPortal
        onLoginSuccess={handleLoginSuccess}
        onExploreAsGuest={() => setIsAuthPortalOpen(false)}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-paw-cream-50 font-sans text-paw-ink-900 selection:bg-paw-pink-200">
      {/* Universal Top Nav with RBAC switch, DOs & DONTs, and User status */}
      <Navbar
        currentRole={currentRole}
        onRoleChange={handleRoleChange}
        activeTab={activeTab}
        onTabChange={(tab) => {
          if (tab === 'pets') {
            setIsPetModalOpen(true);
          } else {
            setActiveTab(tab);
          }
        }}
        cartCount={cartItemTotal}
        onOpenCart={() => setIsCartOpen(true)}
        activeBookingCount={bookings.filter((b) => b.status === 'IN_PROGRESS').length}
        currentUser={currentUser}
        onLogout={() => setIsAuthPortalOpen(true)}
        onOpenAuthPortal={() => setIsAuthPortalOpen(true)}
        onOpenDosAndDonts={() => setIsDosAndDontsOpen(true)}
        onOpenHistory={() => setIsHistoryModalOpen(true)}
      />

      {/* Main Content Area based on RBAC Role */}
      <main className="flex-1 pb-16">
        {/* CUSTOMER (PET OWNER) ROLE */}
        {currentRole === 'CUSTOMER' && (
          <>
            {activeTab === 'home' && (
              <HomeHero
                onGoToBooking={(slotTime) => {
                  if (slotTime) setBookingTargetSlotTime(slotTime);
                  setActiveTab('booking');
                }}
                onGoToShop={() => setActiveTab('shop')}
                onGoToTracker={() => setActiveTab('tracker')}
                onOpenDosAndDonts={() => setIsDosAndDontsOpen(true)}
                activeBooking={activeBooking}
                slots={slots}
              />
            )}

            {activeTab === 'booking' && (
              <BookingWizard
                pets={currentUserPets}
                packages={packages}
                slots={slots}
                onCompleteBooking={handleCompleteBooking}
                onOpenAddPet={() => setIsPetModalOpen(true)}
                onViewTracker={() => setActiveTab('tracker')}
                initialPetId={bookingTargetPetId}
                initialSlotTime={bookingTargetSlotTime}
                customerId={currentUser?.id}
                customerName={currentUser?.name}
                customerPhone={currentUser?.phone}
              />
            )}

            {activeTab === 'tracker' && (
              <LiveTracker
                bookings={bookings}
                slots={slots}
                onAdvanceStep={handleAdvanceStep}
                onGoToBooking={() => setActiveTab('booking')}
                onSwitchToGroomer={() => handleRoleChange('GROOMER')}
                onRescheduleBooking={handleRescheduleBooking}
                onCancelAndRefund={handleCancelAndRefund}
                currentUserId={currentUser?.id}
                onOpenHistory={() => setIsHistoryModalOpen(true)}
              />
            )}

            {activeTab === 'shop' && (
              <CatalogShop
                products={products}
                cart={cart}
                onAddToCart={handleAddToCart}
                onUpdateCartQuantity={handleUpdateCartQuantity}
                onRemoveFromCart={handleRemoveFromCart}
                onClearCart={handleClearCart}
                isCartOpen={isCartOpen}
                onCloseCart={() => setIsCartOpen(false)}
              />
            )}
          </>
        )}

        {/* GROOMER ROLE (DAILY KANBAN BOARD) */}
        {currentRole === 'GROOMER' && (
          <GroomerBoard
            bookings={bookings}
            onUpdateStatus={handleUpdateStatus}
            onAdvanceStep={handleAdvanceStep}
          />
        )}

        {/* ADMIN & KASIR ROLE */}
        {currentRole === 'ADMIN' && (
          <AdminPanel
            bookings={bookings}
            products={products}
            slots={slots}
            onVerifyPayment={handleVerifyPayment}
            onUpdateProductStock={handleUpdateProductStock}
            onUpdateSlotQuota={handleUpdateSlotQuota}
            onAddNewProduct={(p) => setProducts((prev) => [p, ...prev])}
          />
        )}
      </main>

      {/* Pet Manager Modal */}
      <PetManagerModal
        pets={currentUserPets}
        isOpen={isPetModalOpen}
        onClose={() => setIsPetModalOpen(false)}
        onAddPet={handleAddPet}
        onDeletePet={handleDeletePet}
        currentUserId={currentUser?.id}
        ownerName={currentUser?.name}
        onSelectPetForBooking={(petId) => {
          setBookingTargetPetId(petId);
          setIsPetModalOpen(false);
          setActiveTab('booking');
        }}
      />

      {/* Order & Refund History Modal */}
      <OrderHistoryModal
        isOpen={isHistoryModalOpen}
        onClose={() => setIsHistoryModalOpen(false)}
        bookings={bookings}
        currentUser={currentUser}
        onGoToBooking={() => {
          setIsHistoryModalOpen(false);
          setActiveTab('booking');
        }}
        onViewTracker={() => {
          setIsHistoryModalOpen(false);
          setActiveTab('tracker');
        }}
      />

      {/* DOs & DONTs Pet Care Guidelines Modal */}
      <DosAndDontsModal
        isOpen={isDosAndDontsOpen}
        onClose={() => setIsDosAndDontsOpen(false)}
        currentRole={currentRole}
        onGoToBooking={() => {
          setIsDosAndDontsOpen(false);
          setActiveTab('booking');
        }}
        onOpenPetManager={() => {
          setIsDosAndDontsOpen(false);
          setIsPetModalOpen(true);
        }}
      />

      {/* Global E-Catalog Cart Slide-over */}
      {currentRole === 'CUSTOMER' && activeTab !== 'shop' && isCartOpen && (
        <CatalogShop
          products={products}
          cart={cart}
          onAddToCart={handleAddToCart}
          onUpdateCartQuantity={handleUpdateCartQuantity}
          onRemoveFromCart={handleRemoveFromCart}
          onClearCart={handleClearCart}
          isCartOpen={isCartOpen}
          onCloseCart={() => setIsCartOpen(false)}
        />
      )}

      {/* Footer - Strawberry Milk Pink Susu Theme */}
      <footer className="border-t-2 border-paw-ink-900 bg-paw-pink-100 py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <img 
              src="/images/pawpie-logo.png" 
              alt="PAWPIE" 
              className="w-10 h-10 object-contain drop-shadow-[2px_2px_0px_#1E1B22]" 
            />
            <div className="text-left">
              <span className="font-extrabold text-lg tracking-tight text-paw-ink-900 block leading-tight">
                PAW<span className="text-paw-pink-500">PIE</span>
              </span>
              <span className="text-[11px] text-paw-ink-600 font-medium block">
                Petshop & Grooming Spa Berbasis Web
              </span>
            </div>
          </div>

          <p className="text-xs text-paw-ink-600 font-medium">
            Dibuat dengan cinta untuk para anabul kesayangan & pemiliknya 🐾 © 2026 PAWPIE.
          </p>
        </div>
      </footer>
    </div>
  );
};
