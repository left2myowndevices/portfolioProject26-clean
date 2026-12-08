import type { Metadata } from "next";
import Image from "next/image";
import BackToTop from "@/components/back-to-top";
import CaseStudyFacts from "@/components/case-study-facts";
import CaseStudyHeader from "@/components/case-study-header";

export const metadata: Metadata = {
  title: "EV Navigation Dashboard — In Progress | Jess Draper",
  description: "An ongoing automotive UX study of dashboard navigation, charging-stop review, and low-battery guidance.",
};

const screens = [
  {
    number: "01",
    title: "Give the next maneuver priority",
    copy: "I put the exit and distance first, with travel time and estimated arrival charge underneath. The map gives the route context; the guidance panel holds the information needed for the next decision. Charging stops remain available as a separate action so they can be reviewed without replacing the route view.",
    tradeoff: "The open question is how much trip information belongs beside the maneuver. I still need to test whether the hierarchy is readable at a glance on the target display.",
    image: "navigation.png",
    alt: "EV navigation concept showing Exit 14 in 0.8 miles, trip information, a charging-stops action, and a route map.",
    caption: "Navigation dashboard. Route and battery values are illustrative.",
  },
  {
    number: "02",
    title: "Review the charging stop before committing",
    copy: "This screen brings connector type, detour time, estimated arrival charge, and charging duration together beside the route. Start Drive is the primary action, while Change Stop keeps an alternative available. The intent is to make the cost of a stop understandable before the driver commits to it.",
    tradeoff: "These estimates are proposed UI content, not live calculations. The next design pass needs to cover unavailable or stale charger data and explain whether each estimate refers to the charger or the final destination.",
    image: "charging-stops.png",
    alt: "Charging-stop review concept showing a CCS station, four-minute detour, estimated arrival charge, charging time, and Start Drive and Change Stop actions.",
    caption: "Charging-stop review. Station details and estimates are example data.",
  },
  {
    number: "03",
    title: "Keep navigation visible when the battery is low",
    copy: "At 10% battery, the alert moves to the top of the panel while the next exit and its distance stay visible. Find a Charger becomes the primary action, supported by a nearby charger and an estimated arrival charge. The route remains on screen so the warning does not remove the driver's immediate navigation context.",
    tradeoff: "The recovery flow still needs testing: can the driver keep a reachable planned stop or choose another one without losing the original destination? I also need to review the prominence of Dismiss and how the screen should handle an unconfirmed battery estimate.",
    image: "low-battery.png",
    alt: "Low-battery dashboard concept showing a 10% warning, Exit 14 in 0.8 miles, a charger eight miles ahead, estimated charge at arrival, and Find a Charger and Dismiss actions.",
    caption: "Low-battery exploration. The warning and charger values are simulated.",
  },
];

export default function EVNavigationCaseStudyPage() {
  return (
    <main className="case-study-page ev-navigation-case">
      <CaseStudyHeader />
      <section className="case-study-hero">
        <p className="eyebrow">EV navigation dashboard · In progress</p>
        <h1>Keeping the next driving decision in view.</h1>
        <p>An ongoing, self-directed automotive UX project exploring how navigation and charging information can share a dashboard display. These three screen studies focus on what a driver needs next, how a charging stop affects the journey, and what changes when battery charge is low.</p>
      </section>

      <CaseStudyFacts facts={[
        { label: "Role", value: "Interaction design, Figma exploration, and iOS prototyping" },
        { label: "Focus", value: "Navigation hierarchy and charging decisions" },
        { label: "Status", value: "In progress · Design concepts and an early prototype" },
      ]} />

      <section className="case-study-context">
        <div><p className="eyebrow">The design question</p><h2>What needs attention now, and what can wait?</h2></div>
        <div className="case-study-copy">
          <p>The design notes begin with a simple flow: choose a route, review charging stops, then start the drive. I separated planning decisions from guidance and explored how to keep the next maneuver readable when charging information needs attention.</p>
          <p>The screens use an illustrative vehicle-display surround to study the widescreen layout. They are Figma concepts, not a production CarPlay interface or evidence of in-vehicle validation.</p>
        </div>
      </section>

      <section className="case-study-phases" aria-label="Three dashboard design decisions">
        {screens.map((screen) => (
          <article className="case-study-phase" key={screen.number}>
            <div className="case-study-phase-copy">
              <p className="case-study-number">{screen.number}</p>
              <h2>{screen.title}</h2>
              <p>{screen.copy}</p>
              <p>{screen.tradeoff}</p>
            </div>
            <figure>
              <Image src={`/case-studies/ev-navigation/${screen.image}`} alt={screen.alt} width={846} height={610} />
              <figcaption>{screen.caption}</figcaption>
            </figure>
          </article>
        ))}
      </section>

      <section className="case-study-takeaway">
        <p className="eyebrow">Current progress and next checks</p>
        <h2>The hierarchy is defined. The behavior still needs testing.</h2>
        <p>The early iOS prototype supports place search and driving-route previews through MapKit. Charging-stop calculation and arrival battery estimates remain planned work. Next I want to test glance readability, stop selection, and low-battery recovery in a simulator and parked-vehicle setting before drawing conclusions about use while driving.</p>
      </section>
      <BackToTop />
    </main>
  );
}
