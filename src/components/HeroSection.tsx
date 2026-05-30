"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface SlideData {
  title: React.ReactNode;
  badgeIcon: string;
  badgeText: string;
  desc: string;
  ctaText: string;
  ctaLink: string;
  imgSrc: string;
  calloutBadge: string;
  calloutText: string;
  calloutPos: string;
  style: React.CSSProperties;
}

const slides: SlideData[] = [
  {
    title: (
      <>
        Industrial <br />
        <span className="text-primary">Precision.</span>
      </>
    ),
    badgeIcon: "precision_manufacturing",
    badgeText: "Industrial Grade Systems",
    desc: "Digital Level Indicators providing reliable water automation and continuous monitoring for critical infrastructure.",
    ctaText: "View Products",
    ctaLink: "/products",
    imgSrc:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAc3hbxbX5lMxIyDxKDBQEnw2XLr7VL7Fh599jp4ApcBbPhxwkKCDj09sxaubA7hEvrS0xA0_pJKCjcG11vpAKxdy-1pQjsjJmgMC7Rbr0uQx7X9ISHqa3Wbt5-5RkPZD_f3_L7Rq7_WVe_VA_Yl7jnpWA7LWxmeY-csAdsZEcovwXl8FCCc0RpJ9N3h6T6Gw_DsvH1q_w-BC4iEAZiy_iAAJzn5OlLCRQCAUxpK9iiiyRdIA7v9zE6gMivJ6zvTRVjQasPDfRguSqP",
    calloutBadge: "Sensor Array",
    calloutText: "ACTIVE • 99.8%",
    calloutPos: "top-[15%] right-[10%]",
    style: { "--rotation": "2deg", "--x": "10px", "--y": "-5px" } as React.CSSProperties,
  },
  {
    title: (
      <>
        Modern <br />
        <span className="text-primary">Automation.</span>
      </>
    ),
    badgeIcon: "settings_suggest",
    badgeText: "Advanced Control",
    desc: "Auto Pump Controllers engineered for seamless integration, minimizing downtime and ensuring operational continuity.",
    ctaText: "Learn More",
    ctaLink: "/about",
    imgSrc:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAjScnOEvydDjN5cUUM-fn3Xs7VTQrHp0R_INppgoZMj3DDstzBA9MUyHD1qML4l_-fk1jqMzabbLBUmhU61_j8DxT2U1r18Camstsaf56nnRhzchDwcboMra-_hRyhjXEVjWiHKB6DUHUAT8d6faX3BvOADjb6Ks8uzYkwXXd8ZepNLGvxCcc4gN82exwSf-P2s_oetzeDk_fo5Mz_6HIXMURCaMnpUxjv6GM8oPzCIeyvbPc9yVPmDXp0jzW1B0s5mlNlf8AU8O49",
    calloutBadge: "Pump Logic",
    calloutText: "AUTO-SYNC",
    calloutPos: "bottom-[25%] right-[15%]",
    style: { "--rotation": "-3deg", "--x": "-15px", "--y": "10px" } as React.CSSProperties,
  },
  {
    title: (
      <>
        Engineering <br />
        <span className="text-primary">Excellence.</span>
      </>
    ),
    badgeIcon: "architecture",
    badgeText: "Structural Integrity",
    desc: "Robust automation and security frameworks designed with meticulous attention to structural and functional utility.",
    ctaText: "Contact Us",
    ctaLink: "/contact",
    imgSrc:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCRqZEw13xwemuXAMcgL-njPd5dVkG6YCoQVfxi4PZHzmlwKbYkLCMbBnhjU8PFWGTT5hlPnmnPa8GjPRPm9mU1JhhDaf9ef8vSa8imFgGkWKaro0xGdMTSveV3WQJS907kDrWgaEtsqFv9IfJv7XOjNYcnjEneOVBkyu2dlnZ8ArQ_CN1ZumUbr9ENpb3l4Ax_N5vZJSHreBymtmhN18QXNU-WgteH5PcTW_wijjEtRh2twyLX3mI0zkGNgLCiSGRJfXgqMUevnZJj",
    calloutBadge: "Diagnostics",
    calloutText: "SYSTEM NOMINAL",
    calloutPos: "top-[30%] left-[5%]",
    style: { "--rotation": "4deg", "--x": "20px", "--y": "15px" } as React.CSSProperties,
  },
];

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [prevSlide, setPrevSlide] = useState<number | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [snappingCardIndex, setSnappingCardIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<"next" | "prev">("next");

  const changeSlide = (dir: "next" | "prev", targetIdx: number | null = null) => {
    if (isAnimating || snappingCardIndex !== null) return;
    setIsAnimating(true);
    setDirection(dir);
    setPrevSlide(currentSlide);

    const total = slides.length;
    if (targetIdx !== null) {
      if (targetIdx === currentSlide) {
        setIsAnimating(false);
        setPrevSlide(null);
        return;
      }
      setCurrentSlide(targetIdx);
    } else {
      if (dir === "next") {
        setCurrentSlide((currentSlide + 1) % total);
      } else {
        setCurrentSlide((currentSlide - 1 + total) % total);
      }
    }
  };

  // Manage transition end lock
  useEffect(() => {
    if (isAnimating) {
      const timer = setTimeout(() => {
        setIsAnimating(false);
        // Snap the slid-out card back
        setSnappingCardIndex(prevSlide);
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [isAnimating, prevSlide]);

  // Manage brief snapshot lock to prevent reverse-transition sliding overlay artifacts
  useEffect(() => {
    if (snappingCardIndex !== null) {
      const timer = setTimeout(() => {
        setSnappingCardIndex(null);
        setPrevSlide(null);
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [snappingCardIndex]);

  // Auto-slideshow slideshow cycle (6000ms)
  useEffect(() => {
    const slideshow = setInterval(() => {
      changeSlide("next");
    }, 6000);
    return () => clearInterval(slideshow);
  }, [currentSlide, isAnimating, snappingCardIndex]);

  const handleNext = () => changeSlide("next");
  const handlePrev = () => changeSlide("prev");
  const handleIndicator = (index: number) => {
    const dir = index > currentSlide ? "next" : "prev";
    changeSlide(dir, index);
  };

  const getCardClass = (index: number) => {
    const total = slides.length;

    if (index === snappingCardIndex) {
      return "deck-card prev-snap";
    }

    if (isAnimating) {
      if (index === currentSlide) {
        return "deck-card active";
      }
      if (index === prevSlide) {
        return `deck-card ${direction === "next" ? "slide-out" : "slide-out-left"}`;
      }
      return `deck-card ${direction === "next" ? "next" : "prev"}`;
    } else {
      if (index === currentSlide) {
        return "deck-card active";
      }
      const nextIndex = (currentSlide + 1) % total;
      if (index === nextIndex) {
        return "deck-card next";
      }
      return "deck-card prev";
    }
  };

  return (
    <section
      className="relative min-h-[500px] lg:min-h-[520px] w-full overflow-hidden bg-surface-container-lowest flex items-center"
      id="hero-slider"
    >
      {/* Parallax Grid Background */}
      <div className="absolute inset-0 bg-tech-parallax opacity-60 z-0 pointer-events-none select-none"></div>

      {/* Integrated Watermark Logo */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-full opacity-5 pointer-events-none z-0 flex items-center justify-end overflow-hidden select-none">
        <img
          alt="SKM Logo Watermark"
          className="w-full max-w-[800px] object-contain translate-x-1/4"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuD6hRMpePipMuoTkN48lASDsZZHz3BNkKREI0d9r1jJ_798U0HGS1-h5uPDD6enleFT4wETwq4bDKtWiAFF6OlQNhUc6ybeJUbqubrHQv3b6Xf0Ck-kdsI0JG6YxBWh7emep8zItkTwx5xCrgVHp90njLx16PQWdiLuOKlig30h7eVE208bIJeREYXy3CcIWEX8jsE1j9P4vq2iuwgBjludU1gRKkRfLCuRCKr7heFMZUTeiB--0UVtYrW0J_vVoPIo0vYal7eACudV"
        />
      </div>

      {/* Content Container */}
      <div className="relative z-10 w-full max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop py-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl w-full items-center">
          
          {/* Left Column: Text Overlay Panels */}
          <div className="lg:col-span-5 z-20 relative">
            <div className="absolute -left-lg -top-lg w-24 h-24 border-l-2 border-t-2 border-primary/20 rounded-tl-xl pointer-events-none"></div>
            
            <div className="glass-panel p-lg rounded-xl relative overflow-hidden h-[420px] text-stack w-full">
              {slides.map((slide, idx) => (
                <div
                  key={idx}
                  className={`hero-text-item flex flex-col justify-between h-full w-full min-w-0 ${
                    idx === currentSlide ? "active" : ""
                  }`}
                >
                  <div>
                    <img
                      alt="SKM Mark"
                      className="h-8 w-auto mb-md opacity-80"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuD6hRMpePipMuoTkN48lASDsZZHz3BNkKREI0d9r1jJ_798U0HGS1-h5uPDD6enleFT4wETwq4bDKtWiAFF6OlQNhUc6ybeJUbqubrHQv3b6Xf0Ck-kdsI0JG6YxBWh7emep8zItkTwx5xCrgVHp90njLx16PQWdiLuOKlig30h7eVE208bIJeREYXy3CcIWEX8jsE1j9P4vq2iuwgBjludU1gRKkRfLCuRCKr7heFMZUTeiB--0UVtYrW0J_vVoPIo0vYal7eACudV"
                    />
                    
                    <div className="inline-flex items-center gap-xs px-sm py-xs border border-primary/30 bg-primary/5 rounded-full mb-md">
                      <span className="material-symbols-outlined text-primary text-sm">
                        {slide.badgeIcon}
                      </span>
                      <span className="font-sans text-label-md text-primary font-semibold tracking-wider uppercase">
                        {slide.badgeText}
                      </span>
                    </div>
                    
                    <h1 className="font-sans text-display-lg text-on-surface mb-sm leading-tight font-bold tracking-tight relative z-10">
                      {slide.title}
                    </h1>
                    
                    <p className="font-sans text-body-lg text-on-surface-variant mb-xl max-w-[448px] leading-relaxed">
                      {slide.desc}
                    </p>
                  </div>
                  
                  <div className="flex gap-md mt-auto">
                    <Link
                      href={slide.ctaLink}
                      className="bg-primary text-on-primary font-sans text-label-md px-xl py-sm rounded hover:bg-primary-container transition-micro uppercase tracking-wider shadow-md inline-block select-none"
                    >
                      {slide.ctaText}
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Card Deck perspective slider */}
          <div className="lg:col-span-7 relative h-[500px] flex items-center justify-center lg:justify-end perspective-1000 w-full mt-xl lg:mt-0">
            <div className="relative w-full max-w-[700px] h-[450px]">
              {slides.map((slide, idx) => (
                <div
                  key={idx}
                  className={getCardClass(idx)}
                  style={slide.style}
                >
                  <img
                    alt={slide.desc}
                    className="w-full h-full object-cover select-none pointer-events-none"
                    src={slide.imgSrc}
                  />
                  {/* Glitch Overlay Effect */}
                  <div className="glitch-scan"></div>
                  
                  {/* Telemetry data overlay */}
                  <div
                    className={`absolute ${slide.calloutPos} tech-callout-panel p-sm rounded-lg flex flex-col gap-xs z-20 backdrop-blur-md select-none`}
                  >
                    <span className="font-sans text-[10px] text-primary-fixed uppercase font-bold tracking-wider">
                      {slide.calloutBadge}
                    </span>
                    <span className="font-mono text-[12px] font-semibold tracking-wider uppercase text-white">
                      {slide.calloutText}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* High-Precision Slide Controls */}
      <div className="absolute bottom-lg left-0 right-0 flex justify-center items-center gap-lg z-30 max-w-max-width mx-auto px-margin-mobile instrument-nav select-none">
        <div className="flex items-center gap-sm bg-surface-container-lowest/90 backdrop-blur-md px-md py-sm rounded-full border border-outline-variant/50 shadow-lg">
          <button
            onClick={handlePrev}
            disabled={isAnimating}
            className="w-8 h-8 rounded-full flex items-center justify-center text-primary hover:bg-primary/10 transition-micro cursor-pointer focus:outline-none"
            aria-label="Previous Slide"
          >
            <span className="material-symbols-outlined text-sm font-semibold">arrow_back_ios_new</span>
          </button>
          
          <div className="flex gap-2 mx-md items-center h-4" id="slide-indicators">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => handleIndicator(idx)}
                disabled={isAnimating}
                className={`instrument-dot h-2 rounded-full cursor-pointer focus:outline-none ${
                  idx === currentSlide ? "instrument-dot active w-6 bg-primary" : "w-2 bg-outline-variant"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              ></button>
            ))}
          </div>
          
          <button
            onClick={handleNext}
            disabled={isAnimating}
            className="w-8 h-8 rounded-full flex items-center justify-center text-primary hover:bg-primary/10 transition-micro cursor-pointer focus:outline-none"
            aria-label="Next Slide"
          >
            <span className="material-symbols-outlined text-sm font-semibold">arrow_forward_ios</span>
          </button>
        </div>
      </div>
    </section>
  );
}
