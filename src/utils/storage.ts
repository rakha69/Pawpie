/**
 * PAWPIE LocalStorage Utility
 * Menyimpan dan memulihkan state aplikasi (Pets, Bookings, Products, Slots, Auth)
 * secara aman di browser tanpa backend tambahan.
 */

export const STORAGE_KEYS = {
  PETS: 'pawpie_pets_v1',
  BOOKINGS: 'pawpie_bookings_v1',
  PRODUCTS: 'pawpie_products_v1',
  SLOTS: 'pawpie_slots_v1',
  CURRENT_USER: 'pawpie_user_v1',
  CURRENT_ROLE: 'pawpie_role_v1',
} as const;

export function loadFromStorage<T>(key: string, defaultValue: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return defaultValue;
    return JSON.parse(raw) as T;
  } catch (error) {
    console.warn(`[PAWPIE Storage] Gagal memuat key "${key}":`, error);
    return defaultValue;
  }
}

export function saveToStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn(`[PAWPIE Storage] Gagal menyimpan key "${key}":`, error);
  }
}

export function clearAllPawpieStorage(): void {
  try {
    Object.values(STORAGE_KEYS).forEach((key) => {
      localStorage.removeItem(key);
    });
    console.info('[PAWPIE Storage] Seluruh cache local storage berhasil di-reset.');
  } catch (error) {
    console.warn('[PAWPIE Storage] Gagal menghapus storage:', error);
  }
}
