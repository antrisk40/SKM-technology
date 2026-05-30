"use client";

import { useEffect, useState } from "react";

export default function EntranceAnimation() {
  const [isFading, setIsFading] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    // Check if the entrance animation has already been shown in the current session
    const shown = sessionStorage.getItem("skm_entrance_shown");
    if (shown === "true") {
      setIsCompleted(true);
      return;
    }

    // Start fade transition after 4.0s (loading bar completes at 3.5s)
    const fadeTimer = setTimeout(() => {
      setIsFading(true);
    }, 4000);

    // Fully unmount after 5.0s (allowing 1s for CSS fade opacity transition)
    const finishTimer = setTimeout(() => {
      sessionStorage.setItem("skm_entrance_shown", "true");
      setIsCompleted(true);
    }, 5000);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(finishTimer);
    };
  }, []);

  const handleSkip = () => {
    sessionStorage.setItem("skm_entrance_shown", "true");
    setIsCompleted(true);
  };

  if (isCompleted) return null;

  return (
    <div
      id="entrance-splash"
      suppressHydrationWarning
      className={`fixed inset-0 z-50 bg-primary-container text-on-primary h-screen w-screen overflow-hidden flex flex-col items-center justify-center transition-opacity duration-1000 ease-in-out ${
        isFading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Inline blocking script to immediately hide overlay for returning visitors before hydration */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
            if (typeof window !== 'undefined' && sessionStorage.getItem('skm_entrance_shown') === 'true') {
              var el = document.getElementById('entrance-splash');
              if (el) el.style.display = 'none';
            }
          `,
        }}
      />

      {/* Skip Intro Control */}
      <button
        onClick={handleSkip}
        className="absolute top-6 right-6 md:top-8 md:right-8 z-20 border border-white/20 hover:border-white bg-white/5 hover:bg-white/10 text-white/60 hover:text-white px-4 py-1.5 text-[11px] font-mono rounded tracking-widest uppercase cursor-pointer select-none transition-micro"
      >
        Skip Intro
      </button>

      {/* Technical Animated Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-[-40px] entrance-grid-pattern"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary-container opacity-85"></div>
        
        {/* Ambient Pulsing Light Nodes */}
        <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] bg-secondary rounded-full blur-[100px] opacity-25 entrance-pulse-overlay"></div>
        <div
          className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-primary rounded-full blur-[120px] opacity-35 entrance-pulse-overlay"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      {/* Main Content Area */}
      <main className="relative z-10 flex flex-col items-center justify-center w-full max-w-max-width px-margin-mobile md:px-margin-desktop">
        
        {/* Inverted Bright Logo Reveal */}
        <div className="entrance-logo-enter flex flex-col items-center">
          <img
            alt="SKM Technologies Logo"
            className="w-64 md:w-80 h-auto object-contain drop-shadow-2xl filter brightness-0 invert"
            src="/logo.png"
          />
        </div>

        {/* Loading Progress Sequence */}
        <div className="flex flex-col items-center mt-xl">
          <div className="entrance-loading-bar-container">
            <div className="entrance-loading-bar-fill"></div>
          </div>
          
          <div className="entrance-text-fade mt-md flex flex-col items-center">
            <p className="font-label-md text-[12px] text-primary-fixed font-semibold entrance-status-text uppercase tracking-widest">
              System Initializing
            </p>
            
            <div className="flex gap-1.5 mt-2 opacity-60">
              <span
                className="w-1.5 h-1.5 bg-on-primary rounded-full animate-bounce"
                style={{ animationDelay: "0s" }}
              ></span>
              <span
                className="w-1.5 h-1.5 bg-on-primary rounded-full animate-bounce"
                style={{ animationDelay: "0.2s" }}
              ></span>
              <span
                className="w-1.5 h-1.5 bg-on-primary rounded-full animate-bounce"
                style={{ animationDelay: "0.4s" }}
              ></span>
            </div>
          </div>
        </div>

        {/* Technical Top-Left Accent */}
        <div className="absolute top-margin-desktop left-margin-desktop hidden md:flex items-center gap-sm opacity-40 text-primary-fixed">
          <span className="material-symbols-outlined text-[16px]">memory</span>
          <span className="font-mono text-[11px] tracking-wider font-semibold">SYS.v4.2.0</span>
        </div>

        {/* Technical Bottom-Right Accent */}
        <div className="absolute bottom-margin-desktop right-margin-desktop hidden md:flex flex-col items-end gap-xs opacity-40 font-mono text-[11px] tracking-wider text-primary-fixed font-semibold text-right">
          <span>SECURE CONNECTION</span>
          <span>ENCRYPTED_ID: 849A-FTX</span>
        </div>
      </main>
    </div>
  );
}
