import React from 'react';

// Cute kawaii pastel sticker illustrations for Open Jasa & My Projek
export function CuteIllustration({ type, className = '' }) {
  const stroke = '#5a4a42';

  switch (type) {
    case 'laptop':
      return (
        <svg className={className} viewBox="0 0 120 96" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Soft cloud/blob backdrop */}
          <ellipse cx="60" cy="52" rx="46" ry="34" fill="rgba(255,255,255,0.45)" />
          {/* Sparkles */}
          <path d="M18 24L20 18L22 24L28 26L22 28L20 34L18 28L12 26L18 24Z" fill="#f5d06a" />
          <path d="M98 20L99.5 16L101 20L105 21.5L101 23L99.5 27L98 23L94 21.5L98 20Z" fill="#f5d06a" />
          <circle cx="102" cy="40" r="3" fill="#f3a6a0" opacity="0.8" />
          {/* Laptop screen */}
          <rect x="26" y="20" width="68" height="44" rx="8" fill="#fffaf5" stroke={stroke} strokeWidth="2.5" />
          <rect x="31" y="25" width="58" height="34" rx="5" fill="#d9ead3" stroke={stroke} strokeWidth="1.8" />
          {/* Kawaii face on screen */}
          <circle cx="49" cy="40" r="2.6" fill={stroke} />
          <circle cx="71" cy="40" r="2.6" fill={stroke} />
          <circle cx="48" cy="39" r="0.9" fill="#ffffff" />
          <circle cx="70" cy="39" r="0.9" fill="#ffffff" />
          <ellipse cx="44" cy="44" rx="3.2" ry="1.8" fill="#f3a6a0" />
          <ellipse cx="76" cy="44" rx="3.2" ry="1.8" fill="#f3a6a0" />
          <path d="M56 44Q60 48 64 44" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
          {/* Floating tiny heart */}
          <path d="M60 32C58.5 30 56 30.5 56 32.5C56 34.5 60 37 60 37C60 37 64 34.5 64 32.5C64 30.5 61.5 30 60 32Z" fill="#e88d85" />
          {/* Laptop keyboard base */}
          <path d="M16 65H104L98 76C97 77.5 95.5 78 93.5 78H26.5C24.5 78 23 77.5 22 76L16 65Z" fill="#f5e6d8" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="49" y="69" width="22" height="4" rx="2" fill="#d4c0ae" />
        </svg>
      );

    case 'shield': // Turnitin cute magnifying glass + smiling paper
      return (
        <svg className={className} viewBox="0 0 120 96" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="60" cy="50" rx="44" ry="34" fill="rgba(255,255,255,0.45)" />
          <path d="M22 24L23.5 20L25 24L29 25.5L25 27L23.5 31L22 27L18 25.5L22 24Z" fill="#f5d06a" />
          {/* Document */}
          <rect x="33" y="16" width="48" height="62" rx="9" fill="#fffaf5" stroke={stroke} strokeWidth="2.5" />
          <line x1="42" y1="29" x2="72" y2="29" stroke="#b5c9a8" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="42" y1="37" x2="66" y2="37" stroke="#e4d6c7" strokeWidth="3.5" strokeLinecap="round" />
          {/* Cute face */}
          <circle cx="49" cy="50" r="2.4" fill={stroke} />
          <circle cx="65" cy="50" r="2.4" fill={stroke} />
          <ellipse cx="45" cy="54" rx="3" ry="1.6" fill="#f3a6a0" />
          <ellipse cx="69" cy="54" rx="3" ry="1.6" fill="#f3a6a0" />
          <path d="M54 54Q57 57.5 60 54" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
          {/* Cute magnifying glass with check */}
          <circle cx="78" cy="56" r="15" fill="#dff0ea" stroke={stroke} strokeWidth="2.5" />
          <path d="M72 56L76 60L85 51" stroke="#4d8b74" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M89 67L98 76" stroke={stroke} strokeWidth="4.5" strokeLinecap="round" />
          <path d="M89 67L98 76" stroke="#d4a94a" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'doc': // Rapikan dokumen cute ribbon sheet
      return (
        <svg className={className} viewBox="0 0 120 96" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="60" cy="50" rx="44" ry="34" fill="rgba(255,255,255,0.45)" />
          <rect x="34" y="18" width="50" height="62" rx="9" fill="#fffaf5" stroke={stroke} strokeWidth="2.5" />
          {/* Cute bow on top */}
          <ellipse cx="52" cy="18" rx="8" ry="5" transform="rotate(-15 52 18)" fill="#f3a6a0" stroke={stroke} strokeWidth="2" />
          <ellipse cx="66" cy="18" rx="8" ry="5" transform="rotate(15 66 18)" fill="#f3a6a0" stroke={stroke} strokeWidth="2" />
          <circle cx="59" cy="18" r="3.5" fill="#e88d85" stroke={stroke} strokeWidth="2" />
          {/* Neat lines */}
          <line x1="43" y1="33" x2="75" y2="33" stroke="#d4a94a" strokeWidth="3" strokeLinecap="round" />
          <line x1="43" y1="41" x2="75" y2="41" stroke="#b5c9a8" strokeWidth="3" strokeLinecap="round" />
          {/* Cute face */}
          <circle cx="51" cy="54" r="2.3" fill={stroke} />
          <circle cx="67" cy="54" r="2.3" fill={stroke} />
          <ellipse cx="47" cy="58" rx="2.8" ry="1.5" fill="#f3a6a0" />
          <ellipse cx="71" cy="58" rx="2.8" ry="1.5" fill="#f3a6a0" />
          <path d="M56 58Q59 61 62 58" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
          {/* Sparkle */}
          <path d="M92 28L94 23L96 28L101 30L96 32L94 37L92 32L87 30L92 28Z" fill="#f5d06a" />
          <path d="M23 58L24.5 54L26 58L30 59.5L26 61L24.5 65L23 61L19 59.5L23 58Z" fill="#f5d06a" />
        </svg>
      );

    case 'pages': // Nomor halaman
      return (
        <svg className={className} viewBox="0 0 120 96" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="60" cy="50" rx="44" ry="34" fill="rgba(255,255,255,0.45)" />
          {/* Back page */}
          <rect x="40" y="16" width="46" height="58" rx="8" fill="#e9efe4" stroke={stroke} strokeWidth="2.2" transform="rotate(6 63 45)" />
          {/* Front page */}
          <rect x="31" y="20" width="48" height="58" rx="8" fill="#fffaf5" stroke={stroke} strokeWidth="2.5" />
          {/* Number tag */}
          <rect x="61" y="25" width="13" height="13" rx="4" fill="#f5d06a" stroke={stroke} strokeWidth="1.8" />
          <text x="67.5" y="34.5" textAnchor="middle" fontSize="9" fontWeight="800" fill={stroke}>1</text>
          {/* Cute face */}
          <circle cx="47" cy="48" r="2.3" fill={stroke} />
          <circle cx="62" cy="48" r="2.3" fill={stroke} />
          <ellipse cx="43" cy="52" rx="2.8" ry="1.5" fill="#f3a6a0" />
          <ellipse cx="66" cy="52" rx="2.8" ry="1.5" fill="#f3a6a0" />
          <path d="M51 52Q54.5 55.5 58 52" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
          {/* Page footer badge */}
          <rect x="46" y="65" width="18" height="8" rx="4" fill="#b5c9a8" />
          <text x="55" y="71.5" textAnchor="middle" fontSize="6.5" fontWeight="800" fill="#ffffff">i • ii</text>
        </svg>
      );

    case 'book': // Daftar pustaka cute stacked books
      return (
        <svg className={className} viewBox="0 0 120 96" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="60" cy="52" rx="46" ry="34" fill="rgba(255,255,255,0.45)" />
          {/* Bottom book */}
          <rect x="24" y="56" width="72" height="19" rx="6" fill="#d9ead3" stroke={stroke} strokeWidth="2.4" />
          <rect x="30" y="60" width="10" height="11" rx="2" fill="#86ab89" />
          {/* Middle book */}
          <rect x="28" y="39" width="64" height="18" rx="6" fill="#f8dcd6" stroke={stroke} strokeWidth="2.4" />
          {/* Top book */}
          <rect x="32" y="21" width="56" height="19" rx="6" fill="#fff3d6" stroke={stroke} strokeWidth="2.4" />
          {/* Cute face on top book */}
          <circle cx="52" cy="30" r="2.1" fill={stroke} />
          <circle cx="68" cy="30" r="2.1" fill={stroke} />
          <ellipse cx="48" cy="33" rx="2.4" ry="1.3" fill="#f3a6a0" />
          <ellipse cx="72" cy="33" rx="2.4" ry="1.3" fill="#f3a6a0" />
          <path d="M57 33Q60 35.5 63 33" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
          {/* Little flower on top */}
          <circle cx="80" cy="17" r="4" fill="#f3a6a0" stroke={stroke} strokeWidth="1.6" />
          <circle cx="86" cy="20" r="4" fill="#f3a6a0" stroke={stroke} strokeWidth="1.6" />
          <circle cx="82" cy="20" r="2.5" fill="#f5d06a" />
          <path d="M20 34L22 29L24 34L29 36L24 38L22 43L20 38L15 36L20 34Z" fill="#f5d06a" />
        </svg>
      );

    case 'mail': // Buat surat cute love letter
      return (
        <svg className={className} viewBox="0 0 120 96" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="60" cy="52" rx="45" ry="33" fill="rgba(255,255,255,0.45)" />
          {/* Envelope body */}
          <rect x="24" y="28" width="72" height="46" rx="10" fill="#fffaf5" stroke={stroke} strokeWidth="2.5" />
          <path d="M25 31L60 54L95 31" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          {/* Heart wax seal */}
          <circle cx="60" cy="52" r="9" fill="#f3a6a0" stroke={stroke} strokeWidth="2" />
          <path d="M60 49.5C58.8 48 56.5 48.5 56.5 50.5C56.5 52.5 60 55 60 55C60 55 63.5 52.5 63.5 50.5C63.5 48.5 61.2 48 60 49.5Z" fill="#fffaf5" />
          {/* Cute eyes on envelope */}
          <circle cx="43" cy="60" r="2.2" fill={stroke} />
          <circle cx="77" cy="60" r="2.2" fill={stroke} />
          <ellipse cx="39" cy="63.5" rx="2.6" ry="1.4" fill="#f3a6a0" />
          <ellipse cx="81" cy="63.5" rx="2.6" ry="1.4" fill="#f3a6a0" />
          {/* Sparkles */}
          <path d="M96 22L97.5 18L99 22L103 23.5L99 25L97.5 29L96 25L92 23.5L96 22Z" fill="#f5d06a" />
          <path d="M20 22L21.5 18L23 22L27 23.5L23 25L21.5 29L20 25L16 23.5L20 22Z" fill="#f5d06a" />
        </svg>
      );

    case 'guide': // Buku panduan cute open book
      return (
        <svg className={className} viewBox="0 0 120 96" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="60" cy="52" rx="46" ry="34" fill="rgba(255,255,255,0.45)" />
          {/* Cover */}
          <rect x="20" y="25" width="80" height="50" rx="8" fill="#a8c3a0" stroke={stroke} strokeWidth="2.5" />
          {/* Left & Right pages */}
          <path d="M25 27H58C59.5 27 60 28 60 30V71C56 68 35 69 25 70V27Z" fill="#fffaf5" stroke={stroke} strokeWidth="2" />
          <path d="M95 27H62C60.5 27 60 28 60 30V71C64 68 85 69 95 70V27Z" fill="#fffaf5" stroke={stroke} strokeWidth="2" />
          {/* Cute face left page */}
          <circle cx="37" cy="45" r="2" fill={stroke} />
          <circle cx="49" cy="45" r="2" fill={stroke} />
          <ellipse cx="34" cy="48.5" rx="2.3" ry="1.2" fill="#f3a6a0" />
          <ellipse cx="52" cy="48.5" rx="2.3" ry="1.2" fill="#f3a6a0" />
          <path d="M41 48.5Q43 51 45 48.5" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
          {/* Star & lines right page */}
          <path d="M77 35L79 40L84 40.5L80 44L81 49L77 46.5L73 49L74 44L70 40.5L75 40L77 35Z" fill="#f5d06a" stroke={stroke} strokeWidth="1.5" />
          <line x1="67" y1="56" x2="88" y2="56" stroke="#b5c9a8" strokeWidth="3" strokeLinecap="round" />
          <line x1="67" y1="62" x2="83" y2="62" stroke="#dfd3c6" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'proposal': // Proposal sponsor cute folder + golden pen
      return (
        <svg className={className} viewBox="0 0 120 96" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="60" cy="52" rx="45" ry="34" fill="rgba(255,255,255,0.45)" />
          <rect x="28" y="20" width="56" height="58" rx="9" fill="#ffe9d6" stroke={stroke} strokeWidth="2.5" />
          <rect x="36" y="28" width="40" height="12" rx="4" fill="#fffaf5" stroke={stroke} strokeWidth="1.8" />
          {/* Star sticker */}
          <circle cx="56" cy="54" r="13" fill="#fffaf5" stroke={stroke} strokeWidth="2" />
          <circle cx="51" cy="53" r="2" fill={stroke} />
          <circle cx="61" cy="53" r="2" fill={stroke} />
          <ellipse cx="48" cy="56.5" rx="2.3" ry="1.2" fill="#f3a6a0" />
          <ellipse cx="64" cy="56.5" rx="2.3" ry="1.2" fill="#f3a6a0" />
          <path d="M54 56.5Q56 59 58 56.5" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
          {/* Cute pen */}
          <g transform="rotate(22 92 46)">
            <rect x="86" y="26" width="10" height="36" rx="4" fill="#f5d06a" stroke={stroke} strokeWidth="2.2" />
            <path d="M86 58L91 68L96 58Z" fill="#fffaf5" stroke={stroke} strokeWidth="2" />
          </g>
        </svg>
      );

    case 'figma': // Design in Figma cute palette + kawaii shapes
      return (
        <svg className={className} viewBox="0 0 120 96" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="60" cy="50" rx="45" ry="34" fill="rgba(255,255,255,0.45)" />
          {/* Cute Figma blocks */}
          <path d="M40 24C40 19.6 43.6 16 48 16H58V32H48C43.6 32 40 28.4 40 24Z" fill="#f3a6a0" stroke={stroke} strokeWidth="2.3" />
          <path d="M58 16H68C72.4 16 76 19.6 76 24C76 28.4 72.4 32 68 32H58V16Z" fill="#ffd2a6" stroke={stroke} strokeWidth="2.3" />
          <path d="M40 40C40 35.6 43.6 32 48 32H58V48H48C43.6 48 40 44.4 40 40Z" fill="#c7b8ea" stroke={stroke} strokeWidth="2.3" />
          <circle cx="67" cy="40" r="8" fill="#8fd3c8" stroke={stroke} strokeWidth="2.3" />
          <path d="M40 56C40 51.6 43.6 48 48 48H58V58C58 62.4 54.4 66 50 66C44.5 66 40 61.5 40 56Z" fill="#b5e0b8" stroke={stroke} strokeWidth="2.3" />
          {/* Kawaii face on purple/center */}
          <circle cx="46.5" cy="39" r="1.7" fill={stroke} />
          <circle cx="53" cy="39" r="1.7" fill={stroke} />
          <path d="M48.5 42Q50 43.8 51.5 42" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
          {/* Magic sparkle wand */}
          <path d="M77 66L92 51" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" />
          <path d="M92 45L94 50L99 52L94 54L92 59L90 54L85 52L90 50L92 45Z" fill="#f5d06a" stroke={stroke} strokeWidth="1.5" />
        </svg>
      );

    case 'web': // Web Design cute browser window
      return (
        <svg className={className} viewBox="0 0 120 96" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="60" cy="50" rx="46" ry="34" fill="rgba(255,255,255,0.45)" />
          <rect x="22" y="20" width="76" height="54" rx="11" fill="#fffaf5" stroke={stroke} strokeWidth="2.5" />
          <path d="M22 31C22 24.9 26.9 20 33 20H87C93.1 20 98 24.9 98 31V34H22V31Z" fill="#b5c9a8" stroke={stroke} strokeWidth="2.3" />
          <circle cx="32" cy="27" r="2.2" fill="#f3a6a0" />
          <circle cx="40" cy="27" r="2.2" fill="#f5d06a" />
          <circle cx="48" cy="27" r="2.2" fill="#ffffff" />
          {/* Kawaii face inside webpage */}
          <circle cx="49" cy="50" r="2.5" fill={stroke} />
          <circle cx="71" cy="50" r="2.5" fill={stroke} />
          <ellipse cx="44" cy="54.5" rx="3" ry="1.6" fill="#f3a6a0" />
          <ellipse cx="76" cy="54.5" rx="3" ry="1.6" fill="#f3a6a0" />
          <path d="M56 54.5Q60 58 64 54.5" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
          {/* Cute floating heart */}
          <path d="M88 41C86.5 39 84 39.5 84 41.5C84 43.5 88 46 88 46C88 46 92 43.5 92 41.5C92 39.5 89.5 39 88 41Z" fill="#f3a6a0" />
          <path d="M18 42L19.5 38L21 42L25 43.5L21 45L19.5 49L18 45L14 43.5L18 42Z" fill="#f5d06a" />
        </svg>
      );

    case 'gift': // Kartu Ucapan Ulang Tahun cute birthday cake + card
    default:
      return (
        <svg className={className} viewBox="0 0 120 96" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="60" cy="52" rx="46" ry="34" fill="rgba(255,255,255,0.45)" />
          {/* Confetti */}
          <circle cx="26" cy="28" r="3" fill="#f5d06a" />
          <circle cx="94" cy="30" r="3" fill="#8fd3c8" />
          <path d="M22 52L24 47L26 52L31 54L26 56L24 61L22 56L17 54L22 52Z" fill="#f5d06a" />
          <path d="M95 52L96.5 48L98 52L102 53.5L98 55L96.5 59L95 55L91 53.5L95 52Z" fill="#f3a6a0" />
          {/* Candle */}
          <rect x="57" y="18" width="6" height="14" rx="3" fill="#fff3d6" stroke={stroke} strokeWidth="2" />
          <path d="M60 10C60 10 64 14 62.5 17C61.5 18.5 58.5 18.5 57.5 17C56 14 60 10 60 10Z" fill="#f5b841" />
          {/* Cake top */}
          <rect x="36" y="32" width="48" height="18" rx="8" fill="#fbd2cc" stroke={stroke} strokeWidth="2.4" />
          {/* Cake bottom */}
          <rect x="28" y="48" width="64" height="28" rx="9" fill="#fffaf5" stroke={stroke} strokeWidth="2.5" />
          {/* Frosting wave */}
          <path d="M29 53Q38 59 46 53Q53 59 60 53Q67 59 74 53Q82 59 91 53" stroke="#f3a6a0" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          {/* Cute face */}
          <circle cx="49" cy="64" r="2.4" fill={stroke} />
          <circle cx="71" cy="64" r="2.4" fill={stroke} />
          <ellipse cx="44" cy="67.5" rx="2.8" ry="1.5" fill="#f3a6a0" />
          <ellipse cx="76" cy="67.5" rx="2.8" ry="1.5" fill="#f3a6a0" />
          <path d="M56 67Q60 70.5 64 67" stroke={stroke} strokeWidth="2.1" strokeLinecap="round" />
        </svg>
      );
  }
}
