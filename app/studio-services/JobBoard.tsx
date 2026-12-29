"use client";
import { useState } from "react";
import { RotateCcw } from "lucide-react";
const work = [
  {name:"Salon launch", lead:"Design", task:"Review the booking page on a phone.", next:"Ready for the owner’s approval"},
  {name:"Summer campaign",lead:"Production",task:"Confirm permission for the music.",next:"Ready for an edit review"},
  {name:"Event registration",lead:"Development",task:"Check the registration confirmation.",next:"Ready for the staging review"}
];
export default function JobBoard(){
  const [selected,setSelected]=useState(0);
  const [done,setDone]=useState<number[]>([]);
  const job=work[selected];
  const complete=done.includes(selected);
  return <div className="sample-box job-board">
    <span className="kicker">Demo / Studio project desk</span>
    <h3>Who has the next step?</h3>
    <p>Try a staff handoff with fictional projects. Changes stay on this page.</p>
    <div className="trial-options" role="group" aria-label="Select a sample project">
      {work.map((j,i)=><button key={j.name} type="button" aria-pressed={selected===i} onClick={()=>setSelected(i)}>{j.name}</button>)}
    </div>
    <div role="status" aria-atomic="true"><p>{job.lead} / {complete ? "Checked" : "Needs a check"}</p><h4>{complete?job.next:job.task}</h4><p>{done.length} of {work.length} checks complete</p></div>
    <div className="trial-options"><button type="button" onClick={()=>setDone(complete?done.filter(i=>i!==selected):[...done,selected])}>{complete?"Reopen check":"Complete check"}</button>
    <button type="button" onClick={()=>{setDone([]);setSelected(0);}}><RotateCcw size={16} aria-hidden="true"/>Reset desk</button></div>
  </div>
}
