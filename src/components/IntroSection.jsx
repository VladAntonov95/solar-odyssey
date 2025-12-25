import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import PlanetInfo from "./PlanetInfo";

gsap.registerPlugin(ScrollTrigger);

function IntroSection({ planet, onExplore }) {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=3000",
          scrub: 1,
          pin: true,
        },
      });

      tl.to(".intro-ui", { opacity: 0, duration: 2 }, 0)
        .to(
          ".bg-video",
          {
            scale: 5,
            duration: 5,
            ease: "none",
            transformOrigin: "50% 40%",
          },
          0
        )
        .to(".bg-video", { opacity: 0, duration: 1 }, 5)
        .to(
          ".planet-section video",
          { scale: 2.5, opacity: 1, duration: 13, ease: "none" },
          7
        )
        .fromTo(
          ".planet-section h1",
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 2 }
        )
        .fromTo(
          ".planet-section .explore-btn",
          { opacity: 0, scale: 0.8 },
          { opacity: 1, scale: 1, duration: 2 }
        )
        .to(
          ".planet-section video",
          {
            scale: 4,
            x: -800,
            opacity: 0,
            duration: 4,
            ease: "power2.in",
          },
          "+=2"
        )
        .to(".planet-section h1", { x: -200, opacity: 0, duration: 2 }, "<")
        .to(".planet-section .explore-btn", { opacity: 0, duration: 2 }, "<");
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="intro-wrap relative w-full h-screen">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="bg-video fixed top-0 left-0 w-full h-full object-cover z-0 pointer-events-none"
        src="/background.mp4"
      ></video>

      <div className="intro-ui fixed top-0 left-0 w-full h-full pointer-events-none z-40 flex flex-col items-center justify-center">
        <h1 className="text-white/90 text-6xl md:text-8xl font-light uppercase tracking-[0.2em] text-center mix-blend-overlay drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]">
          Welcome to <br />
          <span className="font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400">
            The Solar System
          </span>
        </h1>

        <div className="absolute bottom-10 flex flex-col items-center gap-4 opacity-80">
          <span className="text-[10px] uppercase tracking-[0.3em] font-light text-white/70">
            Scroll to Explore
          </span>
          <div className="w-[20px] h-[32px] border border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-[2px] h-[6px] bg-white rounded-full animate-bounce"></div>
          </div>
        </div>
      </div>

      <div className="relative z-10 w-full h-full">
        <PlanetInfo planet={planet} onExplore={onExplore} />
      </div>
    </div>
  );
}

export default IntroSection;
