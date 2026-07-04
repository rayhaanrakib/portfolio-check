"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/utils";

const navItems = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "journey", label: "Journey" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Connect" },
];

const sectionIds = navItems.map((i) => i.id);

interface NavbarProps {
  name: string;
  githubUrl: string;
  linkedInUrl: string;
}

export function Navbar({ name, githubUrl, linkedInUrl }: NavbarProps) {
  const { scrollTo } = useSmoothScroll();
  const activeId = useActiveSection(sectionIds, 0.45);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setHidden(y > lastScrollY && y > 120);
      setLastScrollY(y);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    scrollTo(`#${id}`);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: hidden ? -100 : 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="nav-blur fixed top-0 left-0 right-0 z-50 border-b border-white/[0.08]"
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6 lg:px-8">
          <button
            onClick={() => handleNavClick("hero")}
            className="font-display text-lg font-semibold tracking-tight text-white focus:outline-none"
            aria-label="Go to top"
          >
            {name
              .split(" ")
              .map((n) => n[0])
              .join("")}
            <span className="text-accent">.</span>
          </button>

          <ul className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => handleNavClick(item.id)}
                    className={cn(
                      "relative px-3 py-2 text-sm font-medium transition-colors duration-200",
                      isActive
                        ? "text-white"
                        : "text-text-secondary hover:text-white"
                    )}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {item.label}
                    {isActive && (
                      <span className="absolute bottom-1 left-3 right-3 h-px bg-accent" />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="hidden lg:flex items-center gap-3">
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full p-2 text-text-secondary transition-colors hover:text-white"
              aria-label="GitHub profile"
            >
              <FaGithub size={18} />
            </a>
            <a
              href={linkedInUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full p-2 text-text-secondary transition-colors hover:text-white"
              aria-label="LinkedIn profile"
            >
              <FaLinkedin size={18} />
            </a>
            <button
              onClick={() => handleNavClick("contact")}
              className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-black transition-transform hover:scale-105 focus:scale-105"
            >
              Let&apos;s Connect
            </button>
          </div>

          <button
            className="lg:hidden rounded-full p-2 text-text-secondary hover:text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-4 top-[80px] z-50 glass-card rounded-2xl p-5 lg:hidden"
          >
            <ul className="flex flex-col gap-2">
              {navItems.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => handleNavClick(item.id)}
                      className={cn(
                        "w-full rounded-lg px-4 py-3 text-left text-sm font-medium transition-colors",
                        isActive
                          ? "bg-white/8 text-white"
                          : "text-text-secondary hover:bg-white/5 hover:text-white"
                      )}
                    >
                      {item.label}
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 flex items-center gap-3 border-t border-white/10 pt-4">
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-text-secondary hover:text-white"
              >
                <FaGithub size={16} /> GitHub
              </a>
              <a
                href={linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-text-secondary hover:text-white"
              >
                <FaLinkedin size={16} /> LinkedIn
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
