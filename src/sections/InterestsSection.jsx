import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Container from "../Components/ui/Container";
import SectionHeader from "../Components/ui/SectionHeader";
import { interests } from "../data/interests";

gsap.registerPlugin(ScrollTrigger);

const InterestsSection = () => {
  const sectionRef = useRef(null);
  const cardsWrapRef = useRef(null);
  const particlesRef = useRef(null);

  useLayoutEffect(() => {
    if (!sectionRef.current || !cardsWrapRef.current || !particlesRef.current)
      return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(cardsWrapRef.current.children);
      const particles = gsap.utils.toArray(particlesRef.current.children);

      // Set 3D Context
      gsap.set(sectionRef.current, { perspective: 1500 });
      gsap.set(cardsWrapRef.current, { transformStyle: "preserve-3d" });

      // 🌌 1. BACKGROUND: Rotating Starfield
      const starData = particles.map((el) => {
        const angle = Math.random() * Math.PI * 2;
        const radius = gsap.utils.random(100, window.innerWidth * 0.9);
        const depth = gsap.utils.random(-800, 100);
        const speed = gsap.utils.random(0.3, 1.2);

        gsap.set(el, {
          left: "50%",
          top: "50%",
          xPercent: -50,
          yPercent: -50,
          opacity: gsap.utils.random(0.2, 0.8),
          willChange: "transform",
        });

        return { el, angle, radius, depth, speed };
      });

      const setStarX = particles.map((el) => gsap.quickSetter(el, "x", "px"));
      const setStarY = particles.map((el) => gsap.quickSetter(el, "y", "px"));
      const setStarZ = particles.map((el) => gsap.quickSetter(el, "z", "px"));

      const renderStars = (scrollProgress) => {
        starData.forEach((star, i) => {
          const currentAngle = star.angle + scrollProgress * 5 * star.speed;
          setStarX[i](Math.cos(currentAngle) * star.radius);
          setStarY[i](Math.sin(currentAngle) * star.radius);
          setStarZ[i](star.depth);
        });
      };

      renderStars(0);

      // 💳 2. CARDS: the CSS grid decides where each card ends up.
      // GSAP only scatters them first, then brings them back to the grid.
      const mm = gsap.matchMedia();

      // Small or sideways phones show the plain grid instead
      mm.add("(min-height: 640px), (min-width: 1024px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: () => `+=${window.innerHeight * 2.0}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => renderStars(self.progress),
          },
        });

        cards.forEach((card, i) => {
          const angle = (i / cards.length) * Math.PI * 2;
          const distance = () =>
            Math.max(window.innerWidth, window.innerHeight) * 0.8;

          tl.fromTo(
            card,
            {
              x: () => Math.cos(angle) * distance(),
              y: () => Math.sin(angle) * distance(),
              z: gsap.utils.random(-400, -100),
              rotationX: gsap.utils.random(-45, 45),
              rotationY: gsap.utils.random(-45, 45),
              rotationZ: gsap.utils.random(-30, 30),
              opacity: 0,
            },
            {
              x: 0,
              y: 0,
              z: 0,
              rotationX: 0,
              rotationY: 0,
              rotationZ: 0,
              opacity: 1,
              duration: 80,
              ease: "power3.out",
            },
            0,
          );
        });

        tl.to({}, { duration: 1 });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="interests"
      ref={sectionRef}
      className="relative overflow-hidden bg-neutral-950 text-white select-none"
    >
      {/* 🌌 Rotating Starfield Background */}
      <div
        ref={particlesRef}
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        {Array.from({ length: 200 }).map((_, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-gradient-to-tr from-white to-indigo-300"
            style={{
              width: `${Math.random() * 2.5 + 1}px`,
              height: `${Math.random() * 2.5 + 1}px`,
              boxShadow: Math.random() > 0.8 ? "0 0 6px #ffffff" : "none",
            }}
          />
        ))}
      </div>

      {/* Content Layout */}
      <div className="relative z-10 flex min-h-[100svh] flex-col justify-between pb-8 pt-20 sm:pb-12">
        <Container className="w-full">
          <SectionHeader
            eyebrow="Interests"
            title="Areas I love to build in"
            subtitle="Roles and topics that keep me inspired and curious."
          />
        </Container>
        {/* 💳 Animation Stage Area */}
        <div className="relative my-auto flex w-full flex-grow items-center justify-center px-4 py-6 sm:px-6">
          <div
            ref={cardsWrapRef}
            className="grid w-full max-w-[380px] grid-cols-2 gap-3 sm:max-w-[776px] sm:grid-cols-3 sm:gap-5 lg:gap-7"
          >
            {interests.map((item) => (
              <div
                key={item.name}
                className="group h-[clamp(108px,17svh,140px)] w-full origin-center will-change-transform sm:h-[clamp(130px,23svh,180px)]"
              >
                {/* Neon Outer Border Container */}
                <div className="relative w-full h-full rounded-2xl p-[1px] bg-gradient-to-b from-neutral-800 via-neutral-900 to-neutral-950 group-hover:from-indigo-500 group-hover:via-purple-500 group-hover:to-cyan-400 transition-all duration-500 shadow-2xl group-hover:shadow-[0_0_30px_rgba(99,102,241,0.25)]">
                  {/* Glass Inside Body */}
                  <div className="w-full h-full rounded-[15px] bg-neutral group-hover:bg-neutral-950/95 backdrop-blur-xl flex flex-col items-center justify-center gap-2 px-3 transition-all duration-300 overflow-hidden relative sm:gap-4 sm:px-4">
                    {/* Corner Minimal Dot Decor */}
                    <div className="absolute top-2.5 right-2.5 w-1 h-1 rounded-full bg-neutral-800 group-hover:bg-indigo-400 transition-colors duration-300" />

                    {/* Inner Ambient Glow on Hover */}
                    <div className="absolute -bottom-8 -right-8 w-20 h-20 rounded-full bg-indigo-500/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* 3D Floating Icon wrapper */}
                    <div className="min-h-0 w-full rounded-xl bg-neutral-950/60 border border-neutral-800/80 group-hover:border-neutral-700/60 group-hover:bg-neutral-900/60 shadow-inner group-hover:scale-110 group-hover:-translate-y-1 transition-all duration-300 ease-out">
                      <img
                        src={item.icon}
                        alt={item.name}
                        className="h-[clamp(56px,9.5svh,84px)] sm:h-[clamp(72px,12svh,96px)] w-full rounded-xl object-cover object-top filter drop-shadow-[0_4px_6px_rgba(0,0,0,0.5)]"
                        loading="lazy"
                      />
                    </div>

                    {/* Text Element */}
                    <div className="text-center">
                      <h3 className="text-[11px] font-semibold tracking-wide sm:text-sm text-neutral-400 group-hover:text-white transition-colors duration-300 uppercase">
                        {item.name}
                      </h3>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default InterestsSection;
