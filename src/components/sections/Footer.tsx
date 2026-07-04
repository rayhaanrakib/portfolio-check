"use client";

import { Mail, Heart } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import type { Profile } from "@/lib/types";
import { cn } from "@/lib/utils";

interface FooterProps {
  profile: Profile;
}

export function Footer({ profile }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 px-4 py-10 md:px-6 lg:px-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
        <div className="text-center md:text-left">
          <p className="font-display text-lg font-semibold text-white">
            {profile.name}
            <span className="text-accent">.</span>
          </p>
          <p className="mt-1 text-sm text-text-muted">
            {profile.designation} — {profile.location}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full glass p-2.5 text-text-secondary transition-colors hover:text-white"
            aria-label="GitHub"
          >
                <FaGithub size={18} />
              </a>
              <a
                href={profile.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "rounded-full glass p-2.5 text-text-secondary transition-colors hover:text-white",
                  profile.linkedInUrl === "#" && "opacity-60"
                )}
                aria-label="LinkedIn"
              >
                <FaLinkedin size={18} />
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="rounded-full glass p-2.5 text-text-secondary transition-colors hover:text-white"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
        </div>

        <p className="flex items-center gap-1 text-xs text-text-muted">
          © {year} {profile.name}. Built with{" "}
          <Heart size={12} className="text-accent" fill="currentColor" /> and
          a lot of coffee.
        </p>
      </div>
    </footer>
  );
}
