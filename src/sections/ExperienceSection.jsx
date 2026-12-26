import { motion } from "framer-motion";
import Container from "../Components/ui/Container";
import SectionHeader from "../Components/ui/SectionHeader";
import Card from "../Components/ui/Card";
import { fadeUp } from "../utils/motion";

// Oldest first. To add a job, copy one block and change the text.
const experience = [
  {
    role: "Intern Software Engineer",
    company: "Boswin Group (Pvt) Ltd",
    focus: "Frontend & UI/UX",
    date: "Sep 2024 - Sep 2025",
    points: [
      "Built responsive, accessible UI components with React.js, JavaScript and Tailwind CSS from Figma wireframes.",
      "Contributed to the backend by building REST APIs with Node.js and Express.js, and tested them with Postman.",
      "Used Firebase for backend services and real-time data.",
      "Worked with Git feature branches and pull requests.",
    ],
    tech: [
      "React.js",
      "JavaScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "Firebase",
      "Figma",
      "Postman",
      "Git",
    ],
  },
  {
    role: "Operation Officer",
    company: "PortCity Digital (Pvt) Ltd",
    date: "Aug 2026 - Oct 2026",
    points: [
      "Monitored and verified financial transactions, checked transaction logs and tracked requests on a web platform.",
    ],
  },
];

// Draws the line from top to bottom when the timeline comes into view
const drawLine = {
  hidden: { scaleY: 0 },
  visible: { scaleY: 1, transition: { duration: 1.2, ease: "easeOut" } },
};

const ExperienceSection = () => {
  return (
    <section id="experience" className="scroll-mt-16 py-20">
      <Container className="space-y-10">
        <SectionHeader title="Work Experience" />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="relative"
        >
          {/* Vertical line */}
          <motion.div
            variants={drawLine}
            aria-hidden="true"
            className="absolute bottom-0 left-[7px] top-2 w-0.5 origin-top bg-gradient-to-b from-primary-500 via-primary-700 to-transparent md:left-[215px]"
          />

          <ol className="space-y-10">
            {experience.map((job) => (
              <motion.li
                key={`${job.company}-${job.date}`}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="relative pl-9 md:pl-[256px]"
              >
                {/* Dot on the line */}
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-1 h-4 w-4 rounded-full border-4 border-neutral-900 bg-primary-500 ring-2 ring-primary-500 md:left-[208px] md:top-8"
                />

                {/* Date: above the card on phones, left of the line on desktop */}
                <p className="mb-3 text-sm font-semibold text-primary-400 md:absolute md:left-0 md:top-[30px] md:mb-0 md:w-[184px] md:text-right">
                  {job.date}
                </p>

                <Card className="space-y-5">
                  <div className="space-y-1">
                    <h3 className="text-xl font-semibold text-neutral-100 md:text-2xl">
                      {job.role}
                    </h3>
                    <p className="text-base text-neutral-300">{job.company}</p>
                    {job.focus && (
                      <p className="text-sm text-neutral-400">{job.focus}</p>
                    )}
                  </div>

                  <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-neutral-300 marker:text-primary-500">
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>

                  {job.tech && (
                    <div className="flex flex-wrap gap-2">
                      {job.tech.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-neutral-800 bg-neutral-900 px-3 py-1.5 text-xs font-semibold text-neutral-200"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  )}
                </Card>
              </motion.li>
            ))}
          </ol>
        </motion.div>
      </Container>
    </section>
  );
};

export default ExperienceSection;