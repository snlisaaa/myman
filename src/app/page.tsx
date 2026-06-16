"use client";

import { useEffect, useState, useRef } from "react";
import Fireflies from "./components/Fireflies";
import WishTree from "./components/WishTree";

// Scroll Fade-in Component
function FadeInOnScroll({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-1000 ease-out transform ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
    >
      {children}
    </div>
  );
}

export default function Home() {
  const [lightsOn, setLightsOn] = useState(true);
  const [audioPlayed, setAudioPlayed] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [started, setStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Track scroll position to power parallax effects
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress(window.scrollY / totalScroll);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Soft gold sparkles/particles on click
  const [sparks, setSparks] = useState<{ id: number; x: number; y: number; size: number }[]>([]);
  const handlePageClick = (e: React.MouseEvent) => {
    // Spawn small golden sparkles on click
    const newSparks = Array.from({ length: 8 }).map((_, i) => ({
      id: Date.now() + i,
      x: e.clientX + (Math.random() - 0.5) * 40,
      y: e.clientY + (Math.random() - 0.5) * 40,
      size: 2 + Math.random() * 4,
    }));
    setSparks((prev) => [...prev, ...newSparks].slice(-32));
  };

  // Clear sparks after animation completes
  useEffect(() => {
    if (sparks.length > 0) {
      const timer = setTimeout(() => {
        setSparks([]);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [sparks]);

  return (
    <div
      onClick={handlePageClick}
      className={`relative min-h-screen transition-colors duration-1000 select-none overflow-hidden ${
        lightsOn ? "bg-[#02050c]" : "bg-[#000103]"
      }`}
    >
      {/* Background audio element */}
      <audio
        ref={audioRef}
        src="/music.mp3"
        loop
        preload="auto"
      />

      {/* Intro Gate Overlay */}
      {!started && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#02050c] p-6 text-center select-none">
          {/* Stars backdrop */}
          <div className="absolute inset-0 parallax-stars pointer-events-none opacity-50" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gold-soft/10 rounded-full blur-[100px] pointer-events-none" />
          
          <div className="relative glass-panel p-8 sm:p-12 rounded-3xl border border-white/10 max-w-md w-full shadow-2xl flex flex-col items-center gap-6 animate-reveal-up">
            {/* Pulsing Glowing Heart Icon */}
            <div className="w-20 h-20 rounded-full bg-gold-soft/10 border border-gold-soft/30 flex items-center justify-center text-gold-soft animate-glow-pulse">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-xs tracking-[0.3em] font-semibold text-silver-soft uppercase">
                Sebuah Bingkisan Kecil
              </span>
              <h2 className="text-3xl font-cinzel font-semibold text-white tracking-wide">
                Teruntuk Sayangku
              </h2>
              <hr className="w-12 mx-auto border-gold-soft/30 my-1" />
              <p className="text-sm text-slate-400 font-serif italic leading-relaxed">
                &ldquo;Tekan tombol di bawah untuk membuka alunan melodi dan ucapan manis yang kurajut untukmu.&rdquo;
              </p>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                if (audioRef.current) {
                  audioRef.current.play().then(() => {
                    setIsPlaying(true);
                  }).catch((err) => {
                    console.log("Audio play blocked or failed: ", err);
                  });
                }
                setStarted(true);
              }}
              className="mt-4 px-8 py-3 rounded-full bg-white text-navy-dark font-cinzel font-bold text-sm tracking-wider transition-all duration-300 hover:bg-gold-soft hover:text-navy-dark shadow-lg hover:shadow-gold-soft/20 active:scale-95 cursor-pointer animate-pulse"
            >
              Buka Kado Terindah ✨
            </button>
          </div>
        </div>
      )}

      {/* Background stars (twinkling) */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-navy-deep via-navy-dark to-black opacity-80 pointer-events-none" />
      <div
        className="fixed inset-0 parallax-stars pointer-events-none transition-transform duration-300"
        style={{ transform: `translateY(${-scrollProgress * 100}px)` }}
      />
      
      {/* Sparkles on user click */}
      {sparks.map((spark) => (
        <span
          key={spark.id}
          className="fixed pointer-events-none rounded-full bg-gold-glow animate-ping z-50"
          style={{
            left: spark.x,
            top: spark.y,
            width: spark.size,
            height: spark.size,
            boxShadow: "0 0 8px #ffdf7a",
            animationDuration: "0.8s",
          }}
        />
      ))}

      {/* Ambient Fireflies Particle Background */}
      <Fireflies />

      {/* Floating Control Toolbar (Glassmorphic) */}
      <div className="fixed top-6 right-6 z-40 flex items-center gap-4">
        {/* Audio Toggle (Only show after start) */}
        {started && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              if (audioRef.current) {
                if (isPlaying) {
                  audioRef.current.pause();
                  setIsPlaying(false);
                } else {
                  audioRef.current.play().then(() => {
                    setIsPlaying(true);
                  }).catch((err) => {
                    console.log("Play failed: ", err);
                  });
                }
              }
            }}
            className="flex items-center justify-center w-11 h-11 rounded-full glass-card text-gold-soft hover:text-white transition-all shadow-lg cursor-pointer"
            title={isPlaying ? "Senyapkan Musik" : "Putar Musik"}
          >
            {isPlaying ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M13.5 4.06c0-1.336-1.616-2.005-2.56-1.06l-4.5 4.5H4.5A1.5 1.5 0 003 9v6a1.5 1.5 0 001.5 1.5h1.94l4.5 4.5c.944.945 2.56.276 2.56-1.06V4.06zM18.57 6.93a1 1 0 011.414 0c3.124 3.124 3.124 8.19 0 11.314a1 1 0 11-1.414-1.414 6.002 6.002 0 000-8.486 1 1 0 010-1.414z" />
                <path d="M15.74 9.76a1 1 0 011.414 0 2 2 0 010 2.828 1 1 0 11-1.414-1.414c.002 0 .002 0 0 0a1 1 0 010-1.414z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M13.5 4.06c0-1.336-1.616-2.005-2.56-1.06l-4.5 4.5H4.5A1.5 1.5 0 003 9v6a1.5 1.5 0 001.5 1.5h1.94l4.5 4.5c.944.945 2.56.276 2.56-1.06V4.06z" />
                <path fillRule="evenodd" d="M18.828 8.828a1 1 0 010 1.414L17.242 12l1.586 1.586a1 1 0 11-1.414 1.414L15.828 13.41l-1.586 1.586a1 1 0 11-1.414-1.414L14.414 12l-1.586-1.586a1 1 0 111.414-1.414l1.586 1.586 1.586-1.586a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            )}
          </button>
        )}

        {/* Night Light Toggle */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setLightsOn(!lightsOn);
          }}
          className="flex items-center justify-center w-11 h-11 rounded-full glass-card text-gold-soft hover:text-white transition-all shadow-lg cursor-pointer"
          title={lightsOn ? "Dim Lights" : "Brighten Lights"}
        >
          {lightsOn ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.32 11.32l.707-.707M12 7a5 5 0 100 10 5 5 0 000-10z" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          )}
        </button>
      </div>

      {/* SECTION 1: HERO */}
      <section className="relative min-h-screen flex flex-col justify-between items-center py-12 px-6 z-20 text-center">
        {/* Festive hanging warm white light chains (SVGs) */}
        <div className="absolute top-0 left-0 right-0 h-40 overflow-hidden pointer-events-none flex justify-center">
          <svg width="100%" height="100" viewBox="0 0 1200 100" preserveAspectRatio="none" className="opacity-90">
            {/* Cord lines */}
            <path d="M 0,20 Q 300,70 600,20 Q 900,70 1200,20" fill="none" stroke="#10192d" strokeWidth="2" />
            <path d="M 0,10 Q 300,50 600,10 Q 900,50 1200,10" fill="none" stroke="#080e1a" strokeWidth="1" />

            {/* Bulbs and glowing aura */}
            {[50, 150, 250, 350, 450, 550, 650, 750, 850, 950, 1050, 1150].map((cx, i) => {
              // Calculate y value along the bezier curves
              const xRatio = cx / 1200;
              let cy = 20 + 50 * Math.sin(xRatio * Math.PI * 2) * Math.sin(xRatio * Math.PI * 2);
              if (cx > 600) {
                const xr2 = (cx - 600) / 600;
                cy = 20 + 50 * Math.sin(xr2 * Math.PI) * Math.sin(xr2 * Math.PI);
              } else {
                const xr2 = cx / 600;
                cy = 20 + 50 * Math.sin(xr2 * Math.PI) * Math.sin(xr2 * Math.PI);
              }
              const delay = `${i * 0.3}s`;

              return (
                <g key={cx}>
                  {/* Glowing halo */}
                  <circle
                    cx={cx}
                    cy={cy + 8}
                    r="14"
                    fill="#ffdf7a"
                    opacity="0.15"
                    className="animate-glow-pulse"
                    style={{ animationDelay: delay }}
                  />
                  {/* Bulb line connection */}
                  <line x1={cx} y1={cy} x2={cx} y2={cy + 6} stroke="#475569" strokeWidth="1.5" />
                  {/* Light bulb */}
                  <circle
                    cx={cx}
                    cy={cy + 8}
                    r="4.5"
                    fill="#fff"
                    stroke="#dfc15d"
                    strokeWidth="1"
                    className="animate-glow-pulse"
                    style={{ animationDelay: delay }}
                  />
                </g>
              );
            })}
          </svg>
        </div>

        {/* Hero Typography */}
        <div className="flex-1 flex flex-col justify-center items-center mt-16 max-w-4xl px-4">
          <div className="animate-reveal-up" style={{ animationDelay: "200ms" }}>
            <span className="text-xs sm:text-sm tracking-[0.4em] font-medium text-silver-soft uppercase mb-3 block">
              Merayakan Langkah Hebatmu
            </span>
          </div>

          <div className="animate-reveal-up" style={{ animationDelay: "500ms" }}>
            <h1 className="text-5xl sm:text-7xl md:text-8xl font-cinzel font-bold tracking-wider text-white select-text mb-6">
              Selamat Ulang Tahun
            </h1>
          </div>

          <div className="animate-reveal-up" style={{ animationDelay: "800ms" }}>
            <p className="text-xl sm:text-2xl md:text-3xl font-serif italic text-gold-soft tracking-wide select-text mt-2 font-light">
              &ldquo;Untuk pria yang paling aku kagumi&rdquo;
            </p>
          </div>

          <div className="animate-reveal-up max-w-lg mt-8" style={{ animationDelay: "1.1s" }}>
            <p className="text-sm sm:text-base text-slate-400 font-sans tracking-wide leading-relaxed">
              Masuklah ke ruang kecil yang sengaja kubuat khusus untukmu. Sebuah sudut sunyi bertabur bintang, tempat mengalir semua doa terbaik, dan ruang untuk merayakan sosok luar biasa dirimu.
            </p>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="flex flex-col items-center cursor-pointer select-none pb-4">
          <span className="text-[10px] tracking-[0.3em] uppercase text-silver-soft/60 mb-2 font-medium">
            Gulir perlahan
          </span>
          <div className="w-5 h-9 rounded-full border border-white/20 flex justify-center p-1.5 relative">
            <div className="w-1.5 h-1.5 rounded-full bg-gold-soft animate-bounce" />
          </div>
        </div>
      </section>

      {/* SECTION 2: WISH TREE */}
      <section className="relative min-h-screen flex flex-col justify-center items-center py-20 px-6 z-20">
        <div className="max-w-3xl text-center mb-12">
          <FadeInOnScroll>
            <span className="text-xs tracking-[0.3em] font-semibold text-gold-soft uppercase mb-2 block">
              Tempat Berlabuhnya Impian
            </span>
            <h2 className="text-3xl sm:text-5xl font-cinzel font-semibold text-white tracking-wide mb-4">
              Pohon Harapan
            </h2>
            <p className="text-base text-slate-400 font-serif leading-relaxed max-w-xl mx-auto">
              Berdiri kokoh di bawah lembutnya cahaya rembulan, pohon ini merangkul setiap doa tulus tentang kekuatan, impian, dan harapan terbaik untuk masa depanmu.
            </p>
          </FadeInOnScroll>
        </div>

        {/* Wish Tree Interactive Graphic */}
        <WishTree />
      </section>

      {/* SECTION 3: BIRTHDAY WISHES SHOWCASE */}
      <section className="relative min-h-screen flex flex-col justify-center py-24 px-6 z-20">
        <div className="max-w-4xl mx-auto w-full">
          <div className="text-center mb-20">
            <FadeInOnScroll>
              <span className="text-xs tracking-[0.3em] font-semibold text-silver-soft uppercase mb-2 block">
                Bisikan Doa & Harapan
              </span>
              <h2 className="text-3xl sm:text-5xl font-cinzel font-semibold text-white tracking-wide">
                Doa untuk Setiap Langkahmu
              </h2>
            </FadeInOnScroll>
          </div>

          {/* Scrolling wishes grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <FadeInOnScroll delay={100}>
              <div className="glass-card p-8 rounded-2xl flex flex-col justify-between h-64 relative overflow-hidden">
                {/* Decorative index indicator */}
                <span className="absolute top-6 right-8 font-cinzel text-5xl font-bold text-white/[0.02] pointer-events-none select-none">
                  01
                </span>
                
                {/* Icon */}
                <div className="text-gold-soft mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                  </svg>
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="font-cinzel text-lg font-semibold text-white tracking-wider">Melangkah & Bermimpi</h3>
                  <p className="text-slate-300 font-serif leading-relaxed text-base">
                    &ldquo;Semoga setiap langkah kecilmu hari ini membawamu lebih dekat pada mimpi-mimpi besarmu.&rdquo;
                  </p>
                </div>
              </div>
            </FadeInOnScroll>

            <FadeInOnScroll delay={300}>
              <div className="glass-card p-8 rounded-2xl flex flex-col justify-between h-64 relative overflow-hidden">
                <span className="absolute top-6 right-8 font-cinzel text-5xl font-bold text-white/[0.02] pointer-events-none select-none">
                  02
                </span>
                <div className="text-silver-soft mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="font-cinzel text-lg font-semibold text-white tracking-wider">Kekuatan Tanpa Batas</h3>
                  <p className="text-slate-300 font-serif leading-relaxed text-base">
                    &ldquo;Semoga kekuatan dan keyakinan selalu mendekap erat hatimu dalam setiap perjalanan hidup.&rdquo;
                  </p>
                </div>
              </div>
            </FadeInOnScroll>

            <FadeInOnScroll delay={100}>
              <div className="glass-card p-8 rounded-2xl flex flex-col justify-between h-64 relative overflow-hidden">
                <span className="absolute top-6 right-8 font-cinzel text-5xl font-bold text-white/[0.02] pointer-events-none select-none">
                  03
                </span>
                <div className="text-silver-soft mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.32 11.32l.707-.707M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="font-cinzel text-lg font-semibold text-white tracking-wider">Bahagia yang Utuh</h3>
                  <p className="text-slate-300 font-serif leading-relaxed text-base">
                    &ldquo;Semoga bahagia selalu menemukan jalan untuk pulang ke hatimu di setiap musim kehidupan.&rdquo;
                  </p>
                </div>
              </div>
            </FadeInOnScroll>

            <FadeInOnScroll delay={300}>
              <div className="glass-card p-8 rounded-2xl flex flex-col justify-between h-64 relative overflow-hidden">
                <span className="absolute top-6 right-8 font-cinzel text-5xl font-bold text-white/[0.02] pointer-events-none select-none">
                  04
                </span>
                <div className="text-gold-soft mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="font-cinzel text-lg font-semibold text-white tracking-wider">Buah Kesuksesan</h3>
                  <p className="text-slate-300 font-serif leading-relaxed text-base">
                    &ldquo;Semoga setiap tetes kerja keras dan keringatmu berbuah manis menjadi kesuksesan yang indah.&rdquo;
                  </p>
                </div>
              </div>
            </FadeInOnScroll>
          </div>
        </div>
      </section>

      {/* SECTION 4: THE LETTER */}
      <section className="relative min-h-screen flex flex-col justify-center items-center py-24 px-6 z-20">
        <div className="max-w-3xl w-full">
          <div className="text-center mb-12">
            <FadeInOnScroll>
              <span className="text-xs tracking-[0.3em] font-semibold text-gold-soft uppercase mb-2 block">
                Sebuah Surat Kecil
              </span>
              <h2 className="text-3xl sm:text-5xl font-cinzel font-semibold text-white tracking-wide">
                Tulisanku Untukmu
              </h2>
            </FadeInOnScroll>
          </div>

          <FadeInOnScroll>
            {/* Glassmorphic Handwritten Letter Envelope/Paper Container */}
            <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-white/10 shadow-2xl relative">
              {/* Luxury wax seal / badge decoration */}
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-gold-soft flex items-center justify-center shadow-lg border border-gold-glow animate-pulse">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-navy-dark" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                </svg>
              </div>

              {/* Letter content with beautiful serif & script spacing */}
              <article className="font-serif text-slate-200 text-lg leading-relaxed space-y-6 pt-6 select-text">
                <p className="font-cinzel text-xl text-white tracking-wide mb-4 font-semibold">
                  Untuk pria yang membawa kekuatan dan cahaya di hidupku:
                </p>
                
                <p>
                  Melihatmu melangkah di jalanmu dengan tekad, kerendahan hati, dan ketulusan adalah hal yang paling aku kagumi darimu. Kamu selalu menghadapi setiap tantangan dengan ketenangan dan ketegasan yang menginspirasi, sekaligus menenangkan hatiku.
                </p>
                
                <p>
                  Di hari ulang tahunmu ini, aku ingin berterima kasih karena kamu telah menjadi dirimu yang apa adanya—seorang pria yang berintegritas, berjiwa dalam, dan tulus tanpa batas. Kehadiranmu membuat duniaku jauh lebih terang, dan fokus hidupmu mendorongku untuk terus bertumbuh bersamamu.
                </p>
                
                <p>
                  Ke mana pun impian membawamu melangkah, ingatlah bahwa aku akan selalu berdiri tepat di sampingmu, mendukungmu di setiap musim yang kita lewati. Semoga tahun ini membawa kesuksesan luar biasa yang sangat layak kamu dapatkan, kedamaian yang menenangkan pikiranmu, dan seluruh kebahagiaan yang bisa ditampung oleh hatimu.
                </p>

                <div className="pt-6 flex flex-col items-end">
                  <span className="text-slate-400 text-sm font-sans tracking-wide">Dengan seluruh cinta dan kekagumanku,</span>
                  <span className="font-handwritten text-4xl text-gold-soft mt-2 rotate-[-2deg] block select-none">
                    Milikmu, selamanya
                  </span>
                </div>
              </article>
            </div>
          </FadeInOnScroll>
        </div>
      </section>

      {/* SECTION 5: OUTRO / ENDING */}
      <section className="relative min-h-screen flex flex-col justify-center items-center py-24 px-6 z-20 text-center">
        {/* Soft radial background glow to simulate the tree lighting up the ending */}
        <div className="absolute inset-0 bg-gradient-to-t from-gold-soft/10 via-transparent to-transparent pointer-events-none" />

        <div className="max-w-4xl mx-auto flex flex-col items-center justify-center gap-12">
          {/* Subtle icon representation of growing */}
          <FadeInOnScroll>
            <div className="w-16 h-16 rounded-full border border-gold-soft/40 flex items-center justify-center text-gold-soft animate-glow-pulse mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
              </svg>
            </div>
          </FadeInOnScroll>

          {/* Final Cinematic Typography */}
          <div className="flex flex-col gap-6">
            <FadeInOnScroll delay={100}>
              <h2 className="text-4xl sm:text-6xl font-cinzel font-bold text-white tracking-widest leading-tight">
                Selamat Ulang Tahun.
              </h2>
            </FadeInOnScroll>
            
            <FadeInOnScroll delay={300}>
              <p className="text-2xl sm:text-3xl font-serif italic text-gold-soft tracking-wider">
                Teruslah bertumbuh.
              </p>
            </FadeInOnScroll>

            <FadeInOnScroll delay={500}>
              <p className="text-2xl sm:text-3xl font-serif italic text-gold-soft tracking-wider">
                Teruslah bermimpi.
              </p>
            </FadeInOnScroll>

            <FadeInOnScroll delay={700}>
              <p className="text-xl sm:text-2xl font-sans tracking-widest text-silver-soft/80 uppercase">
                Dan teruslah menjadi sosok pria luar biasa yang selalu kukenal.
              </p>
            </FadeInOnScroll>
          </div>

          {/* Interactive Button to play audio/wind effects */}
          <FadeInOnScroll delay={900}>
            <div className="mt-8">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setAudioPlayed(true);
                  // Trigger a temporary shower of custom gold sparks
                  const rect = e.currentTarget.getBoundingClientRect();
                  const shower = Array.from({ length: 24 }).map((_, i) => ({
                    id: Date.now() + i,
                    x: rect.left + rect.width / 2 + (Math.random() - 0.5) * 150,
                    y: rect.top + rect.height / 2 + (Math.random() - 0.5) * 150,
                    size: 3 + Math.random() * 5,
                  }));
                  setSparks((prev) => [...prev, ...shower]);
                }}
                className="px-8 py-3 rounded-full border border-gold-soft/40 hover:border-gold-soft text-gold-soft hover:bg-gold-soft hover:text-navy-dark transition-all duration-300 font-cinzel tracking-wider text-sm shadow-md hover:shadow-gold-soft/10 active:scale-95"
              >
                {audioPlayed ? "Percikan Emas Dinyalakan ✨" : "Rayakan dengan Percikan Emas ✨"}
              </button>
            </div>
          </FadeInOnScroll>
        </div>

        {/* Footer */}
        <div className="absolute bottom-8 text-[11px] tracking-[0.2em] uppercase text-silver-soft/30 font-medium">
          Dengan Cinta • Dibuat Khusus Untukmu
        </div>
      </section>
    </div>
  );
}
