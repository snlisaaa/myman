"use client";

import { useState } from "react";

interface WishTag {
  id: string;
  label: string;
  title: string;
  message: string;
  cx: number; // relative SVG X coordinate
  cy: number; // relative SVG Y coordinate
  theme: string;
}

export default function WishTree() {
  const [activeTag, setActiveTag] = useState<WishTag | null>(null);

  const tags: WishTag[] = [
    {
      id: "strength",
      label: "Kekuatan",
      title: "Pilar Kekuatan",
      message: "Semoga kekuatan yang luar biasa selalu menemani setiap langkahmu. Di saat jalan terasa mendaki, aku selalu percaya pada ketangguhan, keberanian, dan kemampuanmu untuk tetap tegap berdiri menghadapi badai apa pun.",
      cx: 360,
      cy: 220,
      theme: "silver"
    },
    {
      id: "dreams",
      label: "Impian",
      title: "Cakrawala Impian",
      message: "Semoga semua langkah membawamu lebih dekat ke impian terbesarmu. Jangan pernah lelah menatap langit; duniamu begitu luas dan potensimu tanpa batas. Aku akan selalu ada di sini untuk menemanimu melangkah naik.",
      cx: 620,
      cy: 200,
      theme: "gold"
    },
    {
      id: "sincerity",
      label: "Ketulusan",
      title: "Hati yang Tulus",
      message: "Untuk pria dengan hati paling tulus yang kukenal. Kejujuran, kebaikan, dan ketulusanmu selalu menjadi inspirasi bagiku dan orang-orang di sekitarmu. Semoga kehangatan itu selalu terjaga dalam jiwamu.",
      cx: 480,
      cy: 160,
      theme: "white"
    },
    {
      id: "success",
      label: "Kesuksesan",
      title: "Buah Kerja Keras",
      message: "Semoga setiap dedikasi dan kerja kerasmu berbuah manis menjadi kesuksesan yang luar biasa. Kamu selalu memberikan yang terbaik dalam segala hal, dan kamu sangat layak mendapatkan setiap kemenangan di depan sana.",
      cx: 280,
      cy: 320,
      theme: "gold"
    },
    {
      id: "happiness",
      label: "Bahagia",
      title: "Kedamaian & Sukacita",
      message: "Semoga kebahagiaan yang mendalam dan kedamaian hati selalu memelukmu di setiap musim kehidupanmu. Baik saat kamu berjuang keras maupun saat beristirahat, semoga hatimu selalu menemukan alasan untuk tersenyum.",
      cx: 580,
      cy: 340,
      theme: "silver"
    }
  ];

  return (
    <div className="relative w-full max-w-5xl mx-auto flex flex-col items-center justify-center py-16 px-4">
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-navy-deep rounded-full blur-[120px] opacity-60 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-64 h-64 bg-gold-soft/10 rounded-full blur-[100px] opacity-40 pointer-events-none" />

      {/* Main Interactive Tree SVG */}
      <div className="relative w-full aspect-[4/3] max-h-[600px] drop-shadow-[0_0_50px_rgba(5,11,26,0.8)]">
        <svg
          viewBox="0 0 900 675"
          className="w-full h-full select-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Tree Trunk Gradients */}
            <linearGradient id="trunkGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#080c14" />
              <stop offset="50%" stopColor="#1a2333" />
              <stop offset="100%" stopColor="#05080f" />
            </linearGradient>

            {/* Glowing Moon Gradient */}
            <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(255, 255, 255, 0.2)" />
              <stop offset="30%" stopColor="rgba(223, 193, 93, 0.05)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0)" />
            </radialGradient>

            {/* Glowing Leaves Gradient */}
            <radialGradient id="leafGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#2e3f5f" stopOpacity="0.8" />
              <stop offset="70%" stopColor="#131d33" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#070c18" stopOpacity="0.2" />
            </radialGradient>

            {/* Golden Tag Gradient */}
            <linearGradient id="goldTagGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fff3d1" />
              <stop offset="50%" stopColor="#dfc15d" />
              <stop offset="100%" stopColor="#b3922e" />
            </linearGradient>

            {/* Silver Tag Gradient */}
            <linearGradient id="silverTagGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="50%" stopColor="#cbd5e1" />
              <stop offset="100%" stopColor="#64748b" />
            </linearGradient>

            {/* Lily Bulb White Glow */}
            <radialGradient id="lilyGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="40%" stopColor="#f3f4f6" />
              <stop offset="80%" stopColor="#cbd5e1" stopOpacity="0.5" />
              <stop offset="100%" stopColor="rgba(255, 255, 255, 0)" />
            </radialGradient>
          </defs>

          {/* Moonlight backdrop */}
          <circle cx="450" cy="220" r="180" fill="url(#moonGlow)" className="animate-pulse" />

          {/* Background subtle stars near tree */}
          <circle cx="210" cy="120" r="1.5" fill="#fff" className="animate-twinkle" style={{ animationDelay: "0.5s" }} />
          <circle cx="690" cy="90" r="1" fill="#fff" className="animate-twinkle" style={{ animationDelay: "1.2s" }} />
          <circle cx="350" cy="70" r="2" fill="#dfc15d" className="animate-twinkle" style={{ animationDelay: "0.2s" }} />
          <circle cx="560" cy="110" r="1.5" fill="#fff" className="animate-twinkle" style={{ animationDelay: "2s" }} />

          {/* SPIDER-MAN Silhouette Hanging Upside Down */}
          {/* Hangs from the upper-right branch at cx=550, cy=180 */}
          <g transform="translate(560, 185)" className="origin-top animate-swing">
            {/* The web line */}
            <line x1="0" y1="0" x2="0" y2="120" stroke="#f1f5f9" strokeWidth="0.8" strokeOpacity="0.75" />
            
            {/* Spidey silhouette hanging at y=120 */}
            <g transform="translate(-12, 120) scale(0.95)" className="cursor-pointer group">
              {/* Spider-Man upside-down silhouette */}
              {/* Body */}
              <path
                d="M12,0 C7,-2 3,2 3,8 C3,14 7,18 12,22 C17,18 21,14 21,8 C21,2 17,-2 12,0 Z"
                fill="#020617"
                stroke="#475569"
                strokeWidth="1.5"
              />
              {/* Upside down head */}
              <path
                d="M12,22 C7,22 5,26 5,31 C5,37 8,42 12,42 C16,42 19,37 19,31 C19,26 17,22 12,22 Z"
                fill="#020617"
                stroke="#475569"
                strokeWidth="1.5"
              />
              {/* Spidey eyes (glowing soft gold/white in the dark!) */}
              <path d="M9,33 C7,33 7,30 9,28 C10,29 11,31 9,33 Z" fill="#dfc15d" />
              <path d="M15,33 C17,33 17,30 15,28 C14,29 13,31 15,33 Z" fill="#dfc15d" />
              {/* Hanging legs folded (since upside down, legs attach to web above) */}
              <path d="M3,8 L12,-2 L21,8" fill="none" stroke="#020617" strokeWidth="3" strokeLinecap="round" />
              <path d="M6,6 L12,0 L18,6" fill="none" stroke="#475569" strokeWidth="1" strokeLinecap="round" />
              
              {/* Folded arms */}
              <path d="M6,16 C3,16 6,24 12,24 C18,24 21,16 18,16" fill="none" stroke="#020617" strokeWidth="2.5" />
              
              {/* Subtle hover tooltip */}
              <title>Your friendly neighborhood protector</title>
            </g>
          </g>

          {/* TREE STRUCTURE */}
          {/* Main Trunk */}
          <path
            d="M420,620 C425,500 370,440 370,360 C370,280 430,220 440,160 C445,220 470,260 490,320 C500,420 480,510 495,620 Z"
            fill="url(#trunkGrad)"
          />
          {/* Roots */}
          <path
            d="M420,620 C380,630 330,640 280,650 C330,625 380,620 410,615 Z"
            fill="#05080f"
          />
          <path
            d="M495,620 C540,635 600,645 660,650 C580,625 520,615 480,612 Z"
            fill="#05080f"
          />
          
          {/* Main Branches */}
          {/* Left Branch */}
          <path
            d="M375,390 C320,380 250,330 200,340 C250,310 310,340 365,365 Z"
            fill="url(#trunkGrad)"
          />
          {/* Far Left Branch */}
          <path
            d="M245,335 C190,300 130,280 90,300 C140,270 200,285 235,320 Z"
            fill="#0b121e"
          />
          {/* Right Branch */}
          <path
            d="M480,380 C540,360 620,340 680,310 C620,315 550,320 480,350 Z"
            fill="url(#trunkGrad)"
          />
          {/* High Right Branch */}
          <path
            d="M480,260 C530,220 620,190 710,160 C630,175 540,210 470,230 Z"
            fill="#0b121e"
          />
          {/* High Left Branch */}
          <path
            d="M410,240 C340,220 280,180 220,130 C270,165 340,195 390,210 Z"
            fill="#0b121e"
          />

          {/* Leaf Canopies (Glowing organic shape groups) */}
          {/* Deep layering background foliage */}
          <g fill="url(#leafGrad)" className="animate-flutter opacity-70">
            <circle cx="160" cy="300" r="85" />
            <circle cx="710" cy="220" r="95" />
            <circle cx="210" cy="140" r="90" />
            <circle cx="650" cy="140" r="100" />
            <circle cx="450" cy="110" r="110" />
            <circle cx="310" cy="200" r="90" />
          </g>

          {/* Foreground detailed leaf groups */}
          <g fill="url(#leafGrad)" className="animate-flutter" style={{ animationDelay: "1.5s" }}>
            <circle cx="120" cy="310" r="55" />
            <circle cx="740" cy="170" r="65" />
            <circle cx="250" cy="120" r="60" />
            <circle cx="600" cy="120" r="70" />
            <circle cx="450" cy="80" r="75" />
            <circle cx="340" cy="150" r="65" />
          </g>

          {/* Base of Tree Ground cover */}
          <ellipse cx="450" cy="625" rx="280" ry="25" fill="#030712" />

          {/* GLOWING LILY FLOWERS (At the base of the tree) */}
          {/* Lilies symbolize hope, strength, sincerity, dreams */}
          
          {/* Lily Left */}
          <g transform="translate(320, 600)" className="animate-glow-pulse">
            {/* stem */}
            <path d="M 0 25 Q -10 10 -5 0" fill="none" stroke="#101b2b" strokeWidth="2.5" />
            {/* leaves */}
            <path d="M -5 12 Q -22 15 -18 8 Q -10 8 -5 12" fill="#0f1a2a" />
            <path d="M -2 18 Q 15 18 12 10 Q 5 10 -2 18" fill="#0f1a2a" />
            {/* flower cup */}
            <g transform="translate(-5, 0) scale(0.9)" className="drop-shadow-[0_0_8px_rgba(255,255,255,0.7)]">
              {/* Petals */}
              <path d="M0,0 C-8,-12 -12,-5 0,-25 C12,-5 8,-12 0,0" fill="#fff" opacity="0.95" />
              <path d="M-4,-4 C-15,-8 -12,2 -2,-18 C5,-6 1,-4 -4,-4" fill="#f8fafc" opacity="0.9" />
              <path d="M4,-4 C15,-8 12,2 2,-18 C-5,-6 -1,-4 4,-4" fill="#e2e8f0" opacity="0.95" />
              {/* Golden stamen */}
              <line x1="0" y1="-5" x2="-2" y2="-17" stroke="#dfc15d" strokeWidth="1" />
              <line x1="0" y1="-5" x2="2" y2="-17" stroke="#dfc15d" strokeWidth="1" />
              <circle cx="-2" cy="-17" r="1.2" fill="#ffdf7a" />
              <circle cx="2" cy="-17" r="1.2" fill="#ffdf7a" />
            </g>
          </g>

          {/* Lily Right */}
          <g transform="translate(560, 605)" className="animate-glow-pulse" style={{ animationDelay: "1s" }}>
            {/* stem */}
            <path d="M 0 25 Q 15 10 5 0" fill="none" stroke="#101b2b" strokeWidth="2.5" />
            {/* leaves */}
            <path d="M 5 15 Q 20 20 18 12 Q 10 10 5 15" fill="#0f1a2a" />
            {/* flower */}
            <g transform="translate(5, 0) scale(0.85)" className="drop-shadow-[0_0_8px_rgba(255,255,255,0.7)]">
              <path d="M0,0 C-8,-12 -12,-5 0,-25 C12,-5 8,-12 0,0" fill="#fff" opacity="0.95" />
              <path d="M-4,-4 C-15,-8 -12,2 -2,-18 C5,-6 1,-4 -4,-4" fill="#f8fafc" opacity="0.9" />
              <path d="M4,-4 C15,-8 12,2 2,-18 C-5,-6 -1,-4 4,-4" fill="#e2e8f0" opacity="0.95" />
              {/* Golden stamen */}
              <line x1="0" y1="-5" x2="-1" y2="-15" stroke="#dfc15d" strokeWidth="1" />
              <line x1="0" y1="-5" x2="1" y2="-15" stroke="#dfc15d" strokeWidth="1" />
              <circle cx="-1" cy="-15" r="1" fill="#ffdf7a" />
              <circle cx="1" cy="-15" r="1" fill="#ffdf7a" />
            </g>
          </g>

          {/* Lily Center (Smaller, fresh bloom) */}
          <g transform="translate(480, 615)" className="animate-glow-pulse" style={{ animationDelay: "0.5s" }}>
            <path d="M 0 15 Q -5 5 0 0" fill="none" stroke="#101b2b" strokeWidth="2" />
            <g transform="translate(0, 0) scale(0.7)" className="drop-shadow-[0_0_6px_rgba(255,255,255,0.65)]">
              <path d="M0,0 C-8,-12 -12,-5 0,-25 C12,-5 8,-12 0,0" fill="#fff" />
              <path d="M-4,-4 C-15,-8 -12,2 -2,-18" fill="#f8fafc" />
              <path d="M4,-4 C15,-8 12,2 2,-18" fill="#e2e8f0" />
            </g>
          </g>


          {/* INTERACTIVE WISH TAGS */}
          {tags.map((tag) => {
            const isGold = tag.theme === "gold";
            const tagFill = isGold ? "url(#goldTagGrad)" : "url(#silverTagGrad)";
            const tagGlow = isGold ? "rgba(223, 193, 93, 0.4)" : "rgba(255, 255, 255, 0.3)";
            
            return (
              <g
                key={tag.id}
                transform={`translate(${tag.cx}, ${tag.cy})`}
                className="cursor-pointer group select-none"
                onClick={() => setActiveTag(tag)}
              >
                {/* Thin hanging string */}
                <line x1="0" y1="-30" x2="0" y2="0" stroke="#475569" strokeWidth="0.8" className="group-hover:stroke-gold-soft" />

                {/* Tag Shape wrapper for easy touch targets */}
                <g className="transition-all duration-300 origin-top group-hover:scale-110 group-hover:rotate-3">
                  
                  {/* Subtle outer glow on hover */}
                  <rect
                    x="-18"
                    y="0"
                    width="36"
                    height="60"
                    rx="4"
                    fill="none"
                    stroke={isGold ? "#dfc15d" : "#fff"}
                    strokeWidth="0"
                    className="transition-all duration-300 group-hover:stroke-2"
                    style={{ filter: `drop-shadow(0 0 8px ${tagGlow})` }}
                  />

                  {/* Main tag card */}
                  <rect
                    x="-16"
                    y="0"
                    width="32"
                    height="54"
                    rx="3"
                    fill={tagFill}
                    stroke={isGold ? "#b3922e" : "#475569"}
                    strokeWidth="0.7"
                    className="drop-shadow-lg"
                  />

                  {/* Reinforced hole at top */}
                  <circle cx="0" cy="6" r="2.5" fill="#02050c" />
                  <circle cx="0" cy="6" r="3.5" fill="none" stroke={isGold ? "#92400e" : "#475569"} strokeWidth="0.5" />

                  {/* Label Text - Vertical styling */}
                  <g transform="translate(0, 32)">
                    <text
                      textAnchor="middle"
                      fill="#02050c"
                      fontSize="9"
                      fontFamily="var(--font-serif)"
                      fontWeight="bold"
                      letterSpacing="0.5"
                    >
                      {tag.label}
                    </text>
                  </g>

                  {/* Small gold sparkle dots inside tag */}
                  <circle cx="-10" cy="46" r="1" fill={isGold ? "#92400e" : "#475569"} opacity="0.6" />
                  <circle cx="10" cy="46" r="1" fill={isGold ? "#92400e" : "#475569"} opacity="0.6" />
                </g>
              </g>
            );
          })}
        </svg>

        {/* Small floating tooltip overlay encouraging user to click */}
        <div className="absolute top-8 left-1/2 -translate-x-1/2 bg-navy-dark/80 backdrop-blur-md px-4 py-2 border border-white/10 rounded-full text-xs text-silver-soft/90 animate-bounce pointer-events-none text-center shadow-lg">
          Sentuh kartu yang bergantung untuk melihat harapanku
        </div>
      </div>

      {/* Modal Dialog for Clicked Tag */}
      {activeTag && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md transition-all duration-300">
          <div className="relative w-full max-w-lg glass-panel p-8 rounded-2xl border border-white/10 shadow-2xl animate-reveal-up overflow-hidden">
            {/* Decorative background gradients */}
            <div className="absolute -top-20 -left-20 w-48 h-48 bg-gold-soft/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-20 -right-20 w-48 h-48 bg-navy-deep/20 rounded-full blur-3xl pointer-events-none" />

            {/* Close Button */}
            <button
              onClick={() => setActiveTag(null)}
              className="absolute top-4 right-4 text-silver-soft/60 hover:text-white transition-colors p-2 rounded-full hover:bg-white/5"
              aria-label="Tutup detail harapan"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Modal Content */}
            <div className="flex flex-col gap-4 text-center mt-2">
              <span className={`self-center text-xs tracking-[0.2em] font-medium uppercase px-3 py-1 rounded-full border border-opacity-30 ${
                activeTag.theme === "gold"
                  ? "text-gold-soft border-gold-soft bg-gold-soft/5"
                  : "text-silver-soft border-silver-soft bg-silver-soft/5"
              }`}>
                Harapan tentang {activeTag.label}
              </span>
              
              <h3 className="text-2xl sm:text-3xl font-cinzel font-semibold tracking-wide text-white">
                {activeTag.title}
              </h3>
              
              <hr className="w-16 mx-auto border-gold-soft/30 my-1" />
              
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-serif italic py-2">
                &ldquo;{activeTag.message}&rdquo;
              </p>

              <button
                onClick={() => setActiveTag(null)}
                className="mt-6 px-6 py-2.5 self-center rounded-full bg-white text-navy-dark font-medium text-sm transition-all duration-300 hover:bg-gold-soft hover:text-navy-dark shadow-md hover:shadow-gold-soft/20"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
