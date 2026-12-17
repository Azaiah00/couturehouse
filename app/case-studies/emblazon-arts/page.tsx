import CaseStudyLanding from "../../components/CaseStudyLanding";
import { buildPageMetadata } from "../../metadata";

const path = "/case-studies/emblazon-arts/";
export const metadata = buildPageMetadata(
  "Emblazon Arts Website Case Study | Couture House Co.",
  "See how Couture House organized exhibitions and public programs, preserved earlier links and built a path from discovery to inquiry.",
  path,
);
export default function Page() {
  return <CaseStudyLanding
    path={path}
    client="EMBLAZON ARTS"
    category="Arts / Curatorial practice"
    headline="A way into the archive."
    summary="A visitor might arrive through an exhibition from years ago. We gave that visitor a way to explore the practice, find a public program and get in touch."
    challenge="Exhibitions and programs have different stories to tell. An image needs room, but a visitor also needs the context behind it. Links shared before the redesign still had to lead somewhere useful."
    approach={[
      "Give exhibitions and public programs distinct places in the navigation.",
      "Pair installation photography with project details so each page works as a first visit.",
      "Map earlier addresses to their destinations and test the links before handoff."
    ]}
    image="/portfolio/emblazon-arts-preview.jpg"
    imageAlt="Emblazon Arts homepage with exhibition photography and a curatorial introduction"
    imageWidth={1228} imageHeight={712}
    liveUrl="https://www.emblazonarts.com/"
    evidence={[
      {title:"Follow a project",copy:"Open an exhibition and explore its images and curatorial context, then return to the wider collection."},
      {title:"Keep earlier links useful",copy:"We checked 24 redirects from the earlier site. Each reached its intended destination during launch testing."},
      {title:"Stay connected",copy:"Visitors can subscribe for updates or bring a specific project to the studio through an inquiry."}
    ]}
    implementation="We built repeatable project layouts, connected newsletter and inquiry forms, and checked internal links across 26 pages. Those counts describe our launch checks."
    scope={["Content organization","Web design","Responsive development","Redirect mapping and testing"]}
    caption="Studio design capture. Explore the current exhibitions and programs on the live site."
  />;
}
