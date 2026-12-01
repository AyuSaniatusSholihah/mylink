import React from 'react';

// Bold, instantly recognizable kawaii/iconic illustrations for every service & project
export function CuteIllustration({ type, className = '' }) {
  const stroke = '#2f241e';

  switch (type) {
    case 'laptop':
      return (
        <svg className={className} viewBox="0 0 140 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Laptop screen */}
          <rect x="24" y="12" width="92" height="58" rx="9" fill="#3a322d" stroke={stroke} strokeWidth="2.5" />
          <rect x="30" y="18" width="80" height="46" rx="5" fill="#e8f3ea" />
          {/* Screen UI / Price tag */}
          <rect x="37" y="24" width="66" height="16" rx="4" fill="#4f8a65" />
          <text x="70" y="35" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#ffffff" fontFamily="Nunito, sans-serif">
            15K / JAM
          </text>
          <rect x="42" y="45" width="56" height="12" rx="4" fill="#ffffff" stroke="#8bb08e" strokeWidth="1.5" />
          <text x="70" y="53.5" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#3b6e4e" fontFamily="Nunito, sans-serif">
            200K / HARI
          </text>
          {/* Laptop base */}
          <path d="M12 72H128L121 85C120 87 118 88 115 88H25C22 88 20 87 19 85L12 72Z" fill="#f2e6da" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="55" y="76" width="30" height="5" rx="2.5" fill="#bfa997" />
          {/* Cute sparkle */}
          <path d="M123 14L125 9L127 14L132 16L127 18L125 23L123 18L118 16L123 14Z" fill="#f5b841" />
        </svg>
      );

    case 'shield': // Turnitin similarity % report
      return (
        <svg className={className} viewBox="0 0 140 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Paper report */}
          <rect x="26" y="10" width="72" height="80" rx="8" fill="#ffffff" stroke={stroke} strokeWidth="2.5" />
          {/* Turnitin red-blue top header */}
          <path d="M26 18C26 13.6 29.6 10 34 10H90C94.4 10 98 13.6 98 18V27H26V18Z" fill="#1b75bc" stroke={stroke} strokeWidth="2.3" />
          <text x="62" y="21.5" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#ffffff" fontFamily="Nunito, sans-serif">
            TURNITIN
          </text>
          {/* Highlighted lines */}
          <rect x="34" y="35" width="44" height="5" rx="2.5" fill="#ffd6d6" />
          <rect x="34" y="44" width="52" height="5" rx="2.5" fill="#e5eef6" />
          <rect x="34" y="53" width="38" height="5" rx="2.5" fill="#d7f2e3" />
          <rect x="34" y="62" width="48" height="5" rx="2.5" fill="#e5eef6" />
          {/* Similarity % badge */}
          <rect x="74" y="34" width="44" height="30" rx="8" fill="#16a34a" stroke={stroke} strokeWidth="2.3" />
          <text x="96" y="51" textAnchor="middle" fontSize="13" fontWeight="900" fill="#ffffff" fontFamily="Nunito, sans-serif">
            12%
          </text>
          <text x="96" y="60" textAnchor="middle" fontSize="5.8" fontWeight="800" fill="#dcfce7" fontFamily="Nunito, sans-serif">
            NO REPO
          </text>
          {/* Magnifier */}
          <circle cx="98" cy="74" r="11" fill="#ffffff" stroke={stroke} strokeWidth="2.5" />
          <path d="M93.5 74L96.5 77L103 70.5" stroke="#16a34a" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M106 82L115 91" stroke={stroke} strokeWidth="4.5" strokeLinecap="round" />
        </svg>
      );

    case 'doc': // Rapikan dokumen DOCX
      return (
        <svg className={className} viewBox="0 0 140 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Messy back sheet */}
          <rect x="22" y="18" width="54" height="66" rx="7" fill="#f3e7dc" stroke={stroke} strokeWidth="2" transform="rotate(-8 49 51)" />
          {/* Clean front DOCX sheet */}
          <rect x="44" y="11" width="64" height="78" rx="8" fill="#ffffff" stroke={stroke} strokeWidth="2.5" />
          <rect x="52" y="19" width="32" height="13" rx="4" fill="#2b579a" />
          <text x="68" y="28.5" textAnchor="middle" fontSize="8" fontWeight="900" fill="#ffffff" fontFamily="Nunito, sans-serif">
            DOCX
          </text>
          {/* Neat justified bars */}
          <rect x="52" y="39" width="48" height="4.5" rx="2" fill="#4f8a65" />
          <rect x="52" y="47" width="48" height="4" rx="2" fill="#cbd5e1" />
          <rect x="52" y="54" width="48" height="4" rx="2" fill="#cbd5e1" />
          <rect x="52" y="61" width="34" height="4" rx="2" fill="#cbd5e1" />
          {/* Check badge */}
          <circle cx="104" cy="76" r="13" fill="#4f8a65" stroke={stroke} strokeWidth="2.3" />
          <path d="M98 76L102 80L110 72" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          {/* Sparkles */}
          <path d="M23 22L25 17L27 22L32 24L27 26L25 31L23 26L18 24L23 22Z" fill="#f5b841" />
        </svg>
      );

    case 'pages': // Nomor halaman i, ii & 1, 2
      return (
        <svg className={className} viewBox="0 0 140 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Page i */}
          <rect x="20" y="16" width="48" height="66" rx="7" fill="#f8f4ee" stroke={stroke} strokeWidth="2.3" />
          <rect x="28" y="26" width="32" height="4" rx="2" fill="#d4c5b5" />
          <rect x="28" y="34" width="26" height="4" rx="2" fill="#d4c5b5" />
          <rect x="35" y="65" width="18" height="12" rx="4" fill="#d97757" stroke={stroke} strokeWidth="1.8" />
          <text x="44" y="74" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#ffffff" fontFamily="Nunito, sans-serif">
            ii
          </text>
          {/* Page 1 */}
          <rect x="64" y="12" width="54" height="72" rx="8" fill="#ffffff" stroke={stroke} strokeWidth="2.5" />
          <rect x="94" y="17" width="18" height="13" rx="4" fill="#5e8d85" stroke={stroke} strokeWidth="1.8" />
          <text x="103" y="26.5" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#ffffff" fontFamily="Nunito, sans-serif">
            1
          </text>
          <rect x="72" y="36" width="38" height="5" rx="2.5" fill="#5a4a42" />
          <rect x="72" y="45" width="38" height="4" rx="2" fill="#cbd5e1" />
          <rect x="72" y="53" width="30" height="4" rx="2" fill="#cbd5e1" />
          <rect x="82" y="69" width="18" height="10" rx="4" fill="#f5b841" stroke={stroke} strokeWidth="1.8" />
          <text x="91" y="76.5" textAnchor="middle" fontSize="7.5" fontWeight="900" fill={stroke} fontFamily="Nunito, sans-serif">
            2
          </text>
        </svg>
      );

    case 'book': // Daftar Pustaka APA / IEEE / Mendeley
      return (
        <svg className={className} viewBox="0 0 140 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Bottom book */}
          <rect x="20" y="64" width="96" height="22" rx="6" fill="#5e8d85" stroke={stroke} strokeWidth="2.5" />
          <text x="68" y="78" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#ffffff" fontFamily="Nunito, sans-serif">
            MENDELEY • ZOTERO
          </text>
          {/* Middle book */}
          <rect x="26" y="41" width="84" height="22" rx="6" fill="#d97757" stroke={stroke} strokeWidth="2.5" />
          <text x="68" y="55" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#ffffff" fontFamily="Nunito, sans-serif">
            IEEE STYLE [1]
          </text>
          {/* Top book */}
          <rect x="32" y="18" width="72" height="22" rx="6" fill="#fff3d6" stroke={stroke} strokeWidth="2.5" />
          <text x="68" y="32" textAnchor="middle" fontSize="8.5" fontWeight="900" fill={stroke} fontFamily="Nunito, sans-serif">
            APA 7th (2024)
          </text>
          {/* Citation sparkle */}
          <circle cx="112" cy="24" r="11" fill="#b91c1c" stroke={stroke} strokeWidth="2.2" />
          <text x="112" y="28" textAnchor="middle" fontSize="11" fontWeight="900" fill="#ffffff" fontFamily="Georgia, serif">
            “ ”
          </text>
        </svg>
      );

    case 'mail': // Buat Surat & sejenisnya
      return (
        <svg className={className} viewBox="0 0 140 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Letter sheet sticking out */}
          <rect x="32" y="11" width="76" height="58" rx="7" fill="#ffffff" stroke={stroke} strokeWidth="2.4" />
          <rect x="42" y="18" width="40" height="11" rx="3.5" fill="#b37369" />
          <text x="62" y="26" textAnchor="middle" fontSize="7.5" fontWeight="900" fill="#ffffff" fontFamily="Nunito, sans-serif">
            SURAT
          </text>
          <rect x="42" y="34" width="56" height="4" rx="2" fill="#cbd5e1" />
          <rect x="42" y="42" width="46" height="4" rx="2" fill="#cbd5e1" />
          {/* Envelope pocket */}
          <path d="M22 44H118V82C118 85.3 115.3 88 112 88H28C24.7 88 22 85.3 22 82V44Z" fill="#f7e4d6" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M23 45L70 71L117 45" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          {/* Wax seal */}
          <circle cx="70" cy="69" r="10" fill="#cf6a60" stroke={stroke} strokeWidth="2.2" />
          <path d="M70 65.5L71.5 68L74.2 68.4L72.2 70.3L72.7 73L70 71.6L67.3 73L67.8 70.3L65.8 68.4L68.5 68L70 65.5Z" fill="#fffaf5" />
        </svg>
      );

    case 'guide': // Buku Panduan
      return (
        <svg className={className} viewBox="0 0 140 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Back pages */}
          <rect x="34" y="13" width="74" height="76" rx="8" fill="#f2ebe1" stroke={stroke} strokeWidth="2.3" />
          {/* Cover */}
          <rect x="28" y="13" width="70" height="76" rx="8" fill="#4f8a65" stroke={stroke} strokeWidth="2.5" />
          <rect x="28" y="13" width="11" height="76" rx="4" fill="#3a6b4c" stroke={stroke} strokeWidth="2.2" />
          {/* Title plaque */}
          <rect x="45" y="23" width="46" height="24" rx="5" fill="#fffaf5" stroke={stroke} strokeWidth="2" />
          <text x="68" y="33.5" textAnchor="middle" fontSize="7.5" fontWeight="900" fill={stroke} fontFamily="Nunito, sans-serif">
            BUKU
          </text>
          <text x="68" y="42.5" textAnchor="middle" fontSize="7.5" fontWeight="900" fill="#4f8a65" fontFamily="Nunito, sans-serif">
            PANDUAN
          </text>
          {/* Bookmark ribbon */}
          <path d="M82 88V64H92V88L87 83L82 88Z" fill="#f5b841" stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
          {/* Star icon */}
          <circle cx="62" cy="66" r="10" fill="#d9ead3" stroke={stroke} strokeWidth="2" />
          <path d="M62 60L63.8 63.8L68 64.4L65 67.3L65.7 71.5L62 69.5L58.3 71.5L59 67.3L56 64.4L60.2 63.8L62 60Z" fill="#f5b841" stroke={stroke} strokeWidth="1.2" />
        </svg>
      );

    case 'proposal': // Proposal Sponsor
      return (
        <svg className={className} viewBox="0 0 140 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Document */}
          <rect x="24" y="11" width="76" height="78" rx="8" fill="#ffffff" stroke={stroke} strokeWidth="2.5" />
          <path d="M24 19C24 14.6 27.6 11 32 11H92C96.4 11 100 14.6 100 19V32H24V19Z" fill="#c97b4b" stroke={stroke} strokeWidth="2.3" />
          <text x="62" y="24.5" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#ffffff" fontFamily="Nunito, sans-serif">
            PROPOSAL
          </text>
          <rect x="34" y="39" width="56" height="12" rx="4" fill="#fff3d6" stroke="#e5b869" strokeWidth="1.6" />
          <text x="62" y="47.5" textAnchor="middle" fontSize="7.5" fontWeight="900" fill="#9a5b25" fontFamily="Nunito, sans-serif">
            SPONSORSHIP
          </text>
          <rect x="34" y="57" width="44" height="4.5" rx="2" fill="#cbd5e1" />
          <rect x="34" y="65" width="36" height="4.5" rx="2" fill="#cbd5e1" />
          <rect x="34" y="73" width="48" height="4.5" rx="2" fill="#cbd5e1" />
          {/* Golden coin/badge */}
          <circle cx="104" cy="69" r="15" fill="#f5b841" stroke={stroke} strokeWidth="2.4" />
          <text x="104" y="73" textAnchor="middle" fontSize="11" fontWeight="900" fill={stroke} fontFamily="Nunito, sans-serif">
            Rp
          </text>
        </svg>
      );

    case 'figma': // Design in Figma
      return (
        <svg className={className} viewBox="0 0 140 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Artboard frame */}
          <rect x="20" y="12" width="100" height="76" rx="10" fill="#2b2730" stroke={stroke} strokeWidth="2.5" />
          <text x="32" y="25" fontSize="7" fontWeight="800" fill="#9ca3af" fontFamily="Nunito, sans-serif">
            # Figma Frame
          </text>
          {/* Official Figma 5-shape icon */}
          <path d="M40 39C40 34.6 43.6 31 48 31H56V47H48C43.6 47 40 43.4 40 39Z" fill="#f24e1e" />
          <path d="M56 31H64C68.4 31 72 34.6 72 39C72 43.4 68.4 47 64 47H56V31Z" fill="#ff7262" />
          <path d="M40 55C40 50.6 43.6 47 48 47H56V63H48C43.6 63 40 59.4 40 55Z" fill="#a259ff" />
          <circle cx="64" cy="55" r="8" fill="#1abcfe" />
          <path d="M40 71C40 66.6 43.6 63 48 63H56V71C56 75.4 52.4 79 48 79C43.6 79 40 75.4 40 71Z" fill="#0acf83" />
          {/* UI preview card next to logo */}
          <rect x="80" y="34" width="31" height="42" rx="5" fill="#ffffff" />
          <rect x="84" y="39" width="23" height="10" rx="3" fill="#a259ff" />
          <rect x="84" y="53" width="23" height="5" rx="2" fill="#e2e8f0" />
          <rect x="84" y="61" width="16" height="5" rx="2" fill="#e2e8f0" />
          {/* Cursor */}
          <path d="M101 66L113 71L107 74L104 80L101 66Z" fill="#1abcfe" stroke="#ffffff" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );

    case 'web': // Web Design </>
      return (
        <svg className={className} viewBox="0 0 140 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="18" y="13" width="104" height="74" rx="10" fill="#ffffff" stroke={stroke} strokeWidth="2.5" />
          {/* Browser top bar */}
          <path d="M18 23C18 17.5 22.5 13 28 13H112C117.5 13 122 17.5 122 23V30H18V23Z" fill="#3a6b63" stroke={stroke} strokeWidth="2.3" />
          <circle cx="29" cy="21.5" r="2.8" fill="#f87171" />
          <circle cx="38" cy="21.5" r="2.8" fill="#fbbf24" />
          <circle cx="47" cy="21.5" r="2.8" fill="#34d399" />
          <rect x="57" y="17.5" width="54" height="8" rx="4" fill="rgba(255,255,255,0.22)" />
          {/* Hero layout blocks */}
          <rect x="26" y="37" width="48" height="22" rx="5" fill="#d9ead3" stroke="#648c6b" strokeWidth="1.5" />
          <text x="50" y="51" textAnchor="middle" fontSize="11" fontWeight="900" fill="#2f5738" fontFamily="monospace">
            &lt;/&gt;
          </text>
          <rect x="80" y="37" width="34" height="9" rx="3" fill="#f0a896" />
          <rect x="80" y="50" width="26" height="9" rx="3" fill="#cbd5e1" />
          <rect x="26" y="65" width="26" height="14" rx="4" fill="#f5ede2" stroke="#d4c0ae" strokeWidth="1.4" />
          <rect x="57" y="65" width="26" height="14" rx="4" fill="#f5ede2" stroke="#d4c0ae" strokeWidth="1.4" />
          <rect x="88" y="65" width="26" height="14" rx="4" fill="#5e8d85" />
        </svg>
      );

    case 'gift': // Kartu Ucapan Ulang Tahun HBD!
    default:
      return (
        <svg className={className} viewBox="0 0 140 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Card background */}
          <rect x="22" y="12" width="96" height="76" rx="11" fill="#fff5f3" stroke={stroke} strokeWidth="2.5" />
          {/* Bunting / HBD Banner */}
          <rect x="34" y="19" width="72" height="18" rx="5" fill="#e06c65" stroke={stroke} strokeWidth="2" />
          <text x="70" y="31.5" textAnchor="middle" fontSize="10" fontWeight="900" fill="#ffffff" fontFamily="Nunito, sans-serif">
            HAPPY BDAY!
          </text>
          {/* Candle */}
          <rect x="67" y="41" width="6" height="11" rx="2" fill="#f5b841" stroke={stroke} strokeWidth="1.6" />
          <path d="M70 36C70 36 73 39 71.8 41C71 42 69 42 68.2 41C67 39 70 36 70 36Z" fill="#f97316" />
          {/* Cake */}
          <rect x="44" y="52" width="52" height="26" rx="7" fill="#fbd2cc" stroke={stroke} strokeWidth="2.3" />
          <path d="M45 59Q53 64 61 59Q70 64 79 59Q87 64 95 59" stroke="#e06c65" strokeWidth="3" strokeLinecap="round" fill="none" />
          {/* Confetti */}
          <circle cx="33" cy="50" r="3" fill="#f5b841" />
          <circle cx="107" cy="48" r="3" fill="#5e8d85" />
          <circle cx="34" cy="74" r="2.5" fill="#e06c65" />
          <circle cx="106" cy="74" r="2.5" fill="#f5b841" />
        </svg>
      );
  }
}
