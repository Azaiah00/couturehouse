import type { Metadata } from "next";
import Image from "../components/StaticImage";
import { ArrowUpRight } from "lucide-react";
import ICBeautyPreview from "../ICBeautyPreview";
import ClickToPlayVideo from "../ClickToPlayVideo";
import BeforeAfterSlider from "../BeforeAfterSlider";
import PageSoundtrack from "../PageSoundtrack";
import SiteFooter from "../SiteFooter";
import WorkPicker from "./WorkPicker";
import SiteNav from "../SiteNav";

export const metadata: Metadata = {
  title: "Beauty, Web Design & Creative Portfolio | Couture House Co.",
  description: "Explore salon booking, real estate tools, sports media, arts archives and commerce. See our websites, films and interactive demos.",
  alternates: { canonical: "/work/" },
  openGraph: {
    title: "Beauty, Web Design & Creative Portfolio | Couture House Co.",
    description: "Explore salon booking, real estate tools, sports media, arts archives and commerce. See our websites, films and interactive demos.",
    url: "/work/",
    type: "website",
    images: [{ url: "/og-v2.png", width: 1536, height: 1024, alt: "Couture House hair and beauty digital portfolio" }],
  },
  twitter: { card: "summary_large_image", title: "Beauty, Web Design & Creative Portfolio | Couture House Co.", description: "Explore salon booking, real estate tools, sports media, arts archives and commerce. See our websites, films and interactive demos.", images: ["/og-v2.png"] },
};

const work = [
  { title: "Luxury Tresses", type: "Loc artistry + color / Greensboro", scope: "Salon website, service gallery and appointment booking", image: "/portfolio/luxury-tresses-dec26.webp", url: "https://luxury-tresses.com/", position: "center top", previewAspect: "8 / 5", width: 1440, height: 900 },
  { title: "DMV Home Decisions", type: "Real estate / Interactive tools", scope: "Neighborhood map, buyer and seller guides, inquiry forms", image: "/portfolio/dmv-home-decisions-dec26.webp", url: "https://dmvhomedecisions.com/", position: "center top", previewAspect: "8 / 5", width: 1440, height: 900 },
  { title: "The2TiteXperience", type: "All Things Locs / Oakland", scope: "Stylist portfolios, service education and individual booking links", image: "/portfolio/the2titexperience-dec26.webp", url: "https://the2titexperience.com/", position: "center top", previewAspect: "8 / 5", width: 1440, height: 900 },
  { title: "Washington WizKids", type: "Sports media / Podcast", scope: "Newsroom, team statistics and podcast discovery", image: "/portfolio/washington-wizkids-dec26.webp", url: "https://washingtonwizkids.com/", position: "center top", previewAspect: "8 / 5", width: 1440, height: 900 },
  { title: "Emblazon Arts", type: "Arts / Curatorial practice", scope: "Website design, development and editorial structure", image: "/portfolio/emblazon-arts-preview.jpg", url: "/case-studies/emblazon-arts/", position: "center", previewAspect: "1228 / 712", width: 1228, height: 712, status: "Live website / Arts and culture", note: "Explore the exhibition archive, public programs and launch checks." },
  { title: "I.C. Beauty", type: "Hair wellness / Education", scope: "Website design, development and guided discovery", image: "/portfolio/ic-beauty-portrait.jpg", url: "https://www.icbeautyinyou.com/", position: "center", previewAspect: "16 / 9", width: 640, height: 857, status: "Live website / Content refinements in progress", note: "Explore the live hair-wellness website. Final content and imagery refinements are ongoing." },
  { title: "Sacrificial Conversations", type: "Faith / Editorial commerce", scope: "E-commerce and campaign world", image: "/portfolio/sacrificial-conversations-2026.png", url: "https://sacrificialconversations.shop/", position: "center top", previewAspect: "1905 / 848", width: 1905, height: 848 },
  { title: "Beverly's of Nashville", type: "Beverly’s / Teddy Chisom · Nashville", scope: "Creative direction, web design, development, local discovery", image: "/portfolio/beverlys-feature-2026.webp", url: "https://beverlysofnashville.com/", position: "center center", previewAspect: "1234 / 712", width: 1234, height: 712 },
  { title: "The Dreadlocks Salon", type: "Salon / Oakland", scope: "Strategy, UX/UI, development, booking journey", image: "/portfolio/dreadlocks-salon.png", url: "https://dreadlockssalon.com/", position: "center top", previewAspect: "1905 / 848", width: 1905, height: 848 },
  { title: "Party Bus R Us", type: "Hospitality / DMV", scope: "Website and booking experience", image: "/portfolio/partybus-r-us.png", url: "https://www.partybusrus.com/", position: "center 9%", previewAspect: "1905 / 848", width: 1905, height: 848 },
  { title: "Sodiq Yusuff MMA", type: "Sports / Academy", scope: "Brand platform and website", image: "/portfolio/sodiq-yusuff.png", url: "https://sodiqyusuffmma.com/", position: "center 12%", previewAspect: "1905 / 848", width: 1905, height: 848 },
  { title: "Majestic Contracting", type: "Design / Build / Renovate", scope: "Website and motion direction", image: "/portfolio/majestic-contracting-preview.png", url: "https://majesticdbr.com/", position: "center top", previewAspect: "1234 / 712", width: 1234, height: 712 },
  { title: "Magic Coils", type: "Hair care / Commerce / Campaign", scope: "Strategy, website, e-commerce, content, motion", image: "/portfolio/magic-coils-updated.webp", url: "/case-studies/magic-coils/", position: "center top", previewAspect: "1905 / 848", width: 1905, height: 848 },
];

const revivals = [
  {
    title: "Sculptural Loc Updo",
    before: "/work/photo-revival/02-sculptural-loc-updo-before.webp",
    after: "/work/photo-revival/02-sculptural-loc-updo-after.webp",
    alt: "sculptural loc updo with circular details",
    note: "Editorial polish + background replacement",
  },
  {
    title: "Charlotte / Double Loc Bun",
    before: "/work/photo-revival/09-charlotte-double-loc-bun-before.webp",
    after: "/work/photo-revival/09-charlotte-double-loc-bun-after.webp",
    alt: "double loc bun with sculpted parting",
    note: "Background reconstruction + editorial light",
  },
  {
    title: "2titexperience / Linda's Long Microlocs",
    before: "/work/photo-revival/13-2tite-linda-long-microlocs-before.webp",
    after: "/work/photo-revival/13-2tite-linda-long-microlocs-after.webp",
    alt: "long microlocs photographed from behind",
    note: "Full-length composition + salon reconstruction",
  },
  {
    title: "Curly Braided Finish",
    before: "/work/photo-revival/05-curly-braided-finish-before.webp",
    after: "/work/photo-revival/05-curly-braided-finish-after.webp",
    alt: "curly braided finish photographed from behind",
    note: "Backdrop reconstruction + curl definition",
  },
  {
    title: "2titexperience / Funmi's Red Curled Updo",
    before: "/work/photo-revival/14-2tite-funmi-red-curled-updo-before.webp",
    after: "/work/photo-revival/14-2tite-funmi-red-curled-updo-after.webp",
    alt: "red curled loc updo with pearl details",
    note: "Color-preserving polish + environmental cleanup",
  },
  {
    title: "2titexperience / Linda's Men's Cornrows",
    before: "/work/photo-revival/15-2tite-linda-mens-cornrows-before.webp",
    after: "/work/photo-revival/15-2tite-linda-mens-cornrows-after.webp",
    alt: "men's cornrows in a clean geometric pattern",
    note: "Distraction removal + braid-detail finishing",
  },
];

export default function WorkPage() {
  return (
    <main className="work-page">
      <div className="grain" aria-hidden="true" />
      <SiteNav />

      <header className="work-page-hero section-pad">
        <span className="kicker">Selected work / 2024–26</span>
        <h1 aria-label="Worlds built to be felt.">WORLDS BUILT<br />TO BE <em>FELT.</em></h1>
        <div><p>Websites, content, campaigns and motion shaped around the people a business wants to move.</p><span>Hair + beauty first<br />Culture always<br />Built to act</span></div>
        <nav className="work-jump-links" aria-label="Explore the work"><a href="#websites">Websites</a><a href="#campaigns">Campaigns + film</a><a href="#content-revival">Photo revival</a><a href="#case-studies">Case studies</a></nav>
      </header>

      <WorkPicker />
      <section className="work-index section-pad" id="websites" data-track-exposure="portfolio_view" aria-labelledby="work-index-title">
        <header className="work-index-head"><span className="kicker">The complete gallery</span><h2 id="work-index-title">SELECTED<br /><em>WORLDS.</em></h2><p>Explore the websites first. Then go deeper into the campaign films, content and decisions behind them.</p></header>
        <div className="work-index-grid">
          {work.map((project, index) => (
            <article className="work-index-card" key={project.title}>
              <a href={project.url} {...(project.url.startsWith("/") ? {} : { target: "_blank", rel: "noreferrer" })} data-track="portfolio_click" data-project={project.title}>
                <div className="work-index-media" style={{ aspectRatio: project.previewAspect }}>
                  {project.title === "I.C. Beauty" ? <ICBeautyPreview /> : <Image className="website-preview-image" src={project.image} alt={`${project.title} website preview`} width={project.width} height={project.height} sizes="(max-width: 760px) 100vw, 50vw" unoptimized style={{ objectPosition: project.position }} />}
                </div>
                <div className="work-index-info"><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{project.title}</h3><p>{project.type}</p><small>{project.scope}</small>{"status" in project && <p className="project-status">{project.status}</p>}{"note" in project && <p className="project-context">{project.note}</p>}{project.title === "Beverly's of Nashville" && <p className="project-context">Earlier website shown. The live site now presents Teddy Chisom, The Hair Care King, at Beverly’s.</p>}
                  <span className="work-link-label">{project.url.startsWith("/") ? "View case study" : "Visit website"} <ArrowUpRight aria-hidden="true" size={16} /></span>
                </div></div>
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="work-page-lead section-pad" id="campaigns" aria-labelledby="work-magic-title">
        <div className="work-page-lead-copy">
          <span>01 / Featured world</span>
          <h2 id="work-magic-title">Magic Coils</h2>
          <p>A luxury hair-care world designed across commerce, education, product storytelling and moving image.</p>
          <a href="/case-studies/magic-coils/">Read the case study <ArrowUpRight className="link-icon" aria-hidden="true" /></a>
        </div>
        <div className="work-page-lead-media">
          <ClickToPlayVideo src="/work/magic-coils/featured-reel-01.mp4" poster="/work/magic-coils/reel-poster-01-v2.webp" ariaLabel="Magic Coils luxury campaign reel" />
          <ClickToPlayVideo src="/work/magic-coils/featured-reel-02.mp4" poster="/work/magic-coils/reel-poster-02-v2.webp" ariaLabel="Magic Coils product storytelling reel" />
        </div>
        <a className="work-page-lead-site" href="/case-studies/magic-coils/" aria-label="View case study for Magic Coils">
          <div className="browser-bar" aria-hidden="true"><i /><i /><i /><span>Magic Coils / Storefront</span></div>
          <Image src="/portfolio/magic-coils-updated.webp" alt="Updated Magic Coils website homepage featuring the Crowned in Magic product routine experience" width={1905} height={848} sizes="(max-width: 760px) 100vw, 90vw" unoptimized />
          <span className="work-page-lead-site-label">View case study <ArrowUpRight aria-hidden="true" /></span>
        </a>
      </section>

      <section className="work-asset-story section-pad" aria-labelledby="campaign-depth-title">
        <header className="work-asset-head">
          <span className="kicker">Product placement / Magic Coils</span>
          <h2 id="campaign-depth-title">ONE WORLD.<br /><em>EVERY FORMAT.</em></h2>
          <p>Editorial product placements designed to turn the collection into one connected visual world.</p>
        </header>
        <div className="work-asset-grid">
          <figure className="work-asset-graphic"><Image src="/work/magic-coils/product-placement/strengthening-serum.webp" alt="Magic Coils Honey and Argan Strengthening Serum product placement" width={900} height={1205} sizes="(max-width: 760px) 100vw, 25vw" unoptimized /></figure>
          <figure className="work-asset-graphic"><Image src="/work/magic-coils/product-placement/moisture-conditioner.webp" alt="Magic Coils Moisture Rich Conditioner product placement" width={900} height={1205} sizes="(max-width: 760px) 100vw, 25vw" unoptimized /></figure>
          <figure className="work-asset-graphic"><Image src="/work/magic-coils/product-placement/intense-hydration.webp" alt="Magic Coils Intense Hydration Shampoo product placement" width={900} height={1205} sizes="(max-width: 760px) 100vw, 25vw" unoptimized /></figure>
          <figure className="work-asset-graphic"><Image src="/work/magic-coils/product-placement/foam-wrap.webp" alt="Magic Coils Control Foam Wrap Lotion product placement" width={900} height={1205} sizes="(max-width: 760px) 100vw, 25vw" unoptimized /></figure>
        </div>
      </section>

      <section className="full-film section-pad" aria-labelledby="full-film-title">
        <div className="full-film-head">
          <div><span className="kicker">Couture House / Campaign film</span><h2 id="full-film-title">SEE THE<br /><em>WHOLE WORLD.</em></h2></div>
          <p>A Couture House campaign film, available here as an intentional click-to-play feature.</p>
        </div>
        <div className="full-film-frame"><ClickToPlayVideo src="/brand/hero-video.mp4" poster="/brand/full-campaign-film-poster-v2.webp" ariaLabel="Couture House full campaign film" /></div>
      </section>

      <section className="revival-work section-pad" id="content-revival" aria-labelledby="revival-work-title">
        <header className="revival-work-head">
          <span className="kicker">The Dreadlocks Salon Charlotte + 2titexperience / Content revival</span>
          <h2 id="revival-work-title">THE MEMORY<br /><em>STAYS. THE IMAGE EVOLVES.</em></h2>
          <p>We preserve the real person, hairstyle and service moment, then rebuild everything that keeps the image from representing the work at its best.</p>
        </header>
        <div className="revival-work-intro">
          <span>Original and enhanced work from two salon worlds, presented together.</span>
          <p>Art direction, distraction removal, background reconstruction, luxury styling, color finishing and responsive web preparation.</p>
        </div>
        <div className="revival-grid">
          {revivals.map((revival, index) => (
            <BeforeAfterSlider
              key={revival.title}
              before={revival.before}
              after={revival.after}
              alt={revival.alt}
              title={`${String(index + 1).padStart(2, "0")} / ${revival.title}`}
              note={revival.note}
            />
          ))}
        </div>
        <p className="revival-disclosure">Creative enhancement shaped and finished through Couture House art direction. Presented as original salon content and its refined, brand-ready version—not a salon-service result.</p>
      </section>



      <section className="partnership-story section-pad" aria-labelledby="partnership-title">
        <header className="partnership-head">
          <span className="kicker">Ongoing partnership / Teddy + Monica</span>
          <h2 id="partnership-title">ONE PARTNERSHIP.<br /><em>MANY WORLDS.</em></h2>
          <p>
            From the Sacrificial Conversations podcast and apparel line to
            every campaign chapter around them, we build connected digital,
            motion and content systems that keep the story moving.
          </p>
        </header>

        <div className="partnership-film">
          <div className="partnership-film-copy">
            <span>Moving image / Campaign direction</span>
            <h3>Stories that move with the partnership.</h3>
            <p>Animated campaign content made for social, launches and the moments between episodes.</p>
          </div>
          <figure>
            <ClickToPlayVideo src="/brand/showreel.mp4" poster="/work/partnership/teddy-monica-campaign-film-poster-v2.webp" ariaLabel="Teddy and Monica campaign film" />
          </figure>
        </div>

        <div className="partnership-chapter">
          <div className="partnership-chapter-copy">
            <span>Chapter 01</span>
            <h3>Sacrificial Conversations</h3>
            <p>Podcast creative, episode promotion, editorial campaigns, e-commerce and an apparel world built to carry the message beyond the microphone.</p>
            <a href="https://sacrificialconversations.shop/" target="_blank" rel="noreferrer">Visit the brand <ArrowUpRight className="link-icon" aria-hidden="true" /></a>
          </div>
          <div className="partnership-poster-grid">
            <figure><Image src="/work/partnership/podcast-new-episode.webp" alt="Sacrificial Conversations new episode campaign flyer" width={1086} height={1448} sizes="(max-width: 760px) 100vw, 33vw" unoptimized /></figure>
            <figure><Image src="/work/partnership/podcast-faith-education.webp" alt="Sacrificial Conversations faith and education episode flyer" width={1200} height={1490} sizes="(max-width: 760px) 100vw, 33vw" unoptimized /></figure>
            <figure><Image src="/work/partnership/podcast-live-merch.webp" alt="Sacrificial Conversations podcast and merchandise campaign flyer" width={1122} height={1402} sizes="(max-width: 760px) 100vw, 33vw" unoptimized /></figure>
          </div>
        </div>

      </section>

      <section className="case-study-links section-pad" id="case-studies" aria-labelledby="case-study-links-title">
        <header><span className="kicker">Go behind the work</span><h2 id="case-study-links-title">SELECTED<br /><em>CASE STUDIES.</em></h2></header>
        <div><a href="/case-studies/magic-coils/"><span>01 / Hair-care e-commerce</span><h3>Magic Coils</h3><ArrowUpRight aria-hidden="true" /></a><a href="/case-studies/beverlys-of-nashville/"><span>02 / Legacy salon</span><h3>Beverly&apos;s of Nashville</h3><ArrowUpRight aria-hidden="true" /></a></div>
      </section>

      <section className="page-cta">
        <span className="kicker">Your work belongs here</span>
        <h2>LET&apos;S BUILD<br /><em>THE NEXT WORLD.</em></h2>
        <a href="/start-a-project/">Start a project <ArrowUpRight className="link-icon" aria-hidden="true" /></a>
      </section>

      <PageSoundtrack src="/audio/soul-trapped.mp3" title="Soul Trapped" />
      <div className="section-pad"><a className="studio-proof-link" href="/studio-services/">View campaign films, workflows and app demos</a></div><SiteFooter />
    </main>
  );
}
