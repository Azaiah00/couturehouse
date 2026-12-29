"use client";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
const examples = [
 ["Websites", "Emblazon Arts", "Find a public program or revisit an exhibition in the archive.", "/case-studies/emblazon-arts/", "Read the case study"],
 ["Beauty", "Salon websites", "See how service pages guide a visitor from a hairstyle to a booking.", "/services/salon-website-design/", "Explore salon design"],
 ["Video", "Sacrificial Conversations", "Watch two campaign films for an apparel collection.", "/services/#service-motion-title", "Watch the films"],
 ["Brand design", "Apparel and graphics", "Follow the identity from printed garments to the online shop.", "/case-studies/sacrificial-conversations/", "See the collection"],
 ["Automation", "Review an inquiry", "Test missing details, duplicate requests and a handoff to a person.", "/studio-services/#workflows", "Try the workflow"],
 ["Apps", "Project desk", "Take a project through a staff check in a sample dashboard.", "/studio-services/#apps", "Open the demo"],
 ["Audio", "The Saxuation", "Listen to the soundtrack used on our homepage.", "/studio-services/#audio", "Hear the track"]
];
export default function WorkPicker(){
 const [active,select]=useState(0);
 const [,title,detail,path,label]=examples[active];
 return <section className="work-picker" aria-labelledby="explore-capabilities"><h2 id="explore-capabilities">Explore by service</h2>
  <div role="group" aria-label="Choose a service">{examples.map(([name],i)=><button type="button" key={name} aria-pressed={i===active} onClick={()=>select(i)}>{name}</button>)}</div>
  <div aria-live="polite" aria-atomic="true"><div><h3>{title}</h3><p>{detail}</p></div><a href={path}>{label} <ArrowUpRight size={17} aria-hidden="true"/></a></div>
 </section>
}
