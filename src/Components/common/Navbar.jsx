import { useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import MobileMenu from "./MobileMenu";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = useMemo(
    () => [
      { name: "Home", href: "#home", id: "home" },
      { name: "Experience", href: "#experience", id: "experience" },
      { name: "My Skills", href: "#skills", id: "skills" },
      { name: "Interests", href: "#interests", id: "interests" },
      { name: "Education", href: "#education", id: "education" },
      { name: "Projects", href: "#projects", id: "projects" },
    ],
    [],
  );

  const onScroll = (id) => {
    if (location.pathname !== "/") {
      navigate(`/#${id}`);
      setIsOpen(false);
      return;
    }

    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-[9999]">
      <div className="mx-auto w-full">
        <div className="flex items-center justify-between px-5 py-2 md:py-3 bg-neutral-900/80 backdrop-blur-md">
          {" "}
          <Link
            to="/"
            className="text-sm font-semibold uppercase tracking-[0.2em] text-neutral-100"
          >
            Janith Wijethunga
          </Link>
          <div className="hidden items-center gap-4 md:flex lg:mr-28 lg:gap-6">
            {navItems.map((item) => (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => onScroll(item.id)}
                  className="text-sm font-medium text-neutral-300 transition hover:text-neutral-100"
                >
                  {item.name}
                </button>
              </div>
            ))}
          </div>
          <div className="hidden items-center gap-3 md:flex">
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <button
                as="button"
                type="button"
                onClick={() => onScroll("contact")}
              >
                Contact
              </button>
            </motion.div>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-neutral-700 text-neutral-200 transition hover:bg-neutral-800 md:hidden"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            <span className="text-lg">{isOpen ? "-" : "+"}</span>
          </button>
        </div>
        <MobileMenu
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          items={[
            ...navItems,
            { name: "Contact", href: "#contact", id: "contact" },
          ]}
          onScroll={onScroll}
        />
      </div>
    </nav>
  );
};

export default Navbar;
