import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import test from "node:test";
import { triage, keyFor, earlier, briefs } from "../app/ai-automation/triage.ts";
const build=new URL("../dist/",import.meta.url);
const run=s=>triage(s,[earlier]);

test("routes unfamiliar briefs, distinguishes missing inputs and does not invent fees",()=>{
  for(const [input,lane] of [
    ["Would you redesign a website for a food truck by June 21 for $1,200?","Websites"],
    ["Please edit a tennis highlights reel, due March 28. We have $700.","Video"],
    ["Please route the emails in my inbox into the CRM by May 5 for $350.","Automation"]
  ]){
    const r=run(input);assert.equal(r.lane,lane);assert.equal(r.stop,"");assert.ok(r.draft.includes(r.budget));assert.ok(r.date);
  }
  const missing=run(briefs[1].text);assert.equal(missing.budget,"");assert.match(missing.draft,/share your budget/);
  assert.equal(run(briefs[0].text).budget,"$2,400");
  assert.equal(run(briefs[2].text).lane,"Automation");
  assert.equal(run("Automate the intake of leads").missing,"target date and budget");
});
test("ambiguous, duplicate or blank inputs go to a person",()=>{
  for (const input of ["","\n","I need help","a video campaign and CRM workflow automation",
    "A website redesign on February 31 for $400.","Cut three short clips for $200 or $300","Edit interview footage for $300–500",
    "Do not edit my footage","Please edit my footage by February 29, 2027 for $300","Cancel my website redesign", " "+briefs[3].text.toUpperCase()+" "]) {
    const r=run(input);assert.ok(r.stop,input);assert.equal(r.draft,"");
  }
  assert.ok(triage(briefs[0].text,[keyFor(briefs[0].text)]).stop);
});
test("the release contains both routes, service choices and no private review media",async()=>{
 const html=async path=>readFile(new URL(path+"/index.html",build),"utf8");
 for(const [route,service] of [["video-editing","video"],["ai-automation","workflows"]]){
   assert.ok((await html("studio-services")).includes('href="/'+route+'/"'));
   const page=await html(route);
   assert.ok(page.includes('/start-a-project/?service='+service));
   assert.doesNotMatch(page,/BNG Remodel|Monica and Friends|Road to 4\.0/);
 }
 const files=await readdir(build,{recursive:true});
 assert.ok(!files.some(f=>/local-review|Private-video-review|BNG\.|Monica-and-Friends|Road-to-4-0/i.test(f)));
});

test("all gallery previews reserve the same frame, with a sharp team still and a contained archive",async()=>{
 const page=await readFile(new URL("work/index.html",build),"utf8");
 const cards=[...page.matchAll(/<div class="work-index-media">(.*?)<\/div>/gs)].map(m=>m[1]);
 assert.equal(cards.length,13);
 assert.ok(cards[2].includes("three Oakland stylists"));
 for (const [i,markup] of cards.entries()){
   const w=Number(markup.match(/ width="(\d+)"/)?.[1]), h=Number(markup.match(/ height="(\d+)"/)?.[1]);
   if(markup.includes("magic-coils-updated")){assert.match(markup,/Storefront archive/);continue;}
   assert.equal(w/h,1.6,"card "+i);
   if(i!==3)assert.ok(w>=2560&&markup.includes('1920w'),"high density card "+i);
 }
});

test("the final standalone website card shares the same bounded gap as the grid on ultrawide screens",async()=>{
  const css=await readFile(new URL("../app/globals.css",import.meta.url),"utf8");
  const rules=css.split("\n").filter(s=>s.includes('var(--preview-gap)'));
  assert.equal(rules.length,2);
  assert.ok(rules[0].includes('.work-index-grid {') && rules[1].includes('article:last-child:nth-child(odd) > a'));
  assert.ok(rules.every(rule=>rule.includes('grid-template-columns: repeat(2, minmax(0,1fr))')));
});
