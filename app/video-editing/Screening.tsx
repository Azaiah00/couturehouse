"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ArrowLeft, Play } from "lucide-react";
import Image from "../components/StaticImage";

type Film = { name: string; cut: string; length: string; note: string; src: string; poster: string };
const campaign = "/services/sacrificial-conversations-reel-0";
const films: Film[] = [
  { name: "Sacrificial Conversations", cut: "Product reveal", length: "00:10",
    note: "The red cap holds the center of the frame. Chains and bursts of light draw the eye back to the embroidery.",
    src: campaign+"1.mp4", poster: campaign+"1-poster.webp" },
  { name: "Sacrificial Conversations", cut: "Character story", length: "00:15",
    note: "A character wears the collection above the clouds. The wider world gives the shirt a story of its own.",
    src: campaign+"2.mp4", poster: campaign+"2-poster-v2.webp" }
];

export default function Screening() {
  const [extra, setExtra] = useState<Film[]>([]);
  const [active, setActive] = useState(0);
  const [error, setError] = useState(false);
  const player = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    // Review-only sources live outside the site. No request on the deployed domain.
    if (location.origin !== "http://127.0.0.1:4197") return;
    const controller = new AbortController();
    fetch("/local-review/index.json", {signal:controller.signal, cache:"no-store"})
      .then(r => r.ok ? r.json() : [])
      .then(rows => { if (Array.isArray(rows)) setExtra(rows); })
      .catch(() => { /* The public film list works on its own. */ });
    return () => controller.abort();
  }, []);
  const choices = [...films, ...extra];
  const film = choices[active];
  return <section className="ch-feature cut-room">
    <div className="cut-title">
      <a className="ch-eyebrow" href="/studio-services/#motion"><ArrowLeft size={15} aria-hidden/> Studio services / Video editing</a>
      <h1>Short films.<br/><em>Sharp cuts.</em></h1>
      <p>Pick a cut, then press play. See how a change in framing or timing gives a small detail the spotlight.</p>
    </div>
    <figure className="cut-player">
      <div className="cut-counter"><span>Film 0{active+1} / 0{choices.length}</span><span>9:16 &nbsp; · &nbsp; {film.length}</span></div>
      <video key={film.src} ref={player} controls playsInline preload="none" src={film.src} poster={film.poster}
        aria-label={film.name+" — "+film.cut} onError={()=>setError(true)} />
      {error && <p role="alert">We couldn’t load this film. Try another cut or reload the page.</p>}
      <figcaption aria-live="polite"><strong>{film.name} · {film.cut}</strong>
        {active>=films.length && <span className="ch-eyebrow">Private review only</span>}
        {film.note}</figcaption>
    </figure>
    <div className="cut-list">
      {extra.length>0 && <div className="ch-eyebrow">Local preview · Films 03–05 are private</div>}
      <div role="group" aria-label="Choose a film">
        {choices.map((item,index)=><button type="button" key={item.src} aria-pressed={active===index}
          onClick={()=>{
            if (index !== active) { player.current?.pause(); setError(false); setActive(index); }
            player.current?.scrollIntoView({block:"nearest"});
          }}>
          <Image src={item.poster} width={34} height={48} alt="" unoptimized />
          <span><strong>{item.cut}</strong><small>{item.name}</small></span>
          <span>{item.length}</span><Play size={16} aria-hidden fill={active===index?"currentColor":"none"}/>
        </button>)}
      </div>
      <div className="ch-actions"><a className="ch-primary" href="/start-a-project/?service=video">Plan an edit <ArrowUpRight size={18} aria-hidden/></a>
        <a href="/case-studies/sacrificial-conversations/">Explore the campaign <ArrowUpRight size={15} aria-hidden/></a></div>
    </div>
  </section>;
}
