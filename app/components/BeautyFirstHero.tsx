import Image from "./StaticImage";

export default function BeautyFirstHero() {
  return (
    <section className="beauty-first-hero" id="top" aria-labelledby="beauty-first-title">
      <div className="beauty-first-meta">
        <span>Washington, DC / Design + development</span>
        <span>Hair. Beauty. Culture.</span>
      </div>

      <div className="beauty-first-layout">
        <div className="beauty-first-copy">
          <p className="beauty-first-eyebrow">A digital studio with beauty at heart</p>
          <h1 id="beauty-first-title" aria-label="Distinctive websites. Clear next moves.">
            <span>Distinctive<br />websites.</span>
            <em>Clear next<br />moves.</em>
          </h1>
          <p className="beauty-first-intro">
            Websites, booking experiences and online stores for salons,
            stylists and beauty brands. Built around your artistry and the
            people you serve.
          </p>
          <div className="beauty-first-actions">
            <a className="beauty-first-primary" href="#work">Explore our work</a>
            <a className="beauty-first-secondary" href="/start-a-project/">Start a project</a>
          </div>
          <p className="beauty-first-partners">
            We also partner with <a href="/organizations/">organizations and agencies.</a>
          </p>
        </div>

        <figure className="beauty-first-art" aria-label="Magic Coils campaign and completed website">
          <div className="beauty-first-art-note">
            <span>Featured world</span>
            <p>Beauty.<br />With a<br /><em>digital<br />life.</em></p>
          </div>
          <div className="beauty-first-portrait">
            <Image
              src="/work/magic-coils/reel-poster-01-v2.webp"
              alt="Natural-hair portrait from the Magic Coils editorial campaign"
              width={716}
              height={1284}
              sizes="(max-width: 1100px) 64vw, 32vw"
              priority
              unoptimized
            />
          </div>
          <a className="beauty-first-website" href="/case-studies/magic-coils/">
            <span className="beauty-first-browser">
              <span className="beauty-first-browser-dots" aria-hidden="true"><i /><i /><i /></span>
              <span>magiccoils.net</span>
            </span>
            <Image
              src="/portfolio/magic-coils-updated.webp"
              alt="Magic Coils homepage, showing its Crowned in Magic storefront design"
              width={1905}
              height={848}
              sizes="(max-width: 1100px) 94vw, 47vw"
              loading="eager"
              unoptimized
            />
            <span className="beauty-first-project-label">
              <span>Magic Coils / Website + e-commerce</span>
              <strong>View case study</strong>
            </span>
          </a>
        </figure>
      </div>

      <div className="beauty-first-foot">
        <p>Rooted in hair &amp; beauty. Made for the next chapter.</p>
        <p>Websites / Apps / Automation / Content</p>
      </div>
    </section>
  );
}
