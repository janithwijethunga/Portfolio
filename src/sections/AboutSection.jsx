import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Container from "../Components/ui/Container";
import SectionHeader from "../Components/ui/SectionHeader";
import Button from "../Components/ui/Button";
import { fadeUp, stagger } from "../utils/motion";
import { aboutContent } from "../data/about";
import { MdFileDownload } from "react-icons/md";

gsap.registerPlugin(ScrollTrigger);

const AboutSection = ({ aboutImageRef }) => {
  useEffect(() => {
    if (!aboutImageRef?.current) return;

    // Refresh ScrollTrigger in case content changed
    ScrollTrigger.refresh();
  }, [aboutImageRef]);
  return (
    <section id="about" className="py-20">
      <Container className="space-y-4">
        <SectionHeader title={aboutContent.headline} />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]"
        >
          {/* LEFT — text */}
          <motion.div variants={fadeUp} className="space-y-6">
            <div className="space-y-5 text-neutral-300">
              <p className="text-base leading-relaxed">
                I&apos;m an Information Technology graduate from the Sri Lanka
                Institute of Information Technology (SLIIT).
              </p>

              <p className="text-base leading-relaxed">
                I enjoy building full-stack web applications and designing
                interfaces that are simple to use. I also built an autonomous
                farming robot for my final-year research.
              </p>

              <p className="text-base leading-relaxed">
                I&apos;m looking for a team where I can keep learning and build
                useful software.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              {["Full-Stack", "UI/UX", "React", "Node.js"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-neutral-800 bg-neutral-900/70 px-4 py-2 text-xs font-semibold text-neutral-200 shadow-soft backdrop-blur"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="pt-2">
              <Button
                as="a"
                href="/Resume.pdf"
                variant="secondary"
                download="Janith Wijethunga Resume.pdf"
                className="inline-flex items-center gap-2"
              >
                <span>Download CV</span>
                <MdFileDownload className="w-4 h-4 text-neutral-300" />
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
};

export default AboutSection;
