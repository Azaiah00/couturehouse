import { ArrowUpRight } from "lucide-react";
import SiteNav from "../SiteNav";
import SiteFooter from "../SiteFooter";
import Image from "../components/StaticImage";
import { buildPageMetadata } from "../metadata";
import JobBoard from "./JobBoard";
import Workflow from "./Workflow";
import "./studio.css";

export const metadata = buildPageMetadata("Video Editing, Workflow Automation & Apps | Couture House Co.",
  "Watch two campaign edits, try a sample intake workflow and explore a booking portal. Bring a short brief for your brand, agency or organization.", "/studio-services/");

function Action({label, service, agency=false}:{label:string; service:string; agency?:boolean}) {
  return <a className="studio-action" href={"/start-a-project/?service="+service+(agency?"&inquiry=agency":"")}>{label} <ArrowUpRight size={17} aria-hidden="true"/></a>;
}

export default function StudioServices(){
 return <main className="partner-page studio-offers">
  <SiteNav />
  <header className="studio-block studio-lead">
    <div><span className="kicker">Couture House Co. / Studio services</span>
    <h1>From the edit<br/>to the <em>inbox.</em></h1>
    <p>Bring us footage, a repetitive task or an idea for a client portal. Start with one piece of work your team can put to use.</p>
    <a className="studio-action" href="/start-a-project/">Share a brief <ArrowUpRight size={17} aria-hidden="true"/></a></div>
    <div className="studio-index"><a href="#motion">01 &nbsp; Video + campaign design</a><a href="#workflows">02 &nbsp; AI + workflow automation</a><a href="#apps">03 &nbsp; Apps + client portals</a><a href="#audio">04 &nbsp; Music + sound</a><a href="/agency-partners/">Agency partnerships <ArrowUpRight size={18} aria-hidden="true"/></a></div>
  </header>
  <section id="motion" className="studio-block">
    <div><span className="kicker">01 / Creative production</span><h2>A story in<br/><em>one cut.</em></h2>
    <p>Show the finish of a stylist’s work, a maker’s process or the detail that makes a product different. We edit supplied footage into a vertical story with a clear opening, readable captions and an end card.</p>
    <p>Start with one edit and a review pass. We can also plan a series, design campaign graphics or develop an original audio cue. We confirm usage rights, licensing and formats before production.</p>
    <a className="studio-text" href="/video-editing/">View the editing portfolio <ArrowUpRight size={18} aria-hidden="true"/></a>
    <Action service="video" label="Plan an edit"/></div>
    <div><a className="campaign-pair" href="/services/#service-motion-title">
      <Image alt="" width={540} height={960} src="/services/sacrificial-conversations-reel-01-poster.webp" unoptimized />
      <Image alt="" width={540} height={960} src="/services/sacrificial-conversations-reel-02-poster-v2.webp" unoptimized />
      <span>Watch two Sacrificial Conversations films <ArrowUpRight size={17} aria-hidden="true"/></span>
    </a><a className="studio-text" href="/case-studies/sacrificial-conversations/">See the product design and storefront</a></div>
  </section>
  <section id="workflows" className="studio-block studio-night">
    <div><span className="kicker">02 / AI + workflow automation</span><h2>Give every lead<br/><em>a next step.</em></h2>
    <p>We map the handoffs between your inbox, spreadsheet and team. We start with a sample request and show exactly where a missing field, duplicate or sensitive decision should stop the process.</p>
    <p>For an AI pilot, compare a suggested summary against a human review. Track omissions, corrections and time spent. Keep the manual route if it works better.</p>
    <a className="studio-text" href="/ai-automation/">Try the interactive inbox demo <ArrowUpRight size={18} aria-hidden="true"/></a>
    <Action label="Map a workflow" service="workflows"/></div>
    <Workflow/>
  </section>
  <section id="apps" className="studio-block">
    <div><span className="kicker">03 / Apps + client portals</span><h2>See both sides<br/><em>of a booking.</em></h2>
    <p>A client needs to choose a service. Your team needs to see the request and decide what happens next. Test one complete task in a prototype before investing in a full build.</p>
    <Action service="apps" label="Scope a prototype"/>
    <div className="studio-index">
    <a href="/booking-suite/">Explore the booking suite <ArrowUpRight aria-hidden="true"/></a>
    <a href="/services/salon-website-design/">Explore salon websites <ArrowUpRight aria-hidden="true"/></a></div></div>
    <JobBoard/>
  </section>
  <section className="studio-block studio-night" id="audio">
    <div><span className="kicker">04 / Original music + audio</span><h2>Give the edit<br/><em>a rhythm.</em></h2>
    <p>Bring a voice track or a rough cut. We can edit dialogue, shape a music cue around a reveal and prepare versions for a short spot or a full episode.</p>
    <Action label="Discuss sound" service="content"/></div>
    <div className="sound-desk"><span className="kicker">Listen / Homepage soundtrack</span><h3>The Saxuation</h3>
    <audio aria-label="Play The Saxuation, a musical selection from our homepage" preload="none" controls src="/audio/the-saxuation.mp3"/>
    <p>Music preview. We agree on channels, duration and usage rights before delivery.</p></div>
  </section>
  <section className="studio-block"><div><span className="kicker">Organizations + agency partners</span><h2>One brief.<br/><em>A named lead.</em></h2></div>
    <div><p>Frederick Sales Jr. leads design and production. Azaiah Wood leads development. Share the audience, deadline, budget range and who signs off. We’ll outline the deliverables, review steps and ongoing costs.</p>
    <Action label="Bring a project" service="creative" agency/><a className="brief-download" href="/Couture-House-Capabilities.pdf" download>Download capabilities · PDF</a></div>
  </section>
  <SiteFooter/>
 </main>
}
