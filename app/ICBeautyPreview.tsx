import Image from "./components/StaticImage";

/** A labeled project-image composition, not a fabricated browser screenshot. */
export default function ICBeautyPreview() {
  return <div className="ic-beauty-preview">
    <div><span>I.C. Beauty / Project preview</span><strong>Hair wellness.<br />Education.<br />A clear next step.</strong></div>
    <Image src="/portfolio/ic-beauty-portrait.jpg" alt="Iisha C. Silver, pictured on the I.C. Beauty website" width={640} height={857} sizes="(max-width:760px) 45vw, 25vw" />
  </div>;
}
