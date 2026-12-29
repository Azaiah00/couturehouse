"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";

const trials = [
  ["Missing date", "Could you film our event?", "Ask for a date", "A date is missing. A person should ask when the event takes place before checking availability."],
  ["Duplicate", "Film our June 8 event, please.", "Check the existing request", "The event and contact match record 17. Review the existing request before opening another one."],
  ["Complete", "Could you film our July 12 launch?", "Ready for a person", "The request includes a date and has no match. A producer can check the brief and decide whether to follow up."],
];
export default function Workflow() {
  const [trial, choose] = useState(0);
  const [decision, decide] = useState("");
  const [approved, mark] = useState(false);
  function select(i: number) { choose(i); decide(""); mark(false); }
  return <div className="sample-box">
    <h3>Which requests need a second look?</h3>
    <p>Try three fictional requests. This example uses preset rules. Nothing is saved or sent.</p>
    <div className="trial-options" role="group" aria-label="Example inquiry">
      {trials.map(([name], i) => <button type="button" key={name} aria-pressed={i === trial} onClick={() => select(i)}>{name}</button>)}
    </div>
    <div role="status" aria-live="polite" aria-atomic="true">
      <blockquote>“{trials[trial][1]}”</blockquote>
      <strong>{approved ? "Reviewed in this demo" : trials[trial][2]}</strong>
      <p>{approved ? "A person checked this request. No booking was made and no customer was contacted." : trials[trial][3]}</p>
      {decision && !approved && <p>{decision}</p>}
    </div>
    <div className="trial-options">
      <button type="button" onClick={()=>{ if(trial===2) mark(true); else decide("On hold. Resolve the issue before marking this request reviewed."); }}>Mark reviewed</button>
      <button type="button" onClick={()=>select(0)}><RotateCcw size={15} aria-hidden="true"/>Reset</button>
    </div>
  </div>
}
