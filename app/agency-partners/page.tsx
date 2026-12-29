import { ArrowUpRight, ArrowDownToLine } from "lucide-react";
import SiteNav from "../SiteNav";
import SiteFooter from "../SiteFooter";
import Image from "../components/StaticImage";
import { buildPageMetadata } from "../metadata";
import "../studio-services/studio.css";

export const metadata = buildPageMetadata("White-label design, development & editing | Couture House Co.",
  "Give our team a defined part of your next delivery. See campaign work, explore a workflow demo or download the studio’s capabilities.", "/agency-partners/");

const packages = [
  ["01","Web design + development","Send a design file, content and platform constraints. We’ll agree on one page or component, test it at phone and desktop widths and return source files and a handoff note.","/case-studies/emblazon-arts/","Explore an arts archive","websites"],
  ["02","Editing + motion","Share rights-cleared footage, brand files and your target channel. We can deliver a captioned cut, text-free version and export notes for your producer.","/services/#service-motion-title","Watch campaign films","video"],
  ["03","Automation + apps","Bring a repetitive task and a sample record. We’ll map what can run automatically, where a person decides and how to recover from a missed step.","/studio-services/#workflows","Try the intake demo","workflows"]
];

export default function AgencyPartners(){
  return <main className="partner-page studio-offers">
    <SiteNav/>
    <header className="studio-block studio-lead agency-intro">
      <div><span className="kicker">Agency partnerships / White-label production</span>
      <h1>Your client.<br/>Our <em>craft.</em></h1>
      <p>You lead the account. We take on a specific part of the project, from a campaign edit to a working website. You decide who speaks to the client and how the work is credited.</p>
      <a className="studio-action" href="/start-a-project/?inquiry=agency">Send an agency brief <ArrowUpRight aria-hidden="true"/></a>
      <a className="brief-download" href="/Couture-House-Capabilities.pdf" download>Capabilities sheet · PDF <ArrowDownToLine aria-hidden="true" size={18}/></a></div>
      <figure className="agency-proof">
        <Image src="/work/partnership/podcast-live-merch.webp" width={1122} height={1402} alt="Sacrificial Conversations live show and merchandise campaign poster" unoptimized priority/>
        <figcaption>Studio work / Sacrificial Conversations<br/><a href="/case-studies/sacrificial-conversations/">From apparel design to storefront <ArrowUpRight aria-hidden="true" size={16}/></a></figcaption>
      </figure>
    </header>
    <section className="agency-scopes"><span className="kicker">Where we fit</span><h2>Choose a first assignment.</h2>
    {packages.map(([n,name,description,path,proof,service])=><article key={n}><span>{n}</span><h3>{name}</h3><p>{description}</p>
      <div><a href={path}>{proof}<ArrowUpRight size={16} aria-hidden="true"/></a><a href={"/start-a-project/?inquiry=agency&service="+service}>Brief us on {name.toLowerCase()}<ArrowUpRight size={16} aria-hidden="true"/></a></div></article>)}
    </section>
    <section className="studio-block studio-night"><div><span className="kicker">How we work</span><h2>One lead.<br/><em>Clear approvals.</em></h2>
      <p>Frederick Sales Jr. directs design and content. Azaiah Wood leads development. We name a lead for your assignment and work through your producer.</p></div>
      <div className="studio-index"><h3>Before we begin</h3>
      <p>Confirm whether the work is funded or tied to a pending bid. Agree on timing, fee, revisions, confidentiality, rights, file formats and acceptance criteria in writing.</p>
      <p>Share a public brief first. Keep passwords, client lists and private footage out of the inquiry form.</p>
      <a href="/start-a-project/?inquiry=agency">Discuss your assignment <ArrowUpRight aria-hidden="true"/></a>
      <a href="/organizations/">Commissioning directly? Meet the team <ArrowUpRight aria-hidden="true"/></a></div></section>
    <SiteFooter/>
  </main>
}
