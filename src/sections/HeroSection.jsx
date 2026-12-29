import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Container from "../Components/ui/Container";
import Button from "../Components/ui/Button";
import { heroContent } from "../data/hero";
import AboutSection from "./AboutSection";

gsap.registerPlugin(ScrollTrigger);

const cards = [
  {
    title: "UI/UX Designer",
    img: "https://res.cloudinary.com/dksfpirc6/image/upload/v1771135548/mobile_vdrqpm.webp",
    top: "-top-10",
    left: "left-6",
    z: "z-20",
  },
  {
    title: "Web Developer",
    img: "https://res.cloudinary.com/dksfpirc6/image/upload/v1771135533/webdev_prqyhr.webp",
    top: "top-32",
    left: "right-0",
    z: "z-10",
  },
  {
    title: "Frontend Developer",
    img: "https://res.cloudinary.com/dksfpirc6/image/upload/v1771135543/frontenddev_fivxld.webp",
    top: "-bottom-16",
    left: "left-10",
    z: "z-0",
  },
];

export default function HeroAboutScroll() {
  const sectionRef = useRef(null);
  const heroTextRef = useRef(null);
  const aboutTextRef = useRef(null);
  const imageWrapRef = useRef(null);
  const cardsWrapRef = useRef(null);
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const heroText = heroTextRef.current;
    const aboutText = aboutTextRef.current;
    const imageWrap = imageWrapRef.current;
    const cardsWrap = cardsWrapRef.current;

    if (!section || !heroText || !aboutText || !imageWrap || !cardsWrap) return;

    const ctx = gsap.context(() => {
      const cardEls = gsap.utils.toArray(
        cardsWrap.querySelectorAll("[data-card]"),
      );

      // ✅ Initial: about is positioned below (not hidden via opacity)
      gsap.set(heroText, { y: 0 });
      gsap.set(imageWrap, { x: 0, scale: 1, rotate: 0 });
      gsap.set(cardEls, { y: 0 });

      // ✅ Clip containers so text "leaves" naturally (no fading)
      // Ensure both layers are clipped within left column box
      // (CSS also set below in JSX: overflow-hidden)
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        gsap.set(aboutText, { y: 500 }); // starts below (desktop only)

        const computeRightCornerX = () => {
          const container = containerRef.current;
          if (!container) return 0;

          const currentX = gsap.getProperty(imageWrap, "x") || 0;
          const containerRect = container.getBoundingClientRect();
          const imgRect = imageWrap.getBoundingClientRect();
          const containerPadding = 24; // px-6

          // 🎯 CHANGE THIS VALUE TO ADJUST THE STOP POSITION:
          const extraOffset = 100; // Adjust this in pixels!

          // targetRight determines where the right edge of the image lands:
          const targetRight =
            containerRect.right - containerPadding - extraOffset;
          const baseImgRight = imgRect.right - currentX;

          return targetRight - baseImgRight;
        };

        const computeCardsUpY = () => {
          // cards go fully out above viewport
          return -(window.innerHeight * 1.2);
        };

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=200%",
            scrub: true,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // ✅ Cards go UP out of view
        tl.to(
          cardEls,
          {
            y: () => computeCardsUpY(),
            ease: "none",
            stagger: 0.06,
          },
          0,
        );

        // ✅ Hero text goes UP out (real movement)
        tl.to(
          heroText,
          {
            y: -500,
            ease: "none",
          },
          0,
        );

        // ✅ About text comes FROM DOWN (real movement)
        tl.to(
          aboutText,
          {
            y: 0,
            ease: "none",
          },
          0,
        );

        // ✅ Hero image to RIGHT CORNER
        tl.to(
          imageWrap,
          {
            x: () => computeRightCornerX(),
            ease: "none",
            duration: 0.5, // 👈 Finishes at 50% of the timeline scroll distance
          },
          0, // Starts at scroll start (time 0)
        );

        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
        };
      });

      // Mobile and tablet: no pinning, the content just scrolls normally

      return () => mm.revert();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <div id="home" className="absolute top-0" />
      <section
        ref={sectionRef}
        className="relative overflow-hidden pb-16 pt-28 lg:flex lg:h-screen lg:items-center lg:pt-32"
      >
        {/* background blobs */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-24 top-10 h-64 w-64 rounded-full bg-primary-500/20 blur-3xl" />
          <div className="absolute right-0 top-24 h-72 w-72 rounded-full bg-neutral-800/50 blur-3xl" />
          <div className="absolute left-1/2 top-24 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-neutral-900/20" />
        </div>

        <Container ref={containerRef} className="relative">
          <div className="grid items-center gap-8 lg:gap-12 lg:grid-cols-[1fr_1.1fr_1fr]">
            {/* LEFT — clip area */}
            <div className="relative text-center lg:min-h-[360px] lg:overflow-hidden lg:text-left">
              {/* HERO layer */}
              <div
                ref={heroTextRef}
                className="space-y-6 will-change-transform"
              >
                <p className="text-sm font-medium text-primary-500">
                  {heroContent.greeting}
                </p>

                <h1 className="text-4xl font-semibold text-neutral-100 md:text-5xl lg:text-[2.5rem] lg:leading-tight xl:text-display-1">
                  {heroContent.name}
                </h1>

                <p className="text-base text-neutral-300 md:text-body-lg">
                  {heroContent.subtitle}
                </p>

                <p className="text-base text-neutral-300 md:text-body-lg">
                  {heroContent.bio}
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                  <Button as="a" href="#contact" variant="primary">
                    Contact Me
                  </Button>
                  <Button as="a" href="#projects" variant="secondary">
                    View My Work
                  </Button>
                </div>
              </div>

              {/* ABOUT layer (starts below; slides up) */}
            </div>
            <div
              ref={aboutTextRef}
              className="order-last -mx-6 will-change-transform lg:absolute lg:inset-0 lg:order-none lg:mx-0"
            >
              <AboutSection />
            </div>

            {/* CENTER — image */}
            <div className="relative order-first mx-auto flex w-full max-w-[440px] justify-center lg:order-none lg:justify-start">
              <div
                ref={imageWrapRef}
                className="relative h-56 w-56 overflow-hidden rounded-full bg-gradient-to-b from-primary-500 to-neutral-700 ring-4 ring-primary-500/30 will-change-transform md:h-64 md:w-64 lg:aspect-[4/5] lg:h-auto lg:w-full lg:overflow-visible lg:rounded-none lg:bg-none lg:ring-0"
              >
                <img
                  src="https://res.cloudinary.com/dksfpirc6/image/upload/v1771135547/Me_sl9phq.webp"
                  alt={heroContent.name}
                  className="relative h-full w-full select-none object-cover object-top lg:h-auto lg:rounded-3xl"
                  draggable={false}
                  onLoad={() => ScrollTrigger.refresh()} // 👈 Forces GSAP to recalculate with real dimensions
                />
              </div>
            </div>

            {/* RIGHT — cards */}
            <div
              ref={cardsWrapRef}
              className="relative hidden h-[420px] lg:block"
            >
              {cards.map((c) => (
                <div
                  key={c.title}
                  data-card
                  className={`absolute ${c.top} ${c.left} ${c.z} w-44 will-change-transform`}
                >
                  <div className="rounded-3xl border border-neutral-800 bg-neutral-900/70 p-4 shadow-soft backdrop-blur">
                    <div className="overflow-hidden rounded-2xl bg-neutral-800">
                      <img
                        src={c.img}
                        alt={c.title}
                        className="h-36 w-full object-contain"
                      />
                    </div>
                    <div className="mt-3 flex items-center justify-center">
                      <span className="rounded-full border border-neutral-800 bg-neutral-900 px-3 py-1 text-xs font-semibold text-neutral-200 shadow-sm">
                        {c.title}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}