"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import ProjectThumb from "./ProjectThumb";

import {
  projects,
  categories,
  categoryToHash,
  hashToCategory,
  type Project,
  type ProjectCategory,
} from "@/data/projects";

type Filter = "All" | ProjectCategory;

const filters: Filter[] = ["All", ...categories];

export default function ProjectsTabs() {
  const [activeTab, setActiveTab] = useState<Filter>("All");
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [showAll, setShowAll] = useState(false);
  const LIMIT = 6;

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "");

      // Supports #security and #projects-security. The pre-rename slugs
      // (cybersecurity, leadership) are aliased in hashToCategory because
      // Zuhair's printed resume links to #projects-cybersecurity.
      let category: ProjectCategory | undefined;

      if (hash.startsWith("projects-")) {
        category = hashToCategory[hash.replace("projects-", "")];

        const projectsSection = document.getElementById("projects");
        if (projectsSection) {
          setTimeout(() => {
            projectsSection.scrollIntoView({ behavior: "smooth" });
          }, 100);
        }
      } else {
        category = hashToCategory[hash];
      }

      if (category) setActiveTab(category);
    };

    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const handleTabChange = (filter: Filter) => {
    setActiveTab(filter);
    setShowAll(false);
    const hash =
      filter === "All" ? "#projects" : `#projects-${categoryToHash[filter]}`;
    window.history.pushState(null, "", hash);
  };

  // Keyed by title, not index: indices are reused across filters, so an
  // index-keyed set would carry expansion state onto unrelated cards.
  const toggleCard = (title: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(title)) next.delete(title);
      else next.add(title);
      return next;
    });
  };

  const visible =
    activeTab === "All"
      ? projects
      : projects.filter((project) => project.category === activeTab);
  const shown = showAll ? visible : visible.slice(0, LIMIT);
  const hidden = visible.length - shown.length;

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => handleTabChange(filter)}
            aria-pressed={activeTab === filter}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors border ${
              activeTab === filter
                ? "bg-fg text-bg border-fg"
                : "border-line-strong text-fg-muted hover:text-fg hover:border-line-strong"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Mobile: horizontal scroll */}
      <div className="md:hidden overflow-x-auto -mx-4 px-4 pb-4">
        <div className="flex items-start gap-4" style={{ width: "max-content" }}>
          {visible.map((project) => (
            <div
              key={project.title}
              style={{ width: "85vw", maxWidth: "400px" }}
              className="flex"
            >
              <ProjectCard
                project={project}
                isExpanded={expanded.has(project.title)}
                onToggle={() => toggleCard(project.title)}
                compact
              />
            </div>
          ))}
        </div>
      </div>

      {/* Desktop: grid */}
      <div className="hidden md:grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3 items-start">
        {shown.map((project) => (
          <ProjectCard
            key={project.title}
            project={project}
            isExpanded={expanded.has(project.title)}
            onToggle={() => toggleCard(project.title)}
          />
        ))}
      </div>

      {visible.length > LIMIT && (
        <div className="hidden md:flex justify-center mt-8">
          <button onClick={() => setShowAll((v) => !v)} className="btn-ghost" aria-expanded={showAll}>
            {showAll ? "Show fewer ↑" : `Show ${hidden} more ↓`}
          </button>
        </div>
      )}
      <p className="md:hidden mt-1 font-mono text-[11px] text-fg-subtle">Swipe for more → · {visible.length} items</p>
    </div>
  );
}

function ProjectCard({
  project,
  isExpanded,
  onToggle,
  compact = false,
}: {
  project: Project;
  isExpanded: boolean;
  onToggle: () => void;
  compact?: boolean;
}) {
  const hasMore = !!project.bodyExtended;

  return (
    <article className="card overflow-hidden flex flex-col w-full group hover:border-line-strong transition-colors">
      {!project.image && project.logo && (
        <div className="relative aspect-[2/1] overflow-hidden border-b border-line bg-surface-2 flex items-center justify-center">
          <div
            className="absolute inset-0"
            style={{ backgroundImage: "radial-gradient(circle at 80% 15%, var(--accent-soft), transparent 60%)" }}
            aria-hidden="true"
          />
          <span className="relative w-24 h-24 rounded-2xl bg-white border border-line shadow-md overflow-hidden flex items-center justify-center">
            <Image src={project.logo} alt="" width={96} height={96} className="object-contain p-2 w-full h-full" />
          </span>
        </div>
      )}
      {!project.image && !project.logo && project.thumb && (
        <div className="relative aspect-[2/1] overflow-hidden border-b border-line">
          <ProjectThumb kind={project.thumb} badges={project.badges} />
        </div>
      )}
      {project.image && (
        <div className="relative aspect-[2/1] overflow-hidden border-b border-line">
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes="(min-width: 1024px) 24rem, (min-width: 768px) 45vw, 85vw"
            className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
          />
          {project.logo && (
            <span className="absolute left-3 bottom-3 w-10 h-10 rounded-xl bg-white border border-line shadow-md overflow-hidden flex items-center justify-center">
              <Image src={project.logo} alt="" width={40} height={40} className="object-contain p-1 w-full h-full" />
            </span>
          )}
        </div>
      )}

      <div className={`flex flex-col grow ${compact ? "p-5" : "p-6"}`}>
        <div className="flex items-center justify-between gap-3 mb-3">
          <span className="font-mono text-[11px] uppercase tracking-wider text-accent">{project.category}</span>
          {project.timeline && (
            <span className="font-mono text-[11px] uppercase tracking-wider text-fg-subtle">{project.timeline}</span>
          )}
        </div>

        <h3 className="font-display text-2xl font-medium leading-snug mb-2">{project.title}</h3>

        <div className="grow">
          <p className="text-[15px] text-fg-body mb-3 leading-relaxed">{project.body}</p>

          {isExpanded && (
            <>
              {project.bodyExtended && (
                <p className="text-sm text-fg-muted mb-3 leading-relaxed">{project.bodyExtended}</p>
              )}
              <p className="text-xs text-fg-subtle mb-3">{project.meta}</p>
            </>
          )}

          {hasMore && (
            <button
              onClick={onToggle}
              aria-expanded={isExpanded}
              className="py-2 -mt-2 mb-2 text-sm font-semibold text-fg hover:text-accent transition-colors"
            >
              {isExpanded ? "Show less ↑" : "Read more ↓"}
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>

        {project.links && project.links.length > 0 && (
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            {project.links.map((link) => (
              <a key={link.label} href={link.url} target="_blank" rel="noreferrer" className="link-arrow">
                {link.label} ↗
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
