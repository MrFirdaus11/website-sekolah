// Satu hari di sekolah. Jam yang dipilih mengatur gambar gedung, langit, dan warna seluruh website.
export const JADWAL = [
  { id: 'upacara', jam: '07.00', nama: 'Upacara', cerita: 'Upacara bendera di halaman', mulai: 5, warna: [0.933, 0.918, 0.961] },
  { id: 'robotik', jam: '09.30', nama: 'Robotik', cerita: 'Praktik robotik bersama guru', mulai: 9, warna: [0.875, 0.945, 0.969] },
  { id: 'istirahat', jam: '12.00', nama: 'Istirahat', cerita: 'Jajan dan mengobrol di kantin halaman', mulai: 11, warna: [0.827, 0.925, 0.973] },
  { id: 'basket', jam: '15.30', nama: 'Basket', cerita: 'Latihan tim basket sepulang sekolah', mulai: 14, warna: [0.992, 0.902, 0.769] },
  { id: 'pentas', jam: '19.30', nama: 'Pentas', cerita: 'Pentas seni tahunan di panggung halaman', mulai: 18, warna: [0.047, 0.09, 0.212] },
]

export const MALAM = 'pentas'

export function jamSekarang(date = new Date()) {
  const h = date.getHours()
  if (h < 5) return MALAM
  return [...JADWAL].reverse().find((j) => h >= j.mulai).id
}

// Ditaruh di <head> supaya warna sudah benar sebelum halaman tampil.
export const SKRIP_AWAL = `(function(){try{
var t=localStorage.getItem('theme'),h=new Date().getHours();
var j=h<5||h>=18?'pentas':h>=14?'basket':h>=11?'istirahat':h>=9?'robotik':'upacara';
if(t==='dark')j='pentas';else if(t==='light'&&j==='pentas')j='robotik';
var e=document.documentElement;e.dataset.jam=j;e.classList.toggle('dark',j==='pentas');
}catch(e){document.documentElement.dataset.jam='robotik'}})()`
