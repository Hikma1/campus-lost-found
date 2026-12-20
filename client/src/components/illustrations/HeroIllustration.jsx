import { motion, useReducedMotion } from 'motion/react';

const float = (y = 8, duration = 3, delay = 0) => ({
  animate: { y: [0, -y, 0] },
  transition: { duration, delay, repeat: Infinity, ease: 'easeInOut' },
});

export default function HeroIllustration() {
  const reduce = useReducedMotion();

  const item = (props) => (reduce ? {} : props);

  return (
    <div className="relative w-full max-w-sm mx-auto select-none" aria-hidden="true">
      <svg
        viewBox="0 0 400 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
      >
        {/* Ground glow */}
        <ellipse cx="200" cy="330" rx="140" ry="22" fill="#356AE6" fillOpacity="0.12" />

        {/* Central figure — person */}
        <g transform="translate(160,120)">
          {/* Body */}
          <rect x="12" y="40" width="36" height="48" rx="8" fill="#356AE6" />
          {/* Head */}
          <circle cx="30" cy="24" r="20" fill="#FDDCB5" />
          {/* Hair */}
          <path d="M10 20 Q30 2 50 20" fill="#172B4D" />
          {/* Arms up */}
          <path d="M12 55 L-8 38" stroke="#FDDCB5" strokeWidth="8" strokeLinecap="round" />
          <path d="M48 55 L68 38" stroke="#FDDCB5" strokeWidth="8" strokeLinecap="round" />
          {/* Legs */}
          <rect x="12" y="84" width="14" height="40" rx="6" fill="#172B4D" />
          <rect x="34" y="84" width="14" height="40" rx="6" fill="#172B4D" />
          {/* Shoes */}
          <rect x="8" y="118" width="22" height="10" rx="5" fill="#0F1D34" />
          <rect x="30" y="118" width="22" height="10" rx="5" fill="#0F1D34" />
          {/* Smile */}
          <path d="M22 30 Q30 38 38 30" stroke="#172B4D" strokeWidth="2" strokeLinecap="round" fill="none" />
          {/* Eyes */}
          <circle cx="22" cy="22" r="2.5" fill="#172B4D" />
          <circle cx="38" cy="22" r="2.5" fill="#172B4D" />
        </g>

        {/* Orbiting items */}

        {/* Backpack — top left */}
        <motion.g {...item(float(10, 3.2, 0))} transform="translate(60,60)">
          <rect x="0" y="8" width="44" height="52" rx="8" fill="#172B4D" />
          <rect x="6" y="0" width="32" height="10" rx="5" fill="#2D5A8E" />
          <rect x="8" y="20" width="28" height="20" rx="4" fill="#2D5A8E" />
          <rect x="18" y="20" width="8" height="20" rx="2" fill="#356AE6" fillOpacity="0.5" />
          <rect x="14" y="58" width="16" height="6" rx="3" fill="#2D5A8E" />
        </motion.g>

        {/* Headphones — top right */}
        <motion.g {...item(float(8, 2.8, 0.6))} transform="translate(284,50)">
          <path d="M6 32 Q6 6 36 6 Q66 6 66 32" stroke="#356AE6" strokeWidth="5" fill="none" strokeLinecap="round" />
          <rect x="0" y="28" width="14" height="22" rx="7" fill="#172B4D" />
          <rect x="58" y="28" width="14" height="22" rx="7" fill="#172B4D" />
          <rect x="3" y="31" width="8" height="16" rx="4" fill="#356AE6" />
          <rect x="61" y="31" width="8" height="16" rx="4" fill="#356AE6" />
        </motion.g>

        {/* Keys — left */}
        <motion.g {...item(float(7, 3.6, 1.0))} transform="translate(48,195)">
          <circle cx="18" cy="18" r="14" stroke="#D99124" strokeWidth="4" fill="none" />
          <circle cx="18" cy="18" r="6" stroke="#D99124" strokeWidth="3" fill="none" />
          <rect x="28" y="16" width="30" height="5" rx="2.5" fill="#D99124" />
          <rect x="44" y="12" width="5" height="8" rx="2" fill="#D99124" />
          <rect x="52" y="14" width="5" height="6" rx="2" fill="#D99124" />
        </motion.g>

        {/* Wallet — right */}
        <motion.g {...item(float(9, 2.5, 0.4))} transform="translate(300,180)">
          <rect x="0" y="6" width="60" height="42" rx="8" fill="#16865A" />
          <rect x="0" y="6" width="60" height="16" rx="8" fill="#0F5C3F" />
          <rect x="34" y="18" width="22" height="20" rx="6" fill="#16865A" stroke="#0F5C3F" strokeWidth="2" />
          <circle cx="45" cy="28" r="5" fill="#D4F0E5" />
        </motion.g>

        {/* ID Card — bottom left */}
        <motion.g {...item(float(6, 3.0, 1.4))} transform="translate(72,268)">
          <rect x="0" y="0" width="70" height="46" rx="7" fill="#fff" stroke="#E6EAF0" strokeWidth="2" />
          <rect x="0" y="0" width="70" height="14" rx="7" fill="#172B4D" />
          <rect x="4" y="18" width="18" height="22" rx="4" fill="#EEF1F7" />
          <rect x="28" y="20" width="34" height="4" rx="2" fill="#CBD2DD" />
          <rect x="28" y="28" width="24" height="3" rx="1.5" fill="#CBD2DD" />
          <rect x="28" y="34" width="18" height="3" rx="1.5" fill="#CBD2DD" />
        </motion.g>

        {/* Book — bottom right */}
        <motion.g {...item(float(7, 2.9, 0.8))} transform="translate(296,264)">
          <rect x="6" y="0" width="58" height="70" rx="4" fill="#D64545" />
          <rect x="0" y="0" width="10" height="70" rx="3" fill="#A83030" />
          <rect x="14" y="12" width="38" height="4" rx="2" fill="#fff" fillOpacity="0.5" />
          <rect x="14" y="22" width="30" height="3" rx="1.5" fill="#fff" fillOpacity="0.3" />
          <rect x="14" y="30" width="34" height="3" rx="1.5" fill="#fff" fillOpacity="0.3" />
        </motion.g>

        {/* Connection arcs — dotted lines from items to person */}
        <path d="M108 90 Q160 100 192 148" stroke="#356AE6" strokeWidth="1.5" strokeDasharray="4 5" strokeOpacity="0.3" fill="none" />
        <path d="M296 80 Q270 100 220 148" stroke="#356AE6" strokeWidth="1.5" strokeDasharray="4 5" strokeOpacity="0.3" fill="none" />
        <path d="M100 215 Q150 215 190 200" stroke="#356AE6" strokeWidth="1.5" strokeDasharray="4 5" strokeOpacity="0.3" fill="none" />
        <path d="M302 205 Q260 210 222 200" stroke="#356AE6" strokeWidth="1.5" strokeDasharray="4 5" strokeOpacity="0.3" fill="none" />
      </svg>
    </div>
  );
}
