/**
 * Validasi Nomor Handphone Indonesia (PAWPIE Standard)
 * Aturan:
 * - Diawali '+62'
 * - Tanpa angka 0 setelah 62 (contoh: +628... BUKAN +6208...)
 * - Panjang: 10 sampai 13 digit angka Indonesia setelah kode negara (+62 dilanjutkan 9-12 digit).
 * Contoh valid: +6281310214043, +6281234567890
 */

export function isValidIndonesianPhone(phone: string): boolean {
  const clean = phone.trim();
  // Format ketat: diawali +62, diikuti angka 1-9 (tanpa 0), dan 8 sampai 11 digit angka lagi (total 9-12 digit setelah +62)
  const regex = /^\+62[1-9][0-9]{8,11}$/;
  return regex.test(clean);
}

/**
 * Otomatis memformat input nomor telepon:
 * Jika user mengetik '0813...' otomatis diubah menjadi '+62813...'
 * Jika user mengetik '628...' otomatis diubah menjadi '+628...'
 */
export function formatIndonesianPhone(input: string): string {
  let val = input.trim().replace(/[^\d+]/g, '');
  
  if (val.startsWith('0')) {
    val = '+62' + val.slice(1);
  } else if (val.startsWith('62') && !val.startsWith('+62')) {
    val = '+' + val;
  } else if (val.length > 0 && !val.startsWith('+62')) {
    if (val.startsWith('+')) {
      // keep as is if user typed +
    } else {
      val = '+62' + val;
    }
  }

  return val;
}
