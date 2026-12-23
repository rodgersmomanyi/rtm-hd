"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { SideProject } from "@/lib/sideProjects";

/**
 * The title's link is stretched over the whole card, so the card can hold links of its own above it (z-10).
 * It needs a z-index itself: the faded text (opacity) would otherwise lie on top and swallow the click.
 */
const titleLink = "outline-none after:absolute after:inset-0 after:z-[1] after:rounded-2xl focus-visible:after:outline-2 focus-visible:after:outline-brand-orange";

export function SideProjectCard({ project }: { project: SideProject }) {
  const { title, platform, description, action, href, links } = project;
  const external = href.startsWith("https://");

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      data-cursor-arrow
      className={`group relative flex flex-col justify-between gap-4 border border-[var(--border)] rounded-2xl p-7 md:p-8 hover:border-brand-orange transition-colors duration-300 ${
        links ? "md:col-span-2" : ""
      }`}
    >
      <div>
        <span className="eyebrow text-brand-orange block mb-2">Side Project · {platform}</span>
        <h3
          className="font-display font-bold text-[var(--fg)] group-hover:text-brand-orange transition-colors mb-1"
          style={{ fontSize: "clamp(1.1rem, 2.5vw, 1.5rem)", letterSpacing: "-0.02em" }}
        >
          {external ? (
            <a href={href} target="_blank" rel="noopener" className={titleLink}>
              {title}
            </a>
          ) : (
            <Link href={href} className={titleLink}>
              {title}
            </Link>
          )}
        </h3>
        <p
          className="text-[var(--fg)] opacity-60"
          style={{ fontSize: "0.95rem", lineHeight: 1.6 }}
        >
          {description}
        </p>
      </div>

      {links && (
        <div>
          <h4 className="eyebrow text-[var(--fg)] opacity-60 mb-3">{links.heading}</h4>
          <ul className="flex flex-wrap gap-2.5">
            {links.items.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener"
                  className="relative z-10 inline-flex items-center min-h-11 px-4 rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--fg)] font-bold hover:border-brand-orange hover:text-brand-orange transition-colors duration-200"
                  style={{ fontSize: "0.85rem" }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <span
        aria-hidden="true"
        className="eyebrow text-[var(--fg)] opacity-40 group-hover:text-brand-orange group-hover:opacity-100 transition-all shrink-0"
      >
        {action} {external ? "↗" : "→"}
      </span>
    </motion.div>
  );
}
