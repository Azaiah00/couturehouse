import Image from "./components/StaticImage";

export default function AllThingsLocsPreview() {
  return <div className="all-things-locs-preview">
    <Image src="/portfolio/two-tit-experience.png" alt="All Things Locs website homepage" width={1905} height={848} sizes="(max-width:760px) 100vw, 65vw" unoptimized style={{width:"100%",height:"100%",objectFit:"contain"}} />
  </div>;
}
