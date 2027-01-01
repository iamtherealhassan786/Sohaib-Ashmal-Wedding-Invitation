import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';

export default function HeroDoors({ lang, isOpen, onOpen, onStartAudio }) {
  const [pullOffset, setPullOffset] = useState(0);
  const [seamGlow, setSeamGlow] = useState(false);
  const dragStartY = useRef(null);
  const hasOpenedRef = useRef(false);

  const isUr = lang === 'ur';
  const ui = WEDDING_DATA.ui;

  const triggerOpen = () => {
    if (isOpen || hasOpenedRef.current) return;
    hasOpenedRef.current = true;
    setPullOffset(0);
    setSeamGlow(true);
    // Start audio and open doors synchronously inside the user gesture (zero delay).
    onStartAudio?.();
    onOpen();
    setTimeout(() => {
      setSeamGlow(false);
      hasOpenedRef.current = false;
    }, 1200);
  };

  const handleScrollDown = () => {
    const next = document.querySelector('#save-the-date');
    if (next) {
      next.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
    }
  };

  const handlePointerDown = (e) => {
    if (isOpen) return;
    dragStartY.current = e.clientY;
    onStartAudio?.();
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (dragStartY.current === null || isOpen) return;
    const dy = Math.max(0, Math.min(72, e.clientY - dragStartY.current));
    setPullOffset(dy);
    if (dy >= 46) {
      dragStartY.current = null;
      triggerOpen();
    }
  };

  const handlePointerUp = () => {
    if (dragStartY.current === null) return;
    dragStartY.current = null;
    triggerOpen();
  };

  const revealItem = (delay) => ({
    initial: { opacity: 0, y: 18 },
    animate: isOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    transition: {
      duration: 0.75,
      delay: isOpen ? delay : 0,
      ease: [0.22, 1, 0.36, 1],
    },
  });

  return (
    <section className="hero-stage" id="top">
      {/* Sunlit Mughal Courtyard Backdrop */}
      <img
        src="/assets/courtyard-hero.jpg"
        alt="Sunset Mughal Courtyard"
        className={`hero-backdrop ${
          isOpen ? 'hero-backdrop--open' : 'hero-backdrop--closed'
        }`}
      />
      <div
        className={`hero-sky-veil ${isOpen ? 'hero-sky-veil--visible' : ''}`}
        aria-hidden="true"
      />

      {/* Revealed Hero Typography Centered Above & Below Chhatri */}
      <div
        className={`hero-content ${isOpen ? 'hero-content--interactive' : ''}`}
      >
        <div className="hero-top">
          <motion.p className="hero-bismillah" {...revealItem(0.62)}>
            بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
          </motion.p>

          <div className="hero-names">
            <motion.h1 className="hero-name" {...revealItem(0.8)}>
              {isUr ? WEDDING_DATA.bride.ur : WEDDING_DATA.bride.en}
            </motion.h1>
            <motion.span className="hero-amp" {...revealItem(0.95)}>
              &amp;
            </motion.span>
            <motion.h1 className="hero-name" {...revealItem(1.06)}>
              {isUr ? WEDDING_DATA.groom.ur : WEDDING_DATA.groom.en}
            </motion.h1>
          </div>

          <motion.p className="hero-invite-line" {...revealItem(1.16)}>
            {isUr ? ui.heroInviteLine.ur : ui.heroInviteLine.en}
          </motion.p>
        </div>

        <div className="hero-bottom">
          <motion.div className="hero-date-pill" {...revealItem(1.24)}>
            {isUr ? WEDDING_DATA.datesPillUr : WEDDING_DATA.datesPill}
          </motion.div>

          <motion.div className="hero-venue-group" {...revealItem(1.34)}>
            <p className="hero-held-at">
              {isUr ? ui.toBeHeldAt.ur : ui.toBeHeldAt.en}
            </p>
            <p className="hero-city">
              {isUr ? 'سرگودھا، پاکستان' : WEDDING_DATA.locationShort}
            </p>
          </motion.div>

          <motion.div className="hero-status-pill" {...revealItem(1.44)}>
            <span className="hero-status-dot" aria-hidden="true" />
            <span>{isUr ? ui.statusPill.ur : ui.statusPill.en}</span>
          </motion.div>

          <motion.button
            type="button"
            className="hero-scroll-btn"
            onClick={handleScrollDown}
            {...revealItem(1.56)}
            aria-label="Scroll down to view invitation"
          >
            <span>{isUr ? ui.scroll.ur : ui.scroll.en}</span>
            <ChevronDown size={14} className="hero-scroll-chevron" aria-hidden="true" />
          </motion.button>
        </div>
      </div>

      {/* Centered Carved Ivory Double Doors */}
      <div className="doors-layer" aria-hidden={isOpen}>
        <div className={`doors-frame ${isOpen ? 'doors-frame--open' : ''}`}>
          <div
            className={`door-seam-glow ${seamGlow ? 'door-seam-glow--on' : ''}`}
          />

          {/* Left Carved Panel */}
          <div className={`door-panel door-panel--left ${isOpen ? 'is-open' : ''}`}>
            <img
              src="/assets/door-closed.png"
              alt=""
              className="door-panel__img"
              draggable="false"
            />
          </div>

          {/* Right Carved Panel */}
          <div className={`door-panel door-panel--right ${isOpen ? 'is-open' : ''}`}>
            <img
              src="/assets/door-closed.png"
              alt=""
              className="door-panel__img"
              draggable="false"
            />
          </div>

          {/* Interactive Tassel / Knot Pull Target Aligned Directly Over Real Tassel */}
          {!isOpen && (
            <button
              type="button"
              aria-label="Pull the tassel to open the wedding invitation"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  triggerOpen();
                }
              }}
              style={{
                position: 'absolute',
                top: '44%',
                left: '50%',
                width: '180px',
                height: '39%',
                transform: `translate(-50%, ${pullOffset * 0.45}px)`,
                background:
                  pullOffset > 0
                    ? 'radial-gradient(circle, rgba(246,219,159,0.22) 0%, transparent 70%)'
                    : 'transparent',
                border: 'none',
                borderRadius: '999px',
                cursor: 'grab',
                zIndex: 8,
                touchAction: 'none',
                transition:
                  dragStartY.current === null
                    ? 'transform 0.35s cubic-bezier(0.22,1,0.36,1)'
                    : 'none',
              }}
            />
          )}

          {/* Crisp Bilingual Bottom Ivory Fade Banner Covering Baked-In Text */}
          <div
            className={`cover-banner ${isOpen ? 'cover-banner--hidden' : ''}`}
            onClick={triggerOpen}
            role="button"
            tabIndex={isOpen ? -1 : 0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                triggerOpen();
              }
            }}
            style={{
              background:
                'linear-gradient(to top, rgba(246,238,224,1) 0%, rgba(246,238,224,0.99) 62%, rgba(246,238,224,0.85) 82%, rgba(246,238,224,0) 100%)',
              paddingTop: '68px',
              paddingBottom: '26px',
            }}
          >
            <p className="cover-banner__script">
              {isUr ? ui.coverHeading.ur : ui.coverHeading.en}
            </p>
            <p className="cover-banner__hint">
              {isUr ? ui.coverHint.ur : ui.coverHint.en}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
