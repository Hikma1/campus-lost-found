import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

const ITEMS = [
  { label: 'I lost my ID card…', kind: 'id' },
  { label: 'I lost my headset…', kind: 'headphones' },
  { label: 'I lost my PC charger…', kind: 'charger' },
];

function LostItem({ kind }) {
  if (kind === 'id') {
    return (
      <svg viewBox="0 0 120 88" className="h-full w-full" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="idBody" x1="20" y1="8" x2="96" y2="82" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFFDF8" />
            <stop offset="1" stopColor="#DCE2F0" />
          </linearGradient>
          <linearGradient id="idHeader" x1="30" y1="12" x2="88" y2="34" gradientUnits="userSpaceOnUse">
            <stop stopColor="#536DAA" />
            <stop offset="1" stopColor="#202C48" />
          </linearGradient>
          <filter id="idShadow" x="0" y="0" width="120" height="100" filterUnits="userSpaceOnUse">
            <feGaussianBlur in="SourceAlpha" stdDeviation="3" />
            <feOffset dy="4" />
            <feComponentTransfer><feFuncA type="linear" slope=".2" /></feComponentTransfer>
            <feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        <g filter="url(#idShadow)" transform="rotate(-7 60 44)">
          <rect x="13" y="9" width="94" height="70" rx="13" fill="url(#idBody)" />
          <rect x="13" y="9" width="94" height="23" rx="13" fill="url(#idHeader)" />
          <path d="M13 22h94v10H13z" fill="#202C48" />
          <rect x="23" y="40" width="27" height="29" rx="7" fill="#AAB9D8" />
          <circle cx="36.5" cy="49" r="7" fill="#F1C5A0" />
          <path d="M26 65c2-7 7-10 10.5-10S45 58 47 65" fill="#647BAE" />
          <rect x="59" y="42" width="35" height="5" rx="2.5" fill="#8298C7" />
          <rect x="59" y="53" width="27" height="4" rx="2" fill="#C5B8E2" />
          <rect x="59" y="62" width="21" height="4" rx="2" fill="#C5B8E2" opacity=".65" />
          <circle cx="60" cy="20" r="3" fill="#D6A76C" />
          <path d="M25 13h36" stroke="white" strokeWidth="2" strokeLinecap="round" opacity=".25" />
        </g>
      </svg>
    );
  }

  if (kind === 'headphones') {
    return (
      <svg viewBox="0 0 120 88" className="h-full w-full" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="hpBand" x1="28" y1="8" x2="92" y2="57" gradientUnits="userSpaceOnUse">
            <stop stopColor="#8298C7" />
            <stop offset="1" stopColor="#26385F" />
          </linearGradient>
          <linearGradient id="hpCup" x1="28" y1="40" x2="95" y2="82" gradientUnits="userSpaceOnUse">
            <stop stopColor="#627DB8" />
            <stop offset="1" stopColor="#202C48" />
          </linearGradient>
          <filter id="hpShadow" x="5" y="0" width="110" height="100" filterUnits="userSpaceOnUse">
            <feGaussianBlur in="SourceAlpha" stdDeviation="3" />
            <feOffset dy="4" />
            <feComponentTransfer><feFuncA type="linear" slope=".22" /></feComponentTransfer>
            <feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        <g filter="url(#hpShadow)" transform="rotate(-5 60 44)">
          <path d="M23 49V41C23 19 39 8 60 8s37 11 37 33v8" stroke="#1C2945" strokeWidth="14" strokeLinecap="round" />
          <path d="M23 45V39C23 19 40 10 60 10s37 9 37 29v6" stroke="url(#hpBand)" strokeWidth="10" strokeLinecap="round" />
          <rect x="13" y="42" width="27" height="37" rx="12" fill="url(#hpCup)" />
          <rect x="80" y="42" width="27" height="37" rx="12" fill="url(#hpCup)" />
          <rect x="18" y="47" width="17" height="27" rx="8.5" fill="#8298C7" opacity=".55" />
          <rect x="85" y="47" width="17" height="27" rx="8.5" fill="#8298C7" opacity=".55" />
          <path d="M20 49c3-3 8-4 12-2M87 47c4-2 9-1 12 2" stroke="white" strokeWidth="2" strokeLinecap="round" opacity=".35" />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 120 88" className="h-full w-full" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="chargerBlock" x1="30" y1="12" x2="83" y2="62" gradientUnits="userSpaceOnUse">
          <stop stopColor="#7189C0" />
          <stop offset="1" stopColor="#26385F" />
        </linearGradient>
        <filter id="chargerShadow" x="4" y="0" width="116" height="100" filterUnits="userSpaceOnUse">
          <feGaussianBlur in="SourceAlpha" stdDeviation="3" />
          <feOffset dy="4" />
          <feComponentTransfer><feFuncA type="linear" slope=".22" /></feComponentTransfer>
          <feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <g filter="url(#chargerShadow)" transform="rotate(7 60 44)">
        <path d="M59 54c-2 13 8 17 19 18 7 1 12 4 13 9" stroke="#202C48" strokeWidth="6" strokeLinecap="round" />
        <path d="M59 54c-2 13 8 17 19 18 7 1 12 4 13 9" stroke="#8298C7" strokeWidth="3" strokeLinecap="round" />
        <rect x="29" y="12" width="61" height="48" rx="13" fill="url(#chargerBlock)" />
        <rect x="35" y="17" width="48" height="12" rx="6" fill="white" opacity=".12" />
        <rect x="47" y="57" width="8" height="13" rx="3" fill="#D6DCE9" />
        <rect x="64" y="57" width="8" height="13" rx="3" fill="#D6DCE9" />
        <circle cx="60" cy="40" r="5" fill="#D6A76C" />
        <circle cx="60" cy="40" r="2.2" fill="#FFF0D7" />
      </g>
    </svg>
  );
}

function StudentIllustration() {
  return (
    <svg viewBox="0 0 360 430" className="h-full w-full overflow-visible" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="studentSkin" cx="38%" cy="25%" r="78%">
          <stop stopColor="#FFD9B8" />
          <stop offset=".65" stopColor="#EFB58F" />
          <stop offset="1" stopColor="#D98F6D" />
        </radialGradient>
        <linearGradient id="studentHair" x1="120" y1="30" x2="230" y2="140" gradientUnits="userSpaceOnUse">
          <stop stopColor="#493027" />
          <stop offset="1" stopColor="#1E1720" />
        </linearGradient>
        <linearGradient id="studentSweater" x1="104" y1="174" x2="265" y2="362" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A6B6D9" />
          <stop offset=".48" stopColor="#7188BC" />
          <stop offset="1" stopColor="#435A91" />
        </linearGradient>
        <linearGradient id="studentPack" x1="76" y1="166" x2="150" y2="335" gradientUnits="userSpaceOnUse">
          <stop stopColor="#526B9F" />
          <stop offset="1" stopColor="#202C48" />
        </linearGradient>
        <linearGradient id="studentTrousers" x1="140" y1="330" x2="245" y2="420" gradientUnits="userSpaceOnUse">
          <stop stopColor="#354568" />
          <stop offset="1" stopColor="#18243D" />
        </linearGradient>
        <filter id="studentDrop" x="35" y="8" width="300" height="430" filterUnits="userSpaceOnUse">
          <feGaussianBlur in="SourceAlpha" stdDeviation="5" />
          <feOffset dy="8" />
          <feComponentTransfer><feFuncA type="linear" slope=".2" /></feComponentTransfer>
          <feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <filter id="studentSoft" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="1.4" />
        </filter>
      </defs>

      {/* Soft floor shadow */}
      <ellipse cx="184" cy="407" rx="91" ry="15" fill="#101A30" opacity=".24" />

      <g filter="url(#studentDrop)">
        {/* Backpack behind the student */}
        <g>
          <path d="M94 190c-8-9-11-2-12 11l-3 111c0 18 10 28 26 28h45V202c-13-13-38-19-56-12Z" fill="url(#studentPack)" />
          <path d="M91 210c-9 17-10 47-8 84" stroke="#91A4CF" strokeWidth="5" strokeLinecap="round" opacity=".42" />
          <rect x="89" y="264" width="61" height="55" rx="17" fill="#26385F" />
          <path d="M101 278h36M101 287h29" stroke="#8298C7" strokeWidth="3" strokeLinecap="round" opacity=".55" />
          <path d="M101 196c13-10 31-11 45-3" stroke="#A8B7D7" strokeWidth="5" strokeLinecap="round" opacity=".35" />
        </g>

        {/* Legs and shoes */}
        <path d="M145 333h49l-3 57c0 10-8 17-18 17h-19c-9 0-14-7-13-16l4-58Z" fill="url(#studentTrousers)" />
        <path d="M198 333h48l10 54c2 10-4 19-15 20l-18 1c-10 0-16-6-18-15l-7-60Z" fill="url(#studentTrousers)" />
        <path d="M140 388c12 0 29 0 43 4 7 2 10 9 7 15-2 5-7 7-14 7h-44c-11 0-16-7-13-15 3-7 10-11 21-11Z" fill="#242536" />
        <path d="M219 390c13-2 29-1 42 3 8 3 11 10 7 16-3 4-8 6-15 6h-44c-10 0-15-6-13-14 3-7 10-10 23-11Z" fill="#242536" />
        <path d="M133 399h48M213 401h47" stroke="#A9B5CE" strokeWidth="3" strokeLinecap="round" opacity=".3" />

        {/* Sweater body */}
        <path d="M128 180c12-14 33-22 57-22h14c27 0 48 10 61 27l24 115c3 16-7 27-23 27H116c-17 0-26-12-22-28l19-94c3-12 8-20 15-25Z" fill="url(#studentSweater)" />
        <path d="M128 190c-7 31-9 77-8 119" stroke="#DCE5F6" strokeWidth="8" strokeLinecap="round" opacity=".12" />
        <path d="M151 174c10 12 23 17 39 17 18 0 33-6 44-18" stroke="#C7D2EA" strokeWidth="7" strokeLinecap="round" opacity=".55" />
        <path d="M153 205v111M174 203v113M196 203v113M218 203v111" stroke="#D9E2F3" strokeWidth="2" strokeLinecap="round" opacity=".12" />
        <path d="M132 315h145" stroke="#354B7C" strokeWidth="10" strokeLinecap="round" opacity=".48" />

        {/* Arms, softly bent */}
        <path d="M124 197c-15 2-22 13-25 30l-12 61c-2 12 4 21 15 23 10 2 18-5 21-16l16-62c5-18 1-31-15-36Z" fill="url(#studentSweater)" />
        <path d="M250 197c16 2 23 13 26 30l12 61c2 12-4 21-15 23-10 2-18-5-21-16l-16-62c-5-18-1-31 14-36Z" fill="url(#studentSweater)" />
        <path d="M96 287c-2 12 4 21 15 23 8 1 14-3 18-11" stroke="#D7E0F2" strokeWidth="4" strokeLinecap="round" opacity=".25" />
        <ellipse cx="102" cy="309" rx="13" ry="12" fill="url(#studentSkin)" />
        <ellipse cx="281" cy="309" rx="13" ry="12" fill="url(#studentSkin)" />

        {/* Neck */}
        <path d="M165 151h48v39c0 13-10 22-24 22s-24-9-24-22v-39Z" fill="url(#studentSkin)" />

        {/* Ears and face */}
        <ellipse cx="132" cy="112" rx="17" ry="23" fill="#E7A681" />
        <ellipse cx="246" cy="112" rx="17" ry="23" fill="#E7A681" />
        <path d="M138 72c9-27 29-42 52-42 35 0 60 26 60 67v31c0 47-27 77-61 77-36 0-62-32-62-77V97c0-9 3-18 11-25Z" fill="url(#studentSkin)" />
        <ellipse cx="151" cy="139" rx="13" ry="8" fill="#E88F7D" opacity=".24" />
        <ellipse cx="226" cy="139" rx="13" ry="8" fill="#E88F7D" opacity=".24" />

        {/* Hair silhouette and fringe */}
        <path d="M127 111c-8-49 19-82 62-82 40 0 66 27 64 71-1 17-7 27-12 35-3-17-10-31-23-40-16 12-42 16-67 12-7 8-13 19-17 33-6-8-8-18-7-29Z" fill="url(#studentHair)" />
        <path d="M132 84c9-29 31-44 58-44 27 0 48 13 57 37-17-11-37-13-56-7-19 6-38 10-59 14Z" fill="#5A3A2E" opacity=".6" />
        <path d="M143 94c12-13 27-18 45-17-10 12-24 18-45 17ZM191 75c18-4 33 2 46 14-18 2-34-2-46-14Z" fill="#39241F" opacity=".75" />

        {/* Face details */}
        <path d="M151 111c7-6 16-6 23-1M205 110c7-6 16-6 23 0" stroke="#56372E" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="164" cy="124" rx="5.5" ry="7" fill="#2B2530" />
        <ellipse cx="216" cy="124" rx="5.5" ry="7" fill="#2B2530" />
        <circle cx="162" cy="121" r="2" fill="white" opacity=".9" />
        <circle cx="214" cy="121" r="2" fill="white" opacity=".9" />
        <path d="M185 127c-3 8-5 14-2 17 2 2 5 2 8 0" stroke="#CE896F" strokeWidth="3" strokeLinecap="round" />
        <path d="M171 153c9 8 21 8 30 0" stroke="#A95850" strokeWidth="4" strokeLinecap="round" />
        <path d="M175 155c6 3 15 3 21 0" stroke="#F6D2B9" strokeWidth="2" strokeLinecap="round" opacity=".7" />
        <ellipse cx="181" cy="68" rx="25" ry="9" fill="white" opacity=".08" filter="url(#studentSoft)" />
      </g>
    </svg>
  );
}

function TypewriterMessage({ text, reduceMotion }) {
  const [displayed, setDisplayed] = useState(reduceMotion ? text : '');

  useEffect(() => {
    if (reduceMotion) {
      setDisplayed(text);
      return undefined;
    }

    setDisplayed('');
    let position = 0;
    const timer = window.setInterval(() => {
      position += 1;
      setDisplayed(text.slice(0, position));
      if (position >= text.length) window.clearInterval(timer);
    }, 38);

    return () => window.clearInterval(timer);
  }, [text, reduceMotion]);

  return (
    <span>
      {displayed}
      {!reduceMotion && (
        <span className="ml-0.5 inline-block h-4 w-0.5 translate-y-0.5 animate-pulse bg-[#D6A76C]" aria-hidden="true" />
      )}
    </span>
  );
}

function FloatingItem({ item }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.72, rotate: -12, y: 18 }}
      animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
      exit={{ opacity: 0, scale: 0.78, rotate: 10, y: -12 }}
      transition={{ duration: 0.45, ease: [0.22, 0.61, 0.36, 1] }}
      className="absolute -right-2 top-2 z-20 flex h-24 w-28 items-center justify-center rounded-[22px] border border-white/20 bg-white/[0.12] p-3 shadow-[0_18px_42px_rgba(8,16,34,0.25)] backdrop-blur-md sm:-right-4 sm:h-28 sm:w-32"
      aria-hidden="true"
    >
      <motion.div
        className="h-full w-full"
        animate={{ y: [0, -3, 0], rotate: [0, 2, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <LostItem kind={item.kind} />
      </motion.div>
    </motion.div>
  );
}

export default function ClayStudent() {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const item = ITEMS[index];

  useEffect(() => {
    if (reduceMotion) return undefined;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % ITEMS.length);
    }, 4300);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  return (
    <div
      className="relative mx-auto w-full max-w-[390px] select-none px-5 pb-5 pt-4 sm:px-8"
      role="img"
      aria-label="A friendly student with a backpack, showing examples of lost items: an ID card, headphones, and a computer charger."
    >
      {/* Ambient light behind the character */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[78%] w-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8298C7]/20 blur-3xl" />
      <div className="pointer-events-none absolute right-4 top-10 h-20 w-20 rounded-full bg-[#C5B8E2]/15 blur-2xl" />

      <motion.div
        className="relative z-10 mx-auto aspect-[360/430] w-full max-w-[340px]"
        initial={reduceMotion ? false : { opacity: 0, y: 22, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.75, ease: [0.22, 0.61, 0.36, 1] }}
      >
        <motion.div
          className="h-full w-full"
          animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
          transition={reduceMotion ? undefined : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <StudentIllustration />
        </motion.div>

        {!reduceMotion && (
          <>
            <motion.div
              className="absolute left-[7%] top-[25%] h-3 w-3 rounded-full bg-[#D6A76C] shadow-[0_0_18px_rgba(214,167,108,.65)]"
              animate={{ y: [0, -10, 0], opacity: [0.55, 1, 0.55] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
              aria-hidden="true"
            />
            <motion.div
              className="absolute right-[10%] top-[44%] h-2.5 w-2.5 rounded-full bg-[#C5B8E2]"
              animate={{ y: [0, 8, 0], opacity: [0.45, 0.9, 0.45] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
              aria-hidden="true"
            />
          </>
        )}

        <AnimatePresence mode="wait">
          <FloatingItem key={item.kind} item={item} />
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.div
            key={item.label}
            initial={reduceMotion ? false : { opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.3 }}
            className="absolute -bottom-1 -left-2 z-20 max-w-[230px] rounded-2xl border border-white/20 bg-white/[0.13] px-4 py-3 font-sans text-xs font-semibold leading-relaxed text-white shadow-[0_12px_32px_rgba(8,16,34,0.22)] backdrop-blur-md sm:-left-4 sm:text-sm"
            aria-hidden="true"
          >
            <span className="absolute -bottom-1.5 left-7 h-3 w-3 rotate-45 border-b border-r border-white/20 bg-[#34415F]" />
            <TypewriterMessage text={item.label} reduceMotion={!!reduceMotion} />
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
