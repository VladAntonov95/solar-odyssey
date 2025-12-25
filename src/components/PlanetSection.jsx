import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import PlanetInfo from "./PlanetInfo";

gsap.registerPlugin(ScrollTrigger);

function PlanetSection({ planet, onExplore }) {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=2000",
          scrub: 1,
          pin: true,
        },
      });

      tl.fromTo(
        "video",
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 5, ease: "power2.out" }
      )
        .fromTo(
          "h1",
          { scale: 0.5, opacity: 0 },
          { scale: 1, opacity: 1, duration: 2 },
          "-=3"
        )
        .fromTo(
          ".explore-btn",
          { opacity: 0, scale: 0 },
          { opacity: 1, scale: 1, duration: 2 },
          "-=1"
        )
        .to(
          "video",
          {
            scale: 4,
            x: -800,
            opacity: 0,
            duration: 4,
            ease: "power2.in",
          },
          "+=2"
        )
        .to("h1", { x: -300, opacity: 0, duration: 2 }, "<")
        .to(".explore-btn", { opacity: 0, duration: 2 }, "<");
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="planet-wrap relative w-full h-screen">
      <PlanetInfo planet={planet} onExplore={onExplore} />
    </div>
  );
}

export default PlanetSection;
