import { ArrowLeft, ArrowUpRight } from "lucide-react";
import SiteNav from "../SiteNav";
import SiteFooter from "../SiteFooter";
import { buildPageMetadata } from "../metadata";
import Inbox from "./Inbox";
import "../studio-services/showcase.css";

export const metadata = buildPageMetadata("AI Automation Demo for Client Inquiries | Couture House Co.",
  "See how a small browser-based classifier sorts sample requests, catches repeated inquiries and drafts a reply for your review.", "/ai-automation/");

export default function Automation() {
  return <main className="partner-page">
    <SiteNav />
    <section className="ch-feature desk-lab">
      <a className="ch-eyebrow" href="/studio-services/#workflows"><ArrowLeft size={15} aria-hidden/> Studio services / AI automation</a>
      <header><h1>Inside the <em>inbox.</em></h1>
        <p>Try a client request. See who should handle it, what’s missing and when to stop for a second look.</p>
      </header>
      <Inbox />
      <div className="ch-actions">
        <a className="ch-primary" href="/start-a-project/?service=workflows">Plan a workflow <ArrowUpRight size={18} aria-hidden/></a>
        <details><summary>How the demo works</summary>
          <p>A small text classifier trained on 15 fictional examples suggests a team. Rules look for a dollar amount, a written month and day, and repeated text in this session. Reply templates use those details. A person checks the interpretation, price and calendar.</p>
          <p>It can miss paraphrases, unusual dates or ambiguous language. The demo runs in your browser with one example already in the queue. It has no access to email, contacts or a CRM. Reset clears the session.</p>
        </details>
      </div>
    </section>
    <SiteFooter />
  </main>;
}
