import { useEffect, useMemo, useRef, useState } from 'react';

type CropRatio = 'original' | '1:1' | '4:5' | '16:9';
type EditState = {
  brightness: number;
  contrast: number;
  saturation: number;
  warmth: number;
  rotation: 0 | 90 | 180 | 270;
  crop: CropRatio;
};
const initialEdit: EditState = {
  brightness: 100,
  contrast: 100,
  saturation: 100,
  warmth: 0,
  rotation: 0,
  crop: 'original',
};

function filterFor(edit: EditState) {
  const warmth = edit.warmth >= 0
    ? `sepia(${edit.warmth * 0.45}%)`
    : `hue-rotate(${Math.abs(edit.warmth) * 0.35}deg)`;
  return `brightness(${edit.brightness}%) contrast(${edit.contrast}%) saturate(${edit.saturation}%) ${warmth}`;
}

export default function App() {
  const [imageUrl, setImageUrl] = useState('');
  const [fileName, setFileName] = useState('');
  const [imageSize, setImageSize] = useState({ width: 0, height: 0 });
  const [history, setHistory] = useState<EditState[]>([initialEdit]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [showOriginal, setShowOriginal] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const edit = history[historyIndex] ?? initialEdit;

  const filter = useMemo(() => filterFor(edit), [edit]);
  const canUndo = historyIndex > 0;
  const canRedo = historyIndex < history.length - 1;

  useEffect(() => () => {
    if (imageUrl) URL.revokeObjectURL(imageUrl);
  }, [imageUrl]);

  function applyEdit(next: Partial<EditState>) {
    const updated = { ...edit, ...next };
    setHistory((current) => [...current.slice(0, historyIndex + 1), updated]);
    setHistoryIndex((current) => current + 1);
    setShowOriginal(false);
  }

  function onChooseFile(file?: File) {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      window.alert('Pilih file gambar yang valid.');
      return;
    }
    const nextUrl = URL.createObjectURL(file);
    setImageUrl((previous) => {
      if (previous) URL.revokeObjectURL(previous);
      return nextUrl;
    });
    setFileName(file.name);
    setHistory([initialEdit]);
    setHistoryIndex(0);
    setShowOriginal(false);
  }

  function rotate(direction: 90 | -90) {
    const next = (edit.rotation + direction + 360) % 360;
    applyEdit({ rotation: next as EditState['rotation'] });
  }

  function exportImage() {
    const image = imageRef.current;
    if (!image || !image.naturalWidth || !image.naturalHeight) return;
    setIsExporting(true);
    try {
      const rotated = document.createElement('canvas');
      const swapsSides = edit.rotation === 90 || edit.rotation === 270;
      rotated.width = swapsSides ? image.naturalHeight : image.naturalWidth;
      rotated.height = swapsSides ? image.naturalWidth : image.naturalHeight;
      const context = rotated.getContext('2d');
      if (!context) throw new Error('Canvas tidak tersedia di browser ini.');

      context.translate(rotated.width / 2, rotated.height / 2);
      context.rotate((edit.rotation * Math.PI) / 180);
      context.filter = filter;
      context.drawImage(image, -image.naturalWidth / 2, -image.naturalHeight / 2);
      context.filter = 'none';

      let cropWidth = rotated.width;
      let cropHeight = rotated.height;
      if (edit.crop !== 'original') {
        const [ratioWidth, ratioHeight] = edit.crop.split(':').map(Number);
        const targetRatio = ratioWidth / ratioHeight;
        if (rotated.width / rotated.height > targetRatio) {
          cropWidth = rotated.height * targetRatio;
        } else {
          cropHeight = rotated.width / targetRatio;
        }
      }

      const output = document.createElement('canvas');
      output.width = Math.max(1, Math.round(cropWidth));
      output.height = Math.max(1, Math.round(cropHeight));
      const outputContext = output.getContext('2d');
      if (!outputContext) throw new Error('Gagal menyiapkan hasil ekspor.');
      outputContext.drawImage(
        rotated,
        (rotated.width - cropWidth) / 2,
        (rotated.height - cropHeight) / 2,
        cropWidth,
        cropHeight,
        0,
        0,
        output.width,
        output.height,
      );

      output.toBlob((blob) => {
        if (!blob) {
          window.alert('Gagal mengekspor gambar. Coba format atau browser lain.');
          setIsExporting(false);
          return;
        }
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement('a');
        anchor.href = url;
        anchor.download = `kilau-${fileName.replace(/\.[^.]+$/, '') || 'edit'}.png`;
        anchor.click();
        URL.revokeObjectURL(url);
        setIsExporting(false);
      }, 'image/png');
    } catch (error) {
      window.alert(error instanceof Error ? error.message : 'Terjadi kesalahan saat ekspor.');
      setIsExporting(false);
    }
  }

  const cropAspect = edit.crop === 'original'
    ? imageSize.width && imageSize.height ? imageSize.width / imageSize.height : 4 / 3
    : edit.crop === '1:1' ? 1 : edit.crop === '4:5' ? 4 / 5 : 16 / 9;

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Kilau beranda">kilau<span>.</span></a>
        <div className="topbar-right">
          <span className="privacy-mark"><i /> Foto tidak diunggah</span>
          <a className="github-link" href="https://github.com/kemsmahen-2/kilau" target="_blank" rel="noreferrer">Open source ↗</a>
        </div>
      </header>

      {!imageUrl ? (
        <section className="welcome">
          <div className="welcome-copy">
            <p className="eyebrow">FREE • OPEN SOURCE • PRIVATE</p>
            <h1>Make every<br /><em>moment glow.</em></h1>
            <p className="intro">Editor foto sederhana yang bekerja langsung di browser. Tidak perlu akun, tidak perlu unggah foto, dan gratis digunakan.</p>
            <button className="primary-button" onClick={() => fileInputRef.current?.click()}>＋ Pilih foto</button>
            <p className="file-hint">JPG, PNG, WebP · Foto tetap di perangkatmu</p>
          </div>
          <div className="welcome-art" aria-hidden="true">
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-sun" />
            <div className="art-caption">YOUR PHOTO.<br />YOUR STORY.</div>
          </div>
        </section>
      ) : (
        <section className="editor-layout">
          <div className="workspace">
            <div className="workspace-heading">
              <div>
                <p className="eyebrow">WORKSPACE</p>
                <h1>Edit your photo<span>.</span></h1>
                <p className="file-meta">{fileName} · {imageSize.width} × {imageSize.height}px</p>
              </div>
              <div className="history-actions">
                <button className="icon-button" onClick={() => setHistoryIndex((index) => Math.max(0, index - 1))} disabled={!canUndo} aria-label="Undo" title="Undo">↶</button>
                <button className="icon-button" onClick={() => setHistoryIndex((index) => Math.min(history.length - 1, index + 1))} disabled={!canRedo} aria-label="Redo" title="Redo">↷</button>
              </div>
            </div>
            <div className="preview-stage">
              <div className="preview-frame" style={{ aspectRatio: cropAspect }}>
                <img
                  ref={imageRef}
                  src={imageUrl}
                  alt="Preview foto yang sedang diedit"
                  onLoad={(event) => setImageSize({ width: event.currentTarget.naturalWidth, height: event.currentTarget.naturalHeight })}
                  style={{
                    filter: showOriginal ? 'none' : filter,
                    transform: `rotate(${edit.rotation}deg)`,
                  }}
                />
              </div>
              <button
                className={`compare-button ${showOriginal ? 'active' : ''}`}
                aria-pressed={showOriginal}
                onPointerDown={() => setShowOriginal(true)}
                onPointerUp={() => setShowOriginal(false)}
                onPointerLeave={() => setShowOriginal(false)}
                onBlur={() => setShowOriginal(false)}
                onKeyDown={(event) => { if (event.key === ' ' || event.key === 'Enter') setShowOriginal(true); }}
                onKeyUp={() => setShowOriginal(false)}
              >
                {showOriginal ? 'Original' : 'Tahan untuk membandingkan'}
              </button>
            </div>
            <div className="workspace-bottom">
              <button className="text-button" onClick={() => fileInputRef.current?.click()}>Ganti foto</button>
              <span className="local-note"><i /> Editing berlangsung secara lokal</span>
              <button className="primary-button export-button" onClick={exportImage} disabled={isExporting}>{isExporting ? 'Menyiapkan…' : 'Unduh foto ↓'}</button>
            </div>
          </div>

          <aside className="controls-panel">
            <div className="panel-heading">
              <div><p className="eyebrow">ADJUSTMENTS</p><h2>Penyesuaian</h2></div>
              <button className="text-button reset-button" onClick={() => applyEdit(initialEdit)}>Reset</button>
            </div>
            <div className="control-group">
              <label htmlFor="brightness">Brightness <output>{edit.brightness}%</output></label>
              <input id="brightness" type="range" min="0" max="200" value={edit.brightness} onChange={(event) => applyEdit({ brightness: Number(event.target.value) })} />
            </div>
            <div className="control-group">
              <label htmlFor="contrast">Contrast <output>{edit.contrast}%</output></label>
              <input id="contrast" type="range" min="0" max="200" value={edit.contrast} onChange={(event) => applyEdit({ contrast: Number(event.target.value) })} />
            </div>
            <div className="control-group">
              <label htmlFor="saturation">Saturation <output>{edit.saturation}%</output></label>
              <input id="saturation" type="range" min="0" max="200" value={edit.saturation} onChange={(event) => applyEdit({ saturation: Number(event.target.value) })} />
            </div>
            <div className="control-group">
              <label htmlFor="warmth">Warmth <output>{edit.warmth > 0 ? '+' : ''}{edit.warmth}</output></label>
              <input id="warmth" type="range" min="-100" max="100" value={edit.warmth} onChange={(event) => applyEdit({ warmth: Number(event.target.value) })} />
            </div>
            <div className="panel-divider" />
            <div className="tool-section">
              <p className="tool-label">ROTATE</p>
              <div className="tool-buttons">
                <button onClick={() => rotate(-90)}>↶ <span>Putar kiri</span></button>
                <button onClick={() => rotate(90)}>↷ <span>Putar kanan</span></button>
              </div>
            </div>
            <div className="tool-section">
              <p className="tool-label">CROP RATIO</p>
              <div className="ratio-buttons">
                {(['original', '1:1', '4:5', '16:9'] as CropRatio[]).map((ratio) => (
                  <button key={ratio} className={edit.crop === ratio ? 'selected' : ''} onClick={() => applyEdit({ crop: ratio })}>{ratio === 'original' ? 'Asli' : ratio}</button>
                ))}
              </div>
            </div>
            <p className="panel-footnote">Kilau memproses gambar di browser kamu. Foto tidak dikirim ke server.</p>
          </aside>
        </section>
      )}

      <input ref={fileInputRef} className="visually-hidden" type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={(event) => {
        onChooseFile(event.target.files?.[0]);
        event.currentTarget.value = '';
      }} />
      <footer className="app-footer"><span>KILAU © 2026</span><span>Gratis selamanya · MIT License</span><a href="https://github.com/kemsmahen-2/kilau" target="_blank" rel="noreferrer">Contribute on GitHub ↗</a></footer>
    </main>
  );
}
