import type { Metadata } from "next";
import SiteFooter from "../SiteFooter";
import SiteNav from "../SiteNav";
import ProjectForm from "./ProjectForm";

export const metadata: Metadata = {
  title: "Start a Website or Agency Project | Couture House Co.",
  description: "Share your salon, beauty, organization or agency website brief with Couture House Co. Include your platform and proposal deadline when relevant.",
  alternates: { canonical: "/start-a-project/" },
  openGraph: {
    title: "Start a Website or Agency Project | Couture House Co.",
    description: "Share your salon, beauty, organization or agency website brief with Couture House Co. Include your platform and proposal deadline when relevant.",
    url: "/start-a-project/",
    type: "website",
    images: [{ url: "/og-v2.png", width: 1536, height: 1024, alt: "Start a project with Couture House Co." }],
  },
  twitter: { card: "summary_large_image", title: "Start a Website or Agency Project | Couture House Co.", description: "Share your salon, beauty, organization or agency website brief with Couture House Co. Include your platform and proposal deadline when relevant.", images: ["/og-v2.png"] },
};

export default function StartProjectPage() {
  return (
    <main className="start-page">
      <div className="grain" aria-hidden="true" />
      <SiteNav />

      <header className="start-hero section-pad">
        <span className="kicker">Start a project / Couture House Co.</span>
        <h1 aria-label="Bring the vision.">BRING THE<br /><em>VISION.</em></h1>
        <div><p>Tell us what you are building, where the business is getting stuck and what the next chapter should feel like.</p><span>Websites / Apps<br />Workflows + Automation<br />Content + Music</span></div>
      </header>

      <section className="project-form-section section-pad" id="project-form">
        <div className="project-form-intro"><span>01 / The brief</span><h2>LET&apos;S FIND<br />THE RIGHT<br /><em>WAY IN.</em></h2><p>You do not need a perfect brief. A clear ambition and a little context are enough to begin. We’ll review your inquiry and reply with the next step.</p></div>
        <ProjectForm />
      </section>

      <section className="start-expect section-pad">
        <span className="kicker">What happens next</span>
        <div><article><span>01</span><h3>We read closely.</h3><p>Your inquiry is reviewed for the goal, fit and most useful starting point.</p></article><article><span>02</span><h3>We reply thoughtfully.</h3><p>We’ll reply with next questions or a conversation link.</p></article><article><span>03</span><h3>We shape the path.</h3><p>If the fit is right, we recommend a scope, rhythm and clear next step.</p></article></div>
        <p className="start-direct-contact">Prefer email? Write directly to <a href="mailto:hello@couturehouse.co">hello@couturehouse.co</a>.</p>
      </section>

      <SiteFooter />
    </main>
  );
}
