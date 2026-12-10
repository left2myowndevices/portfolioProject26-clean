import Link from "next/link";
import type { Metadata } from "next";
import BackToTop from "@/components/back-to-top";

export const metadata: Metadata = {
  title: "Case Studies | Jess Draper",
  description: "Selected product design and frontend engineering case studies by Jess Draper.",
};

const caseStudies = [
  {
    number: "01",
    eyebrow: "Component library",
    title: "Turning repeated product patterns into a shared system.",
    summary: "I built reusable components inside application surfaces, then formalized those patterns as a typed, documented React library.",
    detail: "Component APIs, Storybook, accessibility tooling, tests, and package distribution.",
    href: "/case-studies/component-library",
  },
  {
    number: "02",
    eyebrow: "Portfolio design system",
    title: "Building a portfolio that shows how I think and work.",
    summary: "A self-directed design system for presenting product design and frontend engineering work with a clear point of view.",
    detail: "Visual direction, information architecture, responsive behavior, and interaction design.",
    href: "/case-studies/portfolio-system",
  },
  {
    number: "03",
    eyebrow: "Operational tooling concept",
    title: "Making engineering attention easier to act on.",
    summary: "A self-initiated concept for reading maintainability signals across different application surfaces without turning people into metrics.",
    detail: "Evidence-first reporting, cross-language context, and human judgment.",
    href: "/case-studies/engineering-intelligence",
    hidden: true, // Temporarily unlisted; keep the case study available to restore.
  },
  {
    number: "04",
    eyebrow: "EV navigation dashboard · In progress",
    title: "Keeping the next driving decision in view.",
    summary: "An ongoing automotive UX project exploring navigation, charging-stop decisions, and low-battery guidance on a dashboard display.",
    detail: "Three screen studies, information hierarchy, and the tradeoffs still being tested.",
    href: "/case-studies/ev-navigation",
  },
];

const visibleCaseStudies = caseStudies.filter((caseStudy) => !caseStudy.hidden);

export default function CaseStudiesPage() {
  return (
    <main className="case-studies-index">
      <header className="case-study-nav">
        <Link className="case-study-wordmark" href="/">Jess <span>Draper</span></Link>
        <Link className="case-study-back-link case-study-home-link" href="/"><span>↙</span> Home</Link>
      </header>

      <section className="case-studies-index-hero">
        <p className="eyebrow">Case studies</p>
        <h1>Work shaped by clear questions and careful iteration.</h1>
        <p>Selected projects spanning reusable systems, product interfaces, and an ongoing automotive UX exploration.</p>
      </section>

      <section className="case-studies-list" aria-label="Case studies">
        {visibleCaseStudies.map((caseStudy, index) => (
          <article className="case-study-preview" key={caseStudy.href}>
            <p className="case-study-number">{String(index + 1).padStart(2, "0")}</p>
            <div>
              <p className="eyebrow">{caseStudy.eyebrow}</p>
              <h2>{caseStudy.title}</h2>
            </div>
            <div className="case-study-preview-detail">
              <p>{caseStudy.summary}</p>
              <p>{caseStudy.detail}</p>
            </div>
            <Link className="case-study-link" href={caseStudy.href}>Read case study <span>↗</span></Link>
          </article>
        ))}
      </section>
      <BackToTop />
    </main>
  );
}
