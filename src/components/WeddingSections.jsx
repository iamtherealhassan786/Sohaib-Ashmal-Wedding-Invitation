import { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { MapPin, X } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { downloadIcsEvent } from '../utils/calendar';

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
};

function GoldPinIcon() {
  return (
    <svg
      width="24"
      height="30"
      viewBox="0 0 24 30"
      fill="none"
      className="venue-pin"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="pinGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e5c882" />
          <stop offset="55%" stopColor="#c59746" />
          <stop offset="100%" stopColor="#9f742b" />
        </linearGradient>
      </defs>
      <path
        d="M12 0C5.37 0 0 5.37 0 12c0 8.55 10.65 17.16 11.1 17.52a1.45 1.45 0 0 0 1.8 0C13.35 29.16 24 20.55 24 12 24 5.37 18.63 0 12 0Zm0 16.5a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9Z"
        fill="url(#pinGold)"
      />
    </svg>
  );
}

export function OfHisSigns({ lang }) {
  const isUr = lang === 'ur';
  const ui = WEDDING_DATA.ui;
  const q = WEDDING_DATA.quran;

  return (
    <section className="section section--ivory" id="blessing">
      <div className="section__inner">
        <motion.div {...fadeUp}>
          <p className="eyebrow">
            {isUr ? ui.blessingEyebrow.ur : ui.blessingEyebrow.en}
          </p>
          <h2 className="section-heading">
            {isUr ? ui.blessingTitle.ur : ui.blessingTitle.en}
          </h2>
        </motion.div>

        <motion.div className="quran-block" {...fadeUp}>
          <p className="quran-arabic">{q.arabic}</p>
          <p className="quran-english">{q.english}</p>
          <p className="quran-urdu">{q.urdu}</p>
          <p className="quran-cite">{isUr ? q.citationUr : q.citationEn}</p>
        </motion.div>
      </div>
    </section>
  );
}

export function TheFamilies({ lang }) {
  const isUr = lang === 'ur';
  const ui = WEDDING_DATA.ui;
  const { groom, bride, familyIntro } = WEDDING_DATA;

  return (
    <section className="section section--sand" id="families">
      <div className="section__inner">
        <motion.div {...fadeUp}>
          <p className="eyebrow">
            {isUr ? ui.familiesEyebrow.ur : ui.familiesEyebrow.en}
          </p>
          <h2 className="section-heading">
            {isUr ? ui.familiesTitle.ur : ui.familiesTitle.en}
          </h2>
        </motion.div>

        <motion.div className="families-card" {...fadeUp}>
          <p className="families-intro">{isUr ? familyIntro.ur : familyIntro.en}</p>

          <p className="family-name">{isUr ? groom.fullUr : groom.fullEn}</p>
          <p className="family-label">
            {isUr ? groom.parentLabelUr : groom.parentLabelEn}
          </p>
          <p className="family-parent">{isUr ? groom.parentUr : groom.parentEn}</p>

          <span className="family-amp" aria-hidden="true">
            &amp;
          </span>

          <p className="family-name">{isUr ? bride.fullUr : bride.fullEn}</p>
          <p className="family-label">
            {isUr ? bride.parentLabelUr : bride.parentLabelEn}
          </p>
          <p className="family-parent">{isUr ? bride.parentUr : bride.parentEn}</p>
        </motion.div>
      </div>
    </section>
  );
}

export function JoinUs({ lang }) {
  const isUr = lang === 'ur';
  const ui = WEDDING_DATA.ui;

  return (
    <section className="section section--ivory" id="events">
      <div className="section__inner">
        <motion.div {...fadeUp}>
          <p className="eyebrow">
            {isUr ? ui.eventsEyebrow.ur : ui.eventsEyebrow.en}
          </p>
          <h2 className="section-heading">
            {isUr ? ui.eventsTitle.ur : ui.eventsTitle.en}
          </h2>
        </motion.div>

        <div className="events-grid">
          {WEDDING_DATA.events.map((ev, idx) => (
            <motion.article
              key={ev.id}
              className="event-card"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: idx * 0.1 }}
            >
              <div className="event-card__media">
                <img src={ev.image} alt={ev.nameEn} loading="lazy" />
              </div>

              <p className="event-card__order">{isUr ? ev.orderUr : ev.orderEn}</p>
              <p className="event-card__urdu">{ev.nameUr}</p>
              {!isUr && <h3 className="event-card__name">{ev.nameEn}</h3>}
              <p className="event-card__datetime">
                {isUr ? ev.dateDisplayUr : ev.dateDisplayEn}
              </p>
              <p className="event-card__venue">{isUr ? ev.venueUr : ev.venueEn}</p>
              <a
                href={ev.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-maroon event-card__loc-btn"
              >
                <MapPin size={13} aria-hidden="true" />
                <span>{isUr ? ui.directionsBtn.ur : ui.directionsBtn.en}</span>
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TheProgramme({ lang }) {
  const isUr = lang === 'ur';
  const ui = WEDDING_DATA.ui;
  const listRef = useRef(null);
  const items = WEDDING_DATA.programme;
  const [activeIndex, setActiveIndex] = useState(2);

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 78%', 'end 52%'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const reached = Math.round(v * (items.length - 1));
    setActiveIndex(Math.max(0, Math.min(items.length - 1, reached)));
  });

  return (
    <section className="section section--ivory-soft" id="programme">
      <div className="section__inner">
        <motion.div {...fadeUp}>
          <p className="eyebrow">
            {isUr ? ui.programmeEyebrow.ur : ui.programmeEyebrow.en}
          </p>
          <h2 className="section-heading">
            {isUr ? ui.programmeTitle.ur : ui.programmeTitle.en}
          </h2>
        </motion.div>

        <div className="programme-list" ref={listRef}>
          {items.map((row, idx) => {
            const isActive = idx <= activeIndex;
            const isLast = idx === items.length - 1;
            const segLit = idx < activeIndex;

            return (
              <motion.div
                key={row.time}
                className="programme-row"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: idx * 0.07 }}
              >
                <p className="programme-time">{row.time}</p>
                <div className="programme-axis" aria-hidden="true">
                  {!isLast && (
                    <span
                      className={`programme-seg ${
                        segLit ? 'programme-seg--lit' : ''
                      }`}
                    />
                  )}
                  <span
                    className={`programme-dot ${
                      isActive ? 'programme-dot--active' : 'programme-dot--idle'
                    }`}
                  />
                </div>
                <p className="programme-title">
                  {isUr ? row.titleUr : row.titleEn}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function MomentsAndPlaces({ lang }) {
  const isUr = lang === 'ur';
  const ui = WEDDING_DATA.ui;
  const [selected, setSelected] = useState(null);

  return (
    <section className="section section--sand" id="moments">
      <div className="section__inner">
        <motion.div {...fadeUp}>
          <p className="eyebrow">
            {isUr ? ui.momentsEyebrow.ur : ui.momentsEyebrow.en}
          </p>
          <h2 className="section-heading">
            {isUr ? ui.momentsTitle.ur : ui.momentsTitle.en}
          </h2>
        </motion.div>

        <div className="moments-grid">
          {WEDDING_DATA.moments.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              className="moment-card"
              onClick={() => setSelected(item)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.08 }}
            >
              <div className="moment-card__frame">
                <img
                  src={item.image}
                  alt={isUr ? item.captionUr : item.captionEn}
                  loading="lazy"
                />
              </div>
              <span className="moment-card__caption">
                {isUr ? item.captionUr : item.captionEn}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
          >
            <button
              type="button"
              className="lightbox__close"
              onClick={() => setSelected(null)}
              aria-label="Close image preview"
            >
              <X size={20} />
            </button>
            <motion.img
              src={selected.image}
              alt={isUr ? selected.captionUr : selected.captionEn}
              className="lightbox__img"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            />
            <p className="lightbox__caption">
              {isUr ? selected.captionUr : selected.captionEn}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export function TheVenues({ lang }) {
  const isUr = lang === 'ur';
  const ui = WEDDING_DATA.ui;
  const [activeId, setActiveId] = useState('mehndi');

  const activeEvent =
    WEDDING_DATA.events.find((e) => e.id === activeId) || WEDDING_DATA.events[0];

  const handleAddCalendar = () => {
    downloadIcsEvent({
      title: `${WEDDING_DATA.groom.en} & ${WEDDING_DATA.bride.en} — ${activeEvent.nameEn}`,
      description: `${activeEvent.nameEn} celebration of ${WEDDING_DATA.groom.en} & ${WEDDING_DATA.bride.en}.`,
      location: activeEvent.venueEn,
      startIso: activeEvent.startIso,
      endIso: activeEvent.endIso,
      filename: `sohaib-ashmal-${activeEvent.id}.ics`,
    });
  };

  return (
    <section className="section section--ivory" id="venues">
      <div className="section__inner">
        <motion.div {...fadeUp}>
          <p className="eyebrow">
            {isUr ? ui.venuesEyebrow.ur : ui.venuesEyebrow.en}
          </p>
          <h2 className="section-heading">
            {isUr ? ui.venuesTitle.ur : ui.venuesTitle.en}
          </h2>
        </motion.div>

        <div className="venue-tabs" role="tablist" aria-label="Wedding Events">
          {WEDDING_DATA.events.map((ev) => (
            <button
              key={ev.id}
              type="button"
              role="tab"
              aria-selected={activeId === ev.id}
              className={`venue-tab ${
                activeId === ev.id ? 'venue-tab--active' : ''
              }`}
              onClick={() => setActiveId(ev.id)}
            >
              {isUr ? ev.nameUr : ev.nameEn.toUpperCase()}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeEvent.id}
            className="venue-card"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.32 }}
          >
            <GoldPinIcon />
            <p className="venue-date">
              {isUr ? activeEvent.shortDateUr : activeEvent.shortDateEn}
            </p>
            <h3 className="venue-name">
              {isUr ? activeEvent.venueUr : activeEvent.venueEn}
            </h3>
            <p className="venue-time">
              {isUr
                ? `${activeEvent.nameUr} · ${activeEvent.timeUr}`
                : `${activeEvent.nameEn} · ${activeEvent.timeEn}`}
            </p>

            <div className="venue-actions">
              <a
                href={activeEvent.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-maroon"
                style={{ textDecoration: 'none' }}
              >
                <MapPin size={13} aria-hidden="true" />
                <span>{isUr ? ui.directionsBtn.ur : ui.directionsBtn.en}</span>
              </a>
              <button
                type="button"
                className="btn-outline"
                onClick={handleAddCalendar}
              >
                {isUr ? ui.calendarBtn.ur : ui.calendarBtn.en}
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
