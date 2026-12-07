import Link from "next/link";
import { cognia, featuredProjects } from "@/data/projectData";

const precedentWorkflow = [
  "Flag the Delhi High Court’s Concentrix ruling as set aside.",
  "Link to the Supreme Court’s later Nestlé SA ruling.",
  "Open the supporting passage from the answer’s citation.",
];

export function Featured() {
  return (
    <section
      id="featured"
      aria-labelledby="featured-heading"
      className="scroll-mt-16"
    >
      <h2
        id="featured-heading"
        className="section-heading mb-5 text-xs uppercase tracking-widest text-accent"
      >
        Featured work
      </h2>

      <article className="grid gap-6 border border-border border-l-accent p-5 sm:p-7 md:grid-cols-2 md:gap-9">
        <div>
          <h3 className="text-xl leading-snug text-fg sm:text-2xl">
            {cognia.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-fg/75">
            {cognia.description}
          </p>
          <p className="mt-4 text-sm leading-relaxed tabular-nums text-accent">
            {cognia.result}
          </p>
          <a
            className="link-glow mt-3 inline-flex min-h-[44px] items-center gap-2 text-sm text-fg hover:text-accent"
            href={cognia.link}
          >
            {cognia.linkLabel} <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="border-t border-border pt-5 md:border-l md:border-t-0 md:pl-6 md:pt-0">
          <h4 className="text-sm text-fg">How Cognia checks a precedent</h4>
          <ol className="mt-3 list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-fg/75 marker:text-accent">
            {precedentWorkflow.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      </article>

      <ul className="mt-3 grid gap-3 md:grid-cols-3">
        {featuredProjects.map((project) => (
          <li
            key={project.title}
            className="flex flex-col border border-border p-5"
          >
            <h3 className="text-base leading-snug text-fg">{project.title}</h3>
            <p className="mt-2 text-[13px] leading-relaxed text-fg/75">
              {project.description}
            </p>
            {project.result && (
              <p className="mt-3 text-[13px] leading-relaxed tabular-nums text-accent">
                {project.result}
              </p>
            )}
            {project.detail && (
              <p className="mt-2 text-[13px] leading-relaxed text-fg/75">
                {project.detail}
              </p>
            )}
            <div className="mt-auto pt-2">
              <Link
                className="link-glow inline-flex min-h-[44px] items-center gap-2 text-[13px] text-fg hover:text-accent"
                href={project.link}
              >
                {project.linkLabel}{" "}
                <span aria-hidden="true">
                  {project.link.startsWith("/") ? "→" : "↗"}
                </span>
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
