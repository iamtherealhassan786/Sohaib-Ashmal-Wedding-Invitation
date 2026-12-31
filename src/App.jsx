import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import FloatingPetals from './components/FloatingPetals';
import HeroDoors from './components/HeroDoors';
import SaveTheDateScratch from './components/SaveTheDateScratch';
import {
  OfHisSigns,
  TheFamilies,
  JoinUs,
  TheProgramme,
  MomentsAndPlaces,
  TheVenues,
} from './components/WeddingSections';
import RsvpAndDuas from './components/RsvpAndDuas';

export default function App() {
  const [lang, setLang] = useState('en');
  const [isOpen, setIsOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [burstTrigger, setBurstTrigger] = useState(null);
  const audioRef = useRef(null);

  useEffect(() => {
    document.body.classList.toggle('locked', !isOpen);
    return () => document.body.classList.remove('locked');
  }, [isOpen]);

  // Ensure the soundtrack is buffered before click without aborting an active preload.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.85;
    if (audio.readyState === 0) {
      audio.load();
    }
  }, []);

  const playAudioNow = () => {
    const audio = audioRef.current;
    if (!audio || isMuted) return;
    audio.volume = 0.85;
    if (!audio.paused) {
      setIsPlaying(true);
      return;
    }
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      setIsPlaying(true);
    }
  };

  const handleOpenDoors = () => {
    playAudioNow();
    setIsOpen(true);
  };

  const toggleSound = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isMuted || audio.paused) {
      setIsMuted(false);
      audio.volume = 0.85;
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      setIsMuted(true);
      audio.pause();
      setIsPlaying(false);
    }
  };

  const triggerBurst = (payload) => {
    setBurstTrigger({ ...payload, id: Date.now() + Math.random() });
  };

  return (
    <div className={lang === 'ur' ? 'lang-rtl' : ''}>
      {/* Background Wedding Soundtrack Extracted From Reference Video */}
      <audio
        ref={audioRef}
        src="/music.m4a?v=2"
        loop
        preload="auto"
        playsInline
      />

      {/* Ambient Floating Rose & Gold Petals */}
      <FloatingPetals burstTrigger={burstTrigger} />

      {/* Floating Language Toggle + Sound Toggle */}
      <div className="floating-controls">
        <button
          type="button"
          className={`ctrl-pill ${
            lang === 'en' ? 'ctrl-pill--urdu' : 'ctrl-pill--en'
          }`}
          onClick={() => setLang((l) => (l === 'en' ? 'ur' : 'en'))}
          aria-label={lang === 'en' ? 'Switch to Urdu' : 'Switch to English'}
          title={lang === 'en' ? 'اردو' : 'English'}
        >
          {lang === 'en' ? 'اردو' : 'EN'}
        </button>

        {isOpen && (
          <button
            type="button"
            className="ctrl-pill"
            onClick={toggleSound}
            aria-label={isMuted || !isPlaying ? 'Play music' : 'Mute music'}
            title={isMuted || !isPlaying ? 'Play music' : 'Mute music'}
          >
            {isMuted || !isPlaying ? (
              <VolumeX size={17} />
            ) : (
              <Volume2 size={17} />
            )}
          </button>
        )}
      </div>

      {/* Main Vertical Invitation Flow */}
      <main>
        <HeroDoors
          lang={lang}
          isOpen={isOpen}
          onOpen={handleOpenDoors}
          onStartAudio={playAudioNow}
        />

        <SaveTheDateScratch lang={lang} onBurst={triggerBurst} />
        <OfHisSigns lang={lang} />
        <TheFamilies lang={lang} />
        <JoinUs lang={lang} />
        <TheProgramme lang={lang} />
        <MomentsAndPlaces lang={lang} />
        <TheVenues lang={lang} />
        <RsvpAndDuas lang={lang} onBurst={triggerBurst} />
      </main>
    </div>
  );
}
