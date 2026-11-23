import React, { useState } from 'react';
import { Pet, PetSpecies } from '../types';
import { Heart, Plus, Trash2, AlertCircle, Sparkles, Scale, Info } from 'lucide-react';
import { handleImageError } from '../utils/imageFallback';

interface PetManagerModalProps {
  pets: Pet[];
  isOpen: boolean;
  onClose: () => void;
  onAddPet: (pet: Pet) => void;
  onDeletePet: (petId: string) => void;
  onSelectPetForBooking?: (petId: string) => void;
  currentUserId?: string;
  ownerName?: string;
}

export const PetManagerModal: React.FC<PetManagerModalProps> = ({
  pets,
  isOpen,
  onClose,
  onAddPet,
  onDeletePet,
  onSelectPetForBooking,
  currentUserId,
  ownerName,
}) => {
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [name, setName] = useState('');
  const [species, setSpecies] = useState<PetSpecies>('cat');
  const [breed, setBreed] = useState('');
  const [age, setAge] = useState('');
  const [weightKg, setWeightKg] = useState<number>(3.5);
  const [temperament, setTemperament] = useState<'Sangat Ramah' | 'Pemalu / Takut' | 'Sensitif / Agresif' | 'Enerjik'>('Sangat Ramah');
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const defaultAvatars: Record<string, string> = {
      cat: '/images/pets/default-cat.jpg',
      Cat: '/images/pets/default-cat.jpg',
      dog: '/images/pets/default-dog.jpg',
      Dog: '/images/pets/default-dog.jpg',
      rabbit: '/images/pets/default-rabbit.jpg',
      Rabbit: '/images/pets/default-rabbit.jpg',
      monkey: '/images/pets/momo.jpg',
      Monkey: '/images/pets/momo.jpg',
    };

    const newPet: Pet = {
      id: `pet-${Date.now()}`,
      ownerId: currentUserId || 'usr-customer',
      name,
      species,
      breed: breed || (species.toLowerCase() === 'cat' ? 'Domestik' : species.toLowerCase() === 'dog' ? 'Campuran' : species.toLowerCase() === 'monkey' ? 'Pantai' : 'Lop'),
      age: age || '1 tahun',
      weightKg: Number(weightKg) || 3.0,
      temperament,
      notes,
      avatarUrl: defaultAvatars[species] || '/images/pets/default-cat.jpg',
    };

    onAddPet(newPet);
    setIsAddingNew(false);
    setName('');
    setBreed('');
    setAge('');
    setNotes('');
  };

  return (
    <div 
      data-requirement="F-02 NF-05"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto animate-fade-in"
    >
      <div className="bg-white border-2 border-paw-ink-900 rounded-blob max-w-2xl w-full p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between pb-4 border-b-2 border-paw-ink-100 mb-6">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-paw-pink-100 border-2 border-paw-ink-900 flex items-center justify-center text-xl">
              🐾
            </div>
            <div>
              <h3 className="font-extrabold text-xl text-paw-ink-900">
                Data Anabul Saya
              </h3>
              <p className="text-xs text-paw-ink-500">
                Kelola profil hewan, riwayat alergi & catatan karakter untuk groomer.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full border-2 border-paw-ink-900 bg-white font-bold flex items-center justify-center hover:bg-paw-pink-200 text-xs"
          >
            ✕
          </button>
        </div>

        {/* List of registered pets */}
        {!isAddingNew ? (
          <div>
            <div className="flex justify-between items-center mb-4">
              <div>
                <span className="text-xs font-bold text-paw-ink-700">
                  Anabul Terdaftar ({pets.length})
                </span>
                {ownerName && (
                  <span className="text-[11px] text-paw-ink-500 ml-2">
                    Pemilik: <span className="font-semibold text-paw-pink-600">{ownerName}</span>
                  </span>
                )}
              </div>
              <button
                onClick={() => setIsAddingNew(true)}
                className="px-3.5 py-1.5 rounded-xl bg-paw-pink-500 text-white font-extrabold text-xs border border-paw-ink-900 shadow-tactile-sm hover:bg-paw-pink-600 transition-all flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" />
                Tambah Anabul Baru
              </button>
            </div>

            {pets.length === 0 ? (
              <div className="text-center py-10 px-4 bg-paw-pink-50/50 rounded-2xl border-2 border-dashed border-paw-pink-200">
                <div className="w-14 h-14 rounded-2xl bg-paw-pink-100 border-2 border-paw-ink-900 flex items-center justify-center text-2xl mx-auto mb-3 shadow-tactile-sm">
                  🐾
                </div>
                <h4 className="font-black text-base text-paw-ink-900 mb-1">
                  Belum Ada Anabul Terdaftar
                </h4>
                <p className="text-xs text-paw-ink-600 max-w-sm mx-auto mb-4">
                  Akun ini belum memiliki profil anabul. Daftarkan anabul kesayanganmu sekarang untuk bisa memesan spa dan melihat riwayat kesehatannya!
                </p>
                <button
                  type="button"
                  onClick={() => setIsAddingNew(true)}
                  className="px-4 py-2 rounded-xl bg-paw-pink-500 text-white font-extrabold text-xs border-2 border-paw-ink-900 shadow-tactile hover:bg-paw-pink-600 transition-all inline-flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  Daftarkan Anabul Pertamamu Sekarang
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {pets.map((pet) => (
                  <div
                    key={pet.id}
                    className="p-4 rounded-2xl border-2 border-paw-ink-900 bg-paw-cream-50 relative group flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <img
                          src={pet.avatarUrl}
                          alt={pet.name}
                          onError={handleImageError}
                          className="w-14 h-14 rounded-2xl object-cover border-2 border-paw-ink-900 shrink-0"
                        />
                        <div>
                          <h4 className="font-extrabold text-base text-paw-ink-900">{pet.name}</h4>
                          <p className="text-xs text-paw-ink-500 capitalize">
                            {pet.species?.toLowerCase() === 'cat' ? '🐱 Kucing' : pet.species?.toLowerCase() === 'dog' ? '🐶 Anjing' : pet.species?.toLowerCase() === 'monkey' ? '🐵 Monyet' : pet.species?.toLowerCase() === 'rabbit' ? '🐰 Kelinci' : `🐾 ${pet.species}`} • {pet.breed}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-1 text-xs bg-white p-2.5 rounded-xl border border-paw-ink-100 mb-3">
                        <div className="flex justify-between text-paw-ink-700">
                          <span>Bobot:</span>
                          <span className="font-bold">{pet.weightKg} kg</span>
                        </div>
                        <div className="flex justify-between text-paw-ink-700">
                          <span>Temperamen:</span>
                          <span className="font-bold text-paw-pink-600">{pet.temperament}</span>
                        </div>
                        {pet.notes && (
                          <div className="text-[11px] text-amber-900 bg-amber-50 p-1.5 rounded border border-amber-200 mt-1">
                            ⚠️ {pet.notes}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-paw-ink-100 pt-2">
                      {onSelectPetForBooking && (
                        <button
                          onClick={() => {
                            onSelectPetForBooking(pet.id);
                            onClose();
                          }}
                          className="text-xs font-bold text-paw-pink-600 hover:underline"
                        >
                          Pilih untuk Booking →
                        </button>
                      )}
                      {pets.length > 0 && (
                        <button
                          onClick={() => onDeletePet(pet.id)}
                          className="text-xs text-red-500 hover:text-red-700 p-1 ml-auto"
                          title="Hapus Anabul"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          /* Form Tambah Baru */
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-paw-ink-700 mb-1">
                  Nama Anabul:
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Milo, Luna, Kuki..."
                  className="w-full px-3.5 py-2 rounded-xl border-2 border-paw-ink-200 focus:border-paw-ink-900 text-xs font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-paw-ink-700 mb-1">
                  Jenis Hewan:
                </label>
                <select
                  value={species}
                  onChange={(e) => setSpecies(e.target.value as PetSpecies)}
                  className="w-full px-3.5 py-2 rounded-xl border-2 border-paw-ink-200 focus:border-paw-ink-900 text-xs font-semibold bg-white"
                >
                  <option value="Cat">🐱 Kucing</option>
                  <option value="Dog">🐶 Anjing</option>
                  <option value="Monkey">🐵 Monyet / Primata</option>
                  <option value="Rabbit">🐰 Kelinci</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-paw-ink-700 mb-1">
                  Ras Hewan:
                </label>
                <input
                  type="text"
                  value={breed}
                  onChange={(e) => setBreed(e.target.value)}
                  placeholder="Contoh: Ragdoll, Pomeranian, Mini Rex..."
                  className="w-full px-3.5 py-2 rounded-xl border-2 border-paw-ink-200 focus:border-paw-ink-900 text-xs font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-paw-ink-700 mb-1">
                  Berat Badan (Kg):
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={weightKg}
                  onChange={(e) => setWeightKg(parseFloat(e.target.value))}
                  className="w-full px-3.5 py-2 rounded-xl border-2 border-paw-ink-200 focus:border-paw-ink-900 text-xs font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-paw-ink-700 mb-1">
                  Karakter / Temperamen:
                </label>
                <select
                  value={temperament}
                  onChange={(e) => setTemperament(e.target.value as any)}
                  className="w-full px-3.5 py-2 rounded-xl border-2 border-paw-ink-200 focus:border-paw-ink-900 text-xs font-semibold bg-white"
                >
                  <option value="Sangat Ramah">🥰 Sangat Ramah & Manja</option>
                  <option value="Pemalu / Takut">🥺 Pemalu / Takut Suara Keras</option>
                  <option value="Sensitif / Agresif">⚠️ Sensitif / Galak saat dipotong kuku</option>
                  <option value="Enerjik">⚡ Super Aktif & Lincah</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-paw-ink-700 mb-1">
                  Perkiraan Umur:
                </label>
                <input
                  type="text"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="Contoh: 8 bulan / 2 tahun"
                  className="w-full px-3.5 py-2 rounded-xl border-2 border-paw-ink-200 focus:border-paw-ink-900 text-xs font-semibold"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-paw-ink-700 mb-1">
                Catatan Khusus Groomer / Alergi:
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Misal: Alergi shampo wangi mawar, tidak suka blower kencang, punya bekas jahitan..."
                className="w-full px-3.5 py-2 rounded-xl border-2 border-paw-ink-200 focus:border-paw-ink-900 text-xs"
                rows={2}
              />
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="submit"
                className="flex-1 py-2.5 rounded-xl bg-paw-pink-500 text-white font-extrabold text-xs border-2 border-paw-ink-900 shadow-tactile hover:bg-paw-pink-600 transition-all"
              >
                Simpan Profil Anabul ✨
              </button>
              <button
                type="button"
                onClick={() => setIsAddingNew(false)}
                className="px-4 py-2.5 rounded-xl bg-paw-cream-100 text-paw-ink-900 font-bold text-xs border border-paw-ink-900"
              >
                Batal
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
