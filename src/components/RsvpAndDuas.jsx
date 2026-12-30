import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { WEDDING_DATA } from '../data/weddingData';
import { openWhatsApp } from '../utils/calendar';

const LOVE_STORAGE_KEY = 'sohaib_ashmal_love_count_v1';

export default function RsvpAndDuas({ lang, onBurst }) {
  const [guestCount, setGuestCount] = useState(1);
  const [duaText, setDuaText] = useState('');
  const [loveCount, setLoveCount] = useState(0);

  const isUr = lang === 'ur';
  const ui = WEDDING_DATA.ui;

  useEffect(() => {
    try {
      const saved = parseInt(localStorage.getItem(LOVE_STORAGE_KEY) || '0', 10);
      if (!Number.isNaN(saved) && saved >= 0) setLoveCount(saved);
    } catch {
      // ignore storage access issues
    }
  }, []);

  const handleRsvp = () => {
    const msg = isUr
      ? `السلام علیکم! ہم ${WEDDING_DATA.groom.ur} اور ${WEDDING_DATA.bride.ur} کی شادی کی تقریبات (مہندی 14 جنوری، بارات 15 جنوری، ولیمہ 16 جنوری 2027) میں شرکت کی تصدیق کرتے ہیں۔ مہمانوں کی تعداد: ${guestCount}۔`
      : `Assalamualaikum! We would love to confirm our attendance for the wedding celebrations of ${WEDDING_DATA.groom.en} & ${WEDDING_DATA.bride.en} (Mehndi 14 Jan · Barat 15 Jan · Walima 16 Jan 2027). Guests: ${guestCount}.`;
    openWhatsApp(WEDDING_DATA.whatsappNumber, msg);
  };

  const handleSendLove = (e) => {
    const next = loveCount + 1;
    setLoveCount(next);
    try {
      localStorage.setItem(LOVE_STORAGE_KEY, String(next));
    } catch {
      // ignore storage access issues
    }
    const rect = e.currentTarget.getBoundingClientRect();
    onBurst?.({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
      count: 18,
      colors: ['#e07a7a', '#d85f70', '#f6db9f', '#efc0b0'],
    });
  };

  const handleSendDua = () => {
    const body =
      duaText.trim() ||
      (isUr ? WEDDING_DATA.duaChips[0].ur : WEDDING_DATA.duaChips[0].en);
    const msg = isUr
      ? `السلام علیکم! ${WEDDING_DATA.groom.ur} اور ${WEDDING_DATA.bride.ur} کے لیے دعائیں: ${body}`
      : `Assalamualaikum! Family & Friends (guest) here. Warm duas for ${WEDDING_DATA.groom.en} & ${WEDDING_DATA.bride.en}: ${body}`;
    openWhatsApp(WEDDING_DATA.whatsappNumber, msg);
  };

  return (
    <>
      {/* Kindly Reply Burgundy Band */}
      <section className="rsvp-band" id="rsvp">
        <motion.div
          className="section__inner"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.72 }}
        >
          <p className="eyebrow">
            {isUr ? ui.rsvpEyebrow.ur : ui.rsvpEyebrow.en}
          </p>
          <h2 className="section-heading">
            {isUr ? ui.rsvpTitle.ur : ui.rsvpTitle.en}
          </h2>
          <p className="rsvp-subtitle">
            {isUr ? ui.rsvpSubtitle.ur : ui.rsvpSubtitle.en}
          </p>

          <p className="rsvp-question">
            {isUr ? ui.rsvpQuestion.ur : ui.rsvpQuestion.en}
          </p>

          <div className="stepper">
            <button
              type="button"
              className="stepper__btn"
              onClick={() => setGuestCount((c) => Math.max(1, c - 1))}
              disabled={guestCount <= 1}
              aria-label="Decrease guest count"
            >
              −
            </button>
            <span className="stepper__count" aria-live="polite">
              {guestCount}
            </span>
            <button
              type="button"
              className="stepper__btn"
              onClick={() => setGuestCount((c) => Math.min(20, c + 1))}
              disabled={guestCount >= 20}
              aria-label="Increase guest count"
            >
              +
            </button>
            <span className="stepper__label">
              {isUr ? ui.guestsLabel.ur : ui.guestsLabel.en}
            </span>
          </div>

          <div>
            <button type="button" className="btn-gold" onClick={handleRsvp}>
              {isUr ? ui.rsvpBtn.ur : ui.rsvpBtn.en}
            </button>
          </div>

          <p className="rsvp-footnote">
            {isUr ? ui.rsvpNotePrefix.ur : ui.rsvpNotePrefix.en}
            {isUr ? WEDDING_DATA.rsvpDeadlineUr : WEDDING_DATA.rsvpDeadlineEn}
          </p>
        </motion.div>
      </section>

      {/* Send Your Duas Section */}
      <section className="section section--ivory" id="duas">
        <div className="section__inner">
          <motion.div
            className="dua-card"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.72 }}
          >
            <p className="eyebrow">
              {isUr ? ui.duaEyebrow.ur : ui.duaEyebrow.en}
            </p>
            <h2 className="section-heading">
              {isUr ? ui.duaTitle.ur : ui.duaTitle.en}
            </h2>

            <div className="dua-chips">
              {WEDDING_DATA.duaChips.map((chip) => {
                const label = isUr ? chip.ur : chip.en;
                const active = duaText === label;
                return (
                  <button
                    key={chip.en}
                    type="button"
                    className={`dua-chip ${active ? 'dua-chip--active' : ''}`}
                    onClick={() => setDuaText(label)}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <textarea
              className="dua-textarea"
              value={duaText}
              onChange={(e) => setDuaText(e.target.value)}
              placeholder={
                isUr ? ui.duaPlaceholder.ur : ui.duaPlaceholder.en
              }
              aria-label="Write your dua"
            />

            <button
              type="button"
              className="dua-love-btn"
              onClick={handleSendLove}
            >
              <span>{loveCount}</span>
              <span style={{ color: '#6c1b2b' }} aria-hidden="true">
                ♥
              </span>
              <span>{isUr ? ui.tapLove.ur : ui.tapLove.en}</span>
            </button>

            <button
              type="button"
              className="btn-maroon dua-submit-btn"
              onClick={handleSendDua}
            >
              {isUr ? ui.duaBtn.ur : ui.duaBtn.en}
            </button>

            <p className="dua-footnote">
              {isUr ? ui.duaFootPrefix.ur : ui.duaFootPrefix.en}
              {isUr ? WEDDING_DATA.rsvpDeadlineUr : WEDDING_DATA.rsvpDeadlineEn}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Deep Wine Footer */}
      <footer className="footer-band">
        <p className="footer-script">
          {isUr ? ui.footerTitle.ur : ui.footerTitle.en}
        </p>
        <p className="footer-text">
          {isUr ? ui.footerText.ur : ui.footerText.en}
        </p>
        <p className="footer-meta">
          {isUr
            ? 'صہیب اور اشمل · سرگودھا، پاکستان'
            : `${WEDDING_DATA.groom.en} & ${WEDDING_DATA.bride.en} · ${WEDDING_DATA.locationShort}`}
        </p>
      </footer>
    </>
  );
}
