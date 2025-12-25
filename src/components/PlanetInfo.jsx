function PlanetInfo({ planet, onExplore }) {
  return (
    <section className="planet-section h-screen w-full flex flex-col items-center justify-center relative overflow-hidden">
      <h1 className="text-8xl font-bold uppercase tracking-tighter z-10 mb-8 overflow-visible">
        {planet.name}
      </h1>

      <video
        src={planet.video}
        alt={planet.name}
        className="w-[80vw] h-[80vh] md:w-[60vw] md:h-[60vw] object-contain z-0 mix-blend-lighten opacity-0"
        autoPlay
        muted
        loop
        playsInline
      />

      <div className="absolute bottom-20 flex flex-col items-center gap-6 z-20">
        <button
          onClick={() => onExplore(planet)}
          className="explore-btn px-14 py-5 bg-white text-black font-bold uppercase rounded-full hover:bg-orange-500 hover:text-white transition-all cursor-pointer pointer-events-auto tracking-[0.3em] text-xs"
        >
          Explore {planet.name}
        </button>
      </div>
    </section>
  );
}

export default PlanetInfo;
