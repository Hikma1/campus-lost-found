export function Step1Illustration() {
  return (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" aria-hidden="true">
      <circle cx="40" cy="40" r="36" fill="#EEF3FD" />
      {/* Clipboard */}
      <rect x="22" y="20" width="36" height="44" rx="5" fill="#fff" stroke="#E6EAF0" strokeWidth="1.5" />
      <rect x="30" y="15" width="20" height="10" rx="5" fill="#172B4D" />
      {/* Lines */}
      <rect x="28" y="34" width="24" height="3" rx="1.5" fill="#CBD2DD" />
      <rect x="28" y="41" width="18" height="3" rx="1.5" fill="#CBD2DD" />
      <rect x="28" y="48" width="20" height="3" rx="1.5" fill="#CBD2DD" />
      {/* Pencil */}
      <rect x="48" y="50" width="6" height="18" rx="2" transform="rotate(-40 48 50)" fill="#356AE6" />
      <path d="M54 65 L52 68 L55 67 Z" fill="#D99124" />
    </svg>
  );
}

export function Step2Illustration() {
  return (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" aria-hidden="true">
      <circle cx="40" cy="40" r="36" fill="#EEF3FD" />
      {/* Magnifier */}
      <circle cx="36" cy="36" r="16" stroke="#356AE6" strokeWidth="3" fill="#fff" />
      <circle cx="36" cy="36" r="9" stroke="#172B4D" strokeWidth="1.5" strokeDasharray="3 3" fill="none" />
      <line x1="47" y1="47" x2="58" y2="58" stroke="#172B4D" strokeWidth="4" strokeLinecap="round" />
      {/* Item inside */}
      <rect x="30" y="31" width="12" height="10" rx="2" fill="#D99124" fillOpacity="0.8" />
    </svg>
  );
}

export function Step3Illustration() {
  return (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" aria-hidden="true">
      <circle cx="40" cy="40" r="36" fill="#EEF3FD" />
      {/* Chat bubbles */}
      <rect x="14" y="22" width="30" height="20" rx="8" fill="#356AE6" />
      <path d="M20 42 L16 50 L28 44" fill="#356AE6" />
      <rect x="36" y="36" width="30" height="20" rx="8" fill="#172B4D" />
      <path d="M60 56 L64 64 L52 58" fill="#172B4D" />
      {/* Dots */}
      <circle cx="22" cy="32" r="2.5" fill="#fff" />
      <circle cx="29" cy="32" r="2.5" fill="#fff" />
      <circle cx="36" cy="32" r="2.5" fill="#fff" />
      <circle cx="44" cy="46" r="2.5" fill="#fff" fillOpacity="0.6" />
      <circle cx="51" cy="46" r="2.5" fill="#fff" fillOpacity="0.6" />
      <circle cx="58" cy="46" r="2.5" fill="#fff" fillOpacity="0.6" />
    </svg>
  );
}

export function Step4Illustration() {
  return (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" aria-hidden="true">
      <circle cx="40" cy="40" r="36" fill="#E8F7F1" />
      {/* Checkmark circle */}
      <circle cx="40" cy="40" r="20" fill="#16865A" fillOpacity="0.15" />
      <circle cx="40" cy="40" r="14" fill="#16865A" />
      <path d="M31 40 L37 46 L50 33" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {/* Stars */}
      <path d="M18 20 L19.5 24 L23 24 L20 26.5 L21.5 30 L18 27.5 L14.5 30 L16 26.5 L13 24 L16.5 24 Z" fill="#D99124" fillOpacity="0.8" />
      <path d="M62 52 L63 55 L66 55 L63.5 57 L64.5 60 L62 58 L59.5 60 L60.5 57 L58 55 L61 55 Z" fill="#D99124" fillOpacity="0.6" />
    </svg>
  );
}

export function EmptyStateIllustration({ type = 'lost' }) {
  return (
    <svg viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-24 h-20" aria-hidden="true">
      <ellipse cx="60" cy="90" rx="44" ry="8" fill="#E6EAF0" />
      {type === 'lost' ? (
        <>
          <rect x="28" y="20" width="40" height="52" rx="6" fill="#EEF1F7" stroke="#CBD2DD" strokeWidth="1.5" />
          <circle cx="48" cy="12" r="8" fill="#EEF1F7" stroke="#CBD2DD" strokeWidth="1.5" />
          <rect x="34" y="34" width="28" height="4" rx="2" fill="#CBD2DD" />
          <rect x="34" y="44" width="20" height="4" rx="2" fill="#CBD2DD" />
          <text x="60" y="30" fontSize="20" textAnchor="middle" fill="#CBD2DD">?</text>
        </>
      ) : (
        <>
          <circle cx="60" cy="45" r="28" fill="#EEF1F7" stroke="#CBD2DD" strokeWidth="1.5" />
          <circle cx="60" cy="45" r="16" stroke="#CBD2DD" strokeWidth="1.5" fill="none" strokeDasharray="4 4" />
          <line x1="71" y1="56" x2="82" y2="67" stroke="#CBD2DD" strokeWidth="3" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

export function AuthIllustration() {
  return (
    <svg viewBox="0 0 320 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" aria-hidden="true">
      {/* Background blobs */}
      <ellipse cx="160" cy="380" rx="130" ry="24" fill="#356AE6" fillOpacity="0.08" />
      <circle cx="80" cy="80" r="60" fill="#356AE6" fillOpacity="0.06" />
      <circle cx="250" cy="300" r="50" fill="#172B4D" fillOpacity="0.06" />

      {/* Phone frame */}
      <rect x="90" y="60" width="140" height="240" rx="20" fill="#172B4D" />
      <rect x="98" y="74" width="124" height="212" rx="14" fill="#EEF3FD" />

      {/* Screen content */}
      <rect x="110" y="90" width="100" height="8" rx="4" fill="#356AE6" fillOpacity="0.5" />
      <rect x="118" y="106" width="84" height="6" rx="3" fill="#CBD2DD" />
      {/* Item cards */}
      <rect x="108" y="122" width="104" height="36" rx="8" fill="#fff" />
      <rect x="114" y="130" width="20" height="20" rx="4" fill="#D99124" fillOpacity="0.3" />
      <rect x="140" y="132" width="50" height="5" rx="2.5" fill="#CBD2DD" />
      <rect x="140" y="141" width="36" height="4" rx="2" fill="#E6EAF0" />

      <rect x="108" y="166" width="104" height="36" rx="8" fill="#fff" />
      <rect x="114" y="174" width="20" height="20" rx="4" fill="#16865A" fillOpacity="0.3" />
      <rect x="140" y="176" width="44" height="5" rx="2.5" fill="#CBD2DD" />
      <rect x="140" y="185" width="30" height="4" rx="2" fill="#E6EAF0" />

      <rect x="108" y="210" width="104" height="36" rx="8" fill="#fff" />
      <rect x="114" y="218" width="20" height="20" rx="4" fill="#356AE6" fillOpacity="0.3" />
      <rect x="140" y="220" width="56" height="5" rx="2.5" fill="#CBD2DD" />
      <rect x="140" y="229" width="40" height="4" rx="2" fill="#E6EAF0" />

      {/* Lock badge */}
      <circle cx="230" cy="90" r="22" fill="#356AE6" />
      <rect x="222" y="88" width="16" height="14" rx="3" fill="#fff" />
      <path d="M225 88 Q225 80 234 80 Q243 80 243 88" stroke="#fff" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <circle cx="230" cy="95" r="2.5" fill="#356AE6" />

      {/* Floating items */}
      <rect x="30" y="150" width="40" height="30" rx="6" fill="#fff" stroke="#E6EAF0" strokeWidth="1.5" />
      <text x="50" y="170" fontSize="16" textAnchor="middle" fill="#172B4D">🔑</text>

      <rect x="248" y="140" width="44" height="30" rx="6" fill="#fff" stroke="#E6EAF0" strokeWidth="1.5" />
      <text x="270" y="160" fontSize="16" textAnchor="middle" fill="#172B4D">📚</text>

      <rect x="38" y="240" width="44" height="30" rx="6" fill="#fff" stroke="#E6EAF0" strokeWidth="1.5" />
      <text x="60" y="260" fontSize="16" textAnchor="middle" fill="#172B4D">🎧</text>

      <rect x="244" y="234" width="44" height="30" rx="6" fill="#fff" stroke="#E6EAF0" strokeWidth="1.5" />
      <text x="266" y="254" fontSize="16" textAnchor="middle" fill="#172B4D">👜</text>
    </svg>
  );
}
