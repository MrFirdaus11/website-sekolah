const events = [
  { tahun: '2000', title: 'Pendirian Sekolah', desc: 'SMA Nusantara Mandiri didirikan sebagai sekolah menengah atas swasta unggulan.' },
  { tahun: '2005', title: 'Akreditasi A', desc: 'Meraih akreditasi A dari Badan Akreditasi Nasional Sekolah/Madrasah.' },
  { tahun: '2010', title: 'Laboratorium Modern', desc: 'Peresmian laboratorium IPA dan komputer modern untuk menunjang pembelajaran.' },
  { tahun: '2015', title: 'Program Internasional', desc: 'Peluncuran program pertukaran pelajar dengan sekolah di Jepang dan Malaysia.' },
  { tahun: '2020', title: 'Sekolah Digital', desc: 'Transformasi digital pembelajaran dengan platform e-learning dan perpustakaan digital.' },
  { tahun: '2026', title: '25 Tahun Prestasi', desc: 'Memasuki usia 25 tahun dengan berbagai prestasi akademik dan non-akademik.' },
]

export default function Timeline({ items = events }) {
  return (
    <ol className="sejarah">
      {items.map((item) => (
        <li key={item.tahun}>
          <span className="sejarah-tahun">{item.tahun}</span>
          <h3>{item.title}</h3>
          <p>{item.desc}</p>
        </li>
      ))}
    </ol>
  )
}
