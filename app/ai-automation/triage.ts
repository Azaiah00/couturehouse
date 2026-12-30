// A small, inspectable multinomial Naive Bayes classifier. Fictional training text only.
const examples = {
  Websites: [
    "Salon booking website with appointments and pricing page",
    "Redesign our online storefront landing page and checkout",
    "Build a mobile website for our retail shop",
    "WordPress redesign homepage and ecommerce site",
    "Shopify shop redesign product pages and online booking"
  ],
  Video: [
    "Edit vertical clips from podcast footage for social media",
    "Video editing with captions and music for an interview",
    "Cut interview footage into reels with subtitles",
    "Sports highlights for short videos and ads",
    "Film edit short reel for our campaign"
  ],
  Automation: [
    "Route leads from intake forms to a shared inbox",
    "Automate CRM follow up reminders and workflow",
    "Sort incoming requests and tag duplicate emails",
    "Automation to sync spreadsheet contacts and email leads",
    "Connect forms and calendar to our CRM"
  ]
};
type Lane = keyof typeof examples;
const tokens = (s: string) => s.toLowerCase().match(/[a-z]+/g)?.filter(w => w.length>2 && !["our","and","for","the","into","with","from","build","are","you","have","can","this","that","need"].includes(w)) || [];
const vocab = new Set<string>();
const model = (Object.keys(examples) as Lane[]).map(lane => {
  const data = tokens(examples[lane].join(" "));
  const counts = new Map<string,number>();
  for (const word of data) { vocab.add(word); counts.set(word, (counts.get(word)??0)+1); }
  return {lane, counts, size:data.length};
});

function classify(text: string) {
  const matches = [...new Set(tokens(text).filter(word=>vocab.has(word)))];
  const ranked = model.map(({lane,counts,size})=>({
    lane,
    signals: matches.filter(w=>counts.has(w)),
    score: matches.reduce((sum,w)=>sum+Math.log(((counts.get(w)??0)+1)/(size+vocab.size)),0)
  })).sort((a,b)=>b.score-a.score);
  const [top,next] = ranked;
  const mixed = ranked.slice(1).some(row=>row.signals.length>=2);
  const lane = top.signals.length>=2 && top.score-next.score>0.6 && !mixed ? top.lane : null;
  return {lane, matches, mixed};
}

const asks: Record<Lane,string> = {
  Websites: "Which booking or sales platform should the site connect to?",
  Video: "How much source footage do you have, and where will the edit run?",
  Automation: "Which tools are involved, and who approves each handoff?"
};
const teams = { Websites:"Design + development", Video:"Editing", Automation:"Workflow design" };
export const briefs = [
  { label:"Salon", text:"We’re opening a hair salon. We need a mobile website with online booking by March 12. Our budget is $2,400." },
  { label:"Interview", text:"Can you turn our founder interview into three vertical clips with captions by April 8?" },
  { label:"Lead routing", text:"Please automate how we route new leads from a spreadsheet into our CRM by February 20. We have $1,800 to spend." },
  { label:"Repeat", text:"We need two video reels from interview footage by May 10. Our budget is $600." }
];
export const keyFor = (value: string) => value.toLowerCase().trim().replace(/\s+/g," ").replace(/[.!?]+$/,"");
export const earlier = keyFor(briefs[3].text);
export function triage(input: string, history: string[]) {
  const {lane, matches, mixed} = classify(input);
  const duplicate = history.includes(keyFor(input));
  // Only display explicit single values. Do not infer a year, translate a range or promise a date.
  const fees = input.match(/\$\s?(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d{1,2})?[kK]?\b(?![.,]\d)/g) || [];
  const dates = [...input.matchAll(/\b(January|February|March|April|May|June|July|August|September|October|November|December)\s+([1-9]|[12]\d|3[01])(?:st|nd|rd|th)?\b(?:,?\s+\d{4})?/gi)];
  const year = Number(dates[0]?.[0].match(/\d{4}$/)?.[0]);
  const leap = year && year%4===0 && (year%100!==0 || year%400===0);
  const month = dates[0]?.[1] || "";
  const maxDay = /^feb/i.test(month) ? (leap?29:28) : /^(april|june|september|november)/i.test(month)?30:31;
  const date = dates.length===1 && Number(dates[0][2]) <= maxDay ? dates[0][0] : "";
  const budget = fees.length===1 ? fees[0] : "";
  const ambiguous = (input.includes("$") && !budget) || fees.length>1 || dates.length>1 || (dates.length===1 && !date) || /\d\s*(?:-|–|—|to)\s*\$?\d|\b(?:not|instead|except|without|exclude|ignore|refund|unsubscribe|cancel|cancellation|never|don.t|can.t|do not)\b/i.test(input);
  const missing = [!date && "target date",!budget && "budget"].filter(Boolean).join(" and ");
  const stop = duplicate ? "Already in the queue. Check the existing request before replying." :
    !input.trim() ? "Enter a fictional request to begin." :
    ambiguous ? "Check the dates, amounts or exceptions with a person first." :
    !lane ? (mixed ? "Multiple services detected. Ask a person to split the brief." : "Too little evidence to choose a service. Route to a person.") : "";
  const draft = !lane || stop ? "" : "Thanks for reaching out to Couture House. "+
    (missing ? "Could you share your "+missing+" so we can check the scope? " :
      "We’ll check what’s possible with "+budget+" and your target of "+date+". ")+asks[lane];
  return {lane,team:lane?teams[lane]:"Manual review",matches,budget,date,stop,missing,draft};
}
