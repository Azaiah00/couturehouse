import SiteNav from "../SiteNav";
import SiteFooter from "../SiteFooter";
import { buildPageMetadata } from "../metadata";
import Screening from "./Screening";
import "../studio-services/showcase.css";

export const metadata = buildPageMetadata("Video Editing Portfolio | Couture House Co.",
  "Watch our short-form campaign edits and see how we use framing, pacing and sound to tell a product story. Bring us footage for your next cut.", "/video-editing/");

export default function VideoEditing() {
  return <main className="partner-page">
    <SiteNav />
    <Screening />
    <SiteFooter />
  </main>;
}
