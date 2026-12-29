const JALUR = {
  cari: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM20 20l-4-4',
  bulan: 'M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z',
  matahari: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4',
  menu: 'M4 7h16M4 12h16M4 17h16',
  tutup: 'M6 6l12 12M18 6 6 18',
  bawah: 'M6 9.5l6 6 6-6',
  atas: 'M6 14.5l6-6 6 6',
  kiri: 'M14.5 6l-6 6 6 6',
  kanan: 'M9.5 6l6 6-6 6',
  panah: 'M4.5 12h15M13 5.5l6.5 6.5-6.5 6.5',
  telepon: 'M6.5 3.5h3l1.6 4.2-2 1.5a12 12 0 0 0 5.7 5.7l1.5-2 4.2 1.6v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2Z',
  surat: 'M3.5 6.5h17v11h-17ZM3.5 7l8.5 6.5L20.5 7',
  peta: 'M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21ZM12 7a2.6 2.6 0 1 0 0 5.2A2.6 2.6 0 0 0 12 7Z',
  obrolan: 'M4 19.5l1.3-3.7A8 8 0 1 1 8.4 18.7L4 19.5Z',
  jam: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17ZM12 7.5V12l3 2',
  centang: 'M5 12.5l4.7 4.7L19 7.5',
  unggah: 'M12 16V5M7 9.5 12 4.5l5 5M5 19.5h14',
  unduh: 'M12 4.5v11M7 11l5 5 5-5M5 19.5h14',
  berkas: 'M6 3.5h8l4 4v13H6ZM14 3.5v4h4',
  putar: 'M8 5.5v13l11-6.5Z',
  bagikan: 'M8.5 13.5l7 4M15.5 6.5l-7 4M6.5 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM17.5 3a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM17.5 16a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z',
  cetak: 'M7 8V4h10v4M7 17H4.5V8.5h15V17H17M7 14h10v6H7Z',
  info: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17ZM12 11v5M12 7.8v.2',
}

export default function Ikon({ nama, ukuran = 20, tebal = 2, className }) {
  return (
    <svg
      width={ukuran}
      height={ukuran}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={tebal}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d={JALUR[nama]} />
    </svg>
  )
}
