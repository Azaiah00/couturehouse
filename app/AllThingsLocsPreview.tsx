import Image from "./components/StaticImage";

export default function AllThingsLocsPreview() {
  return <div className="all-things-locs-preview">
    <Image src="/portfolio/the2titexperience-dec26.webp" alt="The2TiteXperience homepage featuring All Things Locs in Oakland" width={1440} height={900} sizes="(max-width:760px) 100vw, 65vw" unoptimized style={{width:"100%",height:"100%",objectFit:"contain"}} />
  </div>;
}
