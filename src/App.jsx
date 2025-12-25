import { useState, useEffect, useRef } from "react";
import Lenis from "@studio-freight/lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import IntroSection from "./components/IntroSection";
import PlanetSection from "./components/PlanetSection";

gsap.registerPlugin(ScrollTrigger);

import { PLANETS } from "./data/planets";

const SUN = PLANETS[0];
const OTHER_PLANETS = PLANETS.slice(1);

function App() {
  const [selectedPlanet, setSelectedPlanet] = useState(null);
  const lenisRef = useRef(null);

  const handleNext = () => {
    if (!selectedPlanet) return;

    const currentIndexInArray = PLANETS.findIndex(
      (p) => p.name === selectedPlanet.name
    );
    const nextIndex = currentIndexInArray + 1;

    if (nextIndex < PLANETS.length) {
      setSelectedPlanet(PLANETS[nextIndex]);
    }
  };

  useEffect(() => {
    const lenis = new Lenis();
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
    };
  }, []);

  return (
    <div className="relative w-full bg-[#050505] min-h-screen overflow-x-hidden">
      <IntroSection planet={SUN} onExplore={setSelectedPlanet} />
      {OTHER_PLANETS.map((planet) => (
        <PlanetSection
          key={planet.name}
          planet={planet}
          onExplore={setSelectedPlanet}
        />
      ))}
      <section className="h-screen w-full flex items-center justify-center relative z-10">
        <div className="text-center">
          <h2 className="text-white/50 text-xs md:text-sm uppercase tracking-[0.5em] mb-6">
            You have reached the edge
          </h2>
          <h1 className="text-4xl md:text-6xl text-white font-thin uppercase tracking-[0.2em] mb-12">
            Journey Complete
          </h1>
          <button
            onClick={() => lenisRef.current?.scrollTo(0, { duration: 5 })}
            className="px-10 py-4 border border-white/20 rounded-full text-white/80 hover:bg-white hover:text-black hover:scale-110 transition-all cursor-pointer uppercase tracking-[0.2em] text-xs"
          >
            Warp to Beginning
          </button>
        </div>
      </section>
      {selectedPlanet && (
        <div className="fixed inset-0 z-50 flex flex-col md:flex-row bg-black/95 backdrop-blur-2xl animate-in fade-in zoom-in duration-500 overflow-hidden">
          <button
            onClick={() => setSelectedPlanet(null)}
            className="absolute top-6 left-6 md:top-10 md:left-10 text-white border border-white/20 px-6 py-2 md:px-8 md:py-3 rounded-full hover:bg-white hover:text-black transition-all cursor-pointer uppercase tracking-widest text-[10px] md:text-sm z-[60]"
          >
            Back to Galaxy
          </button>

          <button
            onClick={() => handleNext()}
            className="absolute top-6 right-6 md:top-10 md:right-10 text-white border border-white/20 px-6 py-2 md:px-8 md:py-3 rounded-full hover:bg-white hover:text-black transition-all cursor-pointer uppercase tracking-widest text-[10px] md:text-sm z-[60]"
          >
            Next Planet
          </button>

          <div className="w-full md:w-1/2 h-1/2 md:h-full relative flex items-center justify-center p-10 bg-gradient-to-b from-transparent to-black/20">
            <h2 className="absolute text-[20vw] font-black uppercase tracking-tighter opacity-5 select-none text-white pointer-events-none">
              {selectedPlanet.name[0]}
            </h2>

            <img
              src={selectedPlanet.photo}
              alt={selectedPlanet.name}
              className="relative z-10 w-full h-full object-contain drop-shadow-[0_0_50px_rgba(255,255,255,0.1)]"
            />
          </div>

          <div className="w-full md:w-1/2 h-1/2 md:h-full flex flex-col justify-center p-8 md:p-20 overflow-y-auto bg-black/20">
            <h2 className="text-4xl md:text-6xl font-light uppercase tracking-[0.2em] text-white mb-8 border-b border-white/10 pb-4">
              {selectedPlanet.name}
            </h2>

            <p className="text-sm md:text-lg text-white/70 font-light leading-relaxed mb-10 max-w-xl">
              {selectedPlanet.details}
            </p>

            <div className="flex gap-4">
              {selectedPlanet.wikiLink && (
                <a
                  href={selectedPlanet.wikiLink}
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-3 border border-white/30 rounded-lg text-white/80 hover:bg-white hover:text-black transition-colors uppercase text-xs tracking-widest"
                >
                  Wikipedia
                </a>
              )}
              {selectedPlanet.youtubeLink && (
                <a
                  href={selectedPlanet.youtubeLink}
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-3 border border-red-500/50 text-red-400 rounded-lg hover:bg-red-600 hover:text-white transition-colors uppercase text-xs tracking-widest"
                >
                  YouTube
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
