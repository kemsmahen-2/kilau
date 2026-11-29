import { useState } from 'react';

export default function App() {
  const [fileName, setFileName] = useState('');

  return (
    <main className="shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Kilau beranda">kilau<span>.</span></a>
        <span className="privacy">Foto tetap di perangkatmu</span>
      </header>
      <section className="hero">
        <p className="eyebrow">EDITOR FOTO • LOCAL-FIRST</p>
        <h1>Beri ruang untuk<br /><em>kreasimu bersinar.</em></h1>
        <p className="intro">Edit foto dengan alur yang sederhana. Privat sejak awal — foto diproses langsung di browser.</p>
        <label className="upload">
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(event) => setFileName(event.target.files?.[0]?.name ?? '')}
          />
          <span>＋</span> Pilih foto
        </label>
        {fileName && <p className="selected">Dipilih: {fileName}</p>}
        <p className="hint">JPG, PNG, atau WebP · Pemrosesan lokal</p>
      </section>
      <footer> KILAU · OPEN SOURCE PHOTO EDITOR </footer>
    </main>
  );
}
