import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowRight, FiExternalLink, FiGithub } from "react-icons/fi";
import Container from "./Container";
import SectionHeader from "./SectionHeader";
import { fadeUp } from "../../utils/motion";
import { PROJECT_CATEGORIES } from "../../data/projects";

// "name" must match the project's name in src/data/projects.js.
// Pictures and links are read from that file.
const featured = [
  {
    name: "Jobright",
    title: "Jobright",
    label: "Full-stack web app",
    summary:
      "A job application tracker with a drag-and-drop Kanban board, secure sign-in and resume file storage.",
    tech: ["Next.js", "TypeScript", "Firestore", "Better-Auth", "Cloudinary"],
    imagePosition: "object-top",
  },
  {
    name: "RFID-Based IoT Robot for Cucumber Polytunnels",
    title: "Autonomous Agricultural Robot",
    label: "Final-year research, 4-member team",
    summary:
      "A robot that finds cucumber plants in a polytunnel and sprays only the diseased ones. I built the robot and the leaf detection model.",
    tech: ["ESP32", "Arduino", "YOLOv8", "Firebase"],
    imagePosition: "object-[50%_70%]",
    details: true,
  },
  {
    name: "Courier Service Management System",
    title: "Courier Service Management System",
    label: "Group project",
    summary:
      "The courier part of a polytunnel management system. I built driver management, delivery management and real-time driver tracking.",
    tech: ["MongoDB", "Express.js", "React", "Node.js"],
    imagePosition: "object-left",
  },
];

const allProjects = PROJECT_CATEGORIES.flatMap((category) => category.projects);

// Same rule as the project details page uses for its address
const createSlug = (name) =>
  name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

// Asks Cloudinary for a smaller picture so the page loads faster
const smallImage = (url) =>
  url.replace("/image/upload/", "/image/upload/f_auto,q_auto,w_900/");

const linkStyle =
  "inline-flex items-center gap-2 text-sm font-semibold text-neutral-200 transition-colors hover:text-primary-400";

const FeaturedProjects = () => {
  return (
    <section id="projects" className="scroll-mt-12 py-20">
      <Container className="space-y-10">
        <SectionHeader title="Featured Projects" />

        <div className="mx-auto grid max-w-xl gap-6 lg:max-w-none lg:grid-cols-3">
          {featured.map((item) => {
            const project = allProjects.find((p) => p.name === item.name);
            if (!project) return null;

            return (
              <motion.article
                key={item.name}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="group flex flex-col overflow-hidden rounded-3xl border border-neutral-800 bg-neutral-900/70"
              >
                <div className="aspect-video overflow-hidden bg-neutral-800">
                  <img
                    src={smallImage(project.image)}
                    alt={`${item.title} preview`}
                    loading="lazy"
                    className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${item.imagePosition}`}
                  />
                </div>

                <div className="flex flex-1 flex-col gap-4 p-6">
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-primary-400">
                      {item.label}
                    </p>
                    <h3 className="text-xl font-semibold text-neutral-100">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-base leading-relaxed text-neutral-300">
                    {item.summary}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {item.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-neutral-800 bg-neutral-900 px-3 py-1 text-xs font-semibold text-neutral-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex flex-wrap gap-x-6 gap-y-3 border-t border-neutral-800 pt-4">
                    {project.liveLink && (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${item.title} live site`}
                        className={linkStyle}
                      >
                        <FiExternalLink aria-hidden="true" /> Live site
                      </a>
                    )}
                    {item.details && (
                      <Link
                        to={`/projects/${createSlug(project.name)}`}
                        aria-label={`${item.title} details`}
                        className={linkStyle}
                      >
                        <FiArrowRight aria-hidden="true" /> Details
                      </Link>
                    )}
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${item.title} on GitHub`}
                      className={linkStyle}
                    >
                      <FiGithub aria-hidden="true" /> GitHub
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default FeaturedProjects;