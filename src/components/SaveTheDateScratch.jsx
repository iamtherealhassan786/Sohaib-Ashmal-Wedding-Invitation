import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { WEDDING_DATA } from '../data/weddingData';
import { downloadIcsEvent } from '../utils/calendar';

export default function SaveTheDateScratch({ lang, onBurst }) {
  const canvasRef = useRef(null);
  const drawingRef = useRef(false);
  const activePointerIdRef = useRef(null);
  const moveCountRef = useRef(0);
  const lastPtRef = useRef(null);
  const [revealed, setRevealed] = useState(false);

  const isUr = lang === 'ur';
  const ui = WEDDING_DATA.ui;

  useEffect(() => {
    if (revealed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const w = 280;
    const h = 356;
    canvas.width = w;
    canvas.height = h;

    // Reset composite mode before repainting foil
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, w, h);

    // Diagonal metallic gold foil gradient matching sampled video hexes
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#c6994d');
    grad.addColorStop(0.28, '#e3c78a');
    grad.addColorStop(0.54, '#c4974b');
    grad.addColorStop(0.78, '#e6cb90');
    grad.addColorStop(1, '#bd9043');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle soft metallic diagonal sheen
    const sheen = ctx.createLinearGradient(0, h * 0.15, w, h * 0.85);
    sheen.addColorStop(0, 'rgba(255,248,224,0)');
    sheen.addColorStop(0.42, 'rgba(255,248,224,0.22)');
    sheen.addColorStop(0.55, 'rgba(255,248,224,0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, w, h);

    // Fine authentic brushed gold foil grain speckles
    for (let i = 0; i < 650; i++) {
      const gx = Math.random() * w;
      const gy = Math.random() * h;
      const r = Math.random() * 1.15;
      ctx.fillStyle =
        Math.random() > 0.5
          ? 'rgba(122, 86, 30, 0.2)'
          : 'rgba(255, 248, 224, 0.34)';
      ctx.beginPath();
      ctx.arc(gx, gy, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Thin inner rectangular box holding "SCRATCH ME"
    ctx.strokeStyle = 'rgba(92, 60, 32, 0.42)';
    ctx.lineWidth = 1;
    ctx.strokeRect(32, 162, w - 64, 66);

    ctx.fillStyle = '#5c4123';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    if (isUr) {
      ctx.font = '500 18px "Noto Nastaliq Urdu", serif';
      ctx.fillText(ui.scratchMe.ur, w / 2, 194);
    } else {
      ctx.font = '500 13px "Jost", sans-serif';
      ctx.letterSpacing = '3px';
      ctx.fillText(ui.scratchMe.en, w / 2, 196);
    }
  }, [isUr, revealed, ui.scratchMe.en, ui.scratchMe.ur]);

  const unlockPageScroll = () => {
    document.body.classList.remove('locked');
    document.documentElement.style.overflowY = 'auto';
    document.body.style.overflowY = 'auto';
    document.documentElement.style.touchAction = 'auto';
    document.body.style.touchAction = 'auto';
  };

  const releaseActivePointer = () => {
    const canvas = canvasRef.current;
    if (canvas && activePointerIdRef.current !== null) {
      try {
        if (canvas.hasPointerCapture?.(activePointerIdRef.current)) {
          canvas.releasePointerCapture(activePointerIdRef.current);
        }
      } catch {
        // ignore if pointer capture already released
      }
    }
    activePointerIdRef.current = null;
    drawingRef.current = false;
    lastPtRef.current = null;
    moveCountRef.current = 0;
  };

  const revealDate = () => {
    releaseActivePointer();
    unlockPageScroll();
    setRevealed(true);
    const canvas = canvasRef.current;
    if (canvas) {
      const rect = canvas.getBoundingClientRect();
      onBurst?.({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
        count: 38,
      });
    }
  };

  const checkProgress = () => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const { width, height } = canvas;
    const data = ctx.getImageData(0, 0, width, height).data;
    let cleared = 0;
    let total = 0;
    for (let y = 30; y < height - 10; y += 6) {
      for (let x = 16; x < width - 16; x += 6) {
        total++;
        const alpha = data[(y * width + x) * 4 + 3];
        if (alpha < 128) cleared++;
      }
    }
    if (total > 0 && cleared / total >= 0.42) {
      revealDate();
    }
  };

  const getLocalCoords = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const scratchAt = (x, y) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 52;

    if (lastPtRef.current) {
      ctx.beginPath();
      ctx.moveTo(lastPtRef.current.x, lastPtRef.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(x, y, 26, 0, Math.PI * 2);
      ctx.fill();
    }
    lastPtRef.current = { x, y };
  };

  const handlePointerDown = (e) => {
    if (revealed) return;
    drawingRef.current = true;
    activePointerIdRef.current = e.pointerId;
    moveCountRef.current = 0;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    const pt = getLocalCoords(e);
    lastPtRef.current = null;
    scratchAt(pt.x, pt.y);
  };

  const handlePointerMove = (e) => {
    if (!drawingRef.current || revealed) return;
    const pt = getLocalCoords(e);
    scratchAt(pt.x, pt.y);
    moveCountRef.current += 1;
    if (moveCountRef.current % 8 === 0) {
      checkProgress();
    }
  };

  const handlePointerUp = () => {
    if (!drawingRef.current) return;
    releaseActivePointer();
    checkProgress();
  };

  const handleSaveDate = () => {
    const barat = WEDDING_DATA.events[1];
    downloadIcsEvent({
      title: `${WEDDING_DATA.bride.en} & ${WEDDING_DATA.groom.en} — Barat`,
      description: `Wedding celebrations of ${WEDDING_DATA.bride.en} (Daughter of ${WEDDING_DATA.bride.parentEn}) and ${WEDDING_DATA.groom.en} (Son of ${WEDDING_DATA.groom.parentEn}).`,
      location: barat.venueEn,
      startIso: barat.startIso,
      endIso: barat.endIso,
      filename: 'ashmal-sohaib-barat.ics',
    });
  };

  return (
    <section className="section section--ivory-glow" id="save-the-date">
      {/* Shared SVG Clip Path for Authentic Pointed Mughal Ogee Arch */}
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <defs>
          <clipPath id="mughal-arch-clip" clipPathUnits="objectBoundingBox">
            <path d="M 0.5 0 C 0.56 0.1 0.84 0.21 0.995 0.42 L 0.995 1 L 0.005 1 L 0.005 0.42 C 0.16 0.21 0.44 0.1 0.5 0 Z" />
          </clipPath>
        </defs>
      </svg>

      <div className="section__inner">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow">
            {isUr ? ui.saveDateEyebrow.ur : ui.saveDateEyebrow.en}
          </p>
          <h2 className="section-heading">
            {isUr ? ui.saveDateTitle.ur : ui.saveDateTitle.en}
          </h2>
        </motion.div>

        <motion.div
          className="scratch-wrap"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={`arch-card ${revealed ? 'arch-card--revealed' : ''}`}>
            <div className="arch-clip">
              {/* Revealed Date Underneath Gold Foil */}
              <div className="arch-reveal-bg">
                <p className="arch-reveal__range">
                  {isUr ? WEDDING_DATA.dateRangeUr : WEDDING_DATA.dateRangeEn}
                </p>
                <p className="arch-reveal__nums">{WEDDING_DATA.dateNumbers}</p>
                <p className="arch-reveal__month">
                  {isUr ? WEDDING_DATA.monthYearUr : WEDDING_DATA.monthYearEn}
                </p>
                <p className="arch-reveal__events">
                  {isUr
                    ? WEDDING_DATA.eventsSummaryUr
                    : WEDDING_DATA.eventsSummaryEn}
                </p>
              </div>

              {/* Scratchable Gold Foil Canvas */}
              <canvas
                ref={canvasRef}
                className={`scratch-canvas ${
                  revealed ? 'scratch-canvas--done' : ''
                }`}
                style={{
                  touchAction: revealed ? 'auto' : 'none',
                  pointerEvents: revealed ? 'none' : 'auto',
                }}
                onPointerDown={revealed ? undefined : handlePointerDown}
                onPointerMove={revealed ? undefined : handlePointerMove}
                onPointerUp={revealed ? undefined : handlePointerUp}
                onPointerCancel={revealed ? undefined : handlePointerUp}
                aria-hidden={revealed}
                aria-label="Scratch the golden arch to reveal the wedding date"
              />
            </div>
          </div>

          <p className="scratch-caption">
            {!revealed
              ? isUr
                ? ui.scratchHint.ur
                : ui.scratchHint.en
              : ''}
          </p>

          <button type="button" className="btn-maroon" onClick={handleSaveDate}>
            {isUr ? ui.saveDateBtn.ur : ui.saveDateBtn.en}
          </button>
        </motion.div>
      </div>
    </section>
  );
}
