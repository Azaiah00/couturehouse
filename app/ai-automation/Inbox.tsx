"use client";

import { useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import { briefs, earlier, keyFor, triage } from "./triage";

export default function Inbox() {
  const [value,setValue] = useState(briefs[0].text);
  const [draft,setDraft] = useState<string|null>(null);
  const [queue,setQueue] = useState<{key:string;team:string;reply:string}[]>([]);
  const [last,setLast] = useState("");
  const result = triage(value,[earlier,...queue.map(item=>item.key)]);
  function change(next: string) { setValue(next); setDraft(null); setLast(""); }
  const status = last ? "Queued locally" : result.stop ? "On hold" : result.missing ? "Ask for details" : "Ready for review";
  return <div className="inbox-shell">
    <div className="inbox-switch">
      <div role="group" aria-label="Example requests">{briefs.map(b=><button type="button" key={b.label} aria-pressed={value===b.text} onClick={()=>change(b.text)}>{b.label}</button>)}</div>
      <button type="button" onClick={()=>{ change(briefs[0].text); setQueue([]); }}><RotateCcw aria-hidden size={16}/> Reset</button>
    </div>
    <div className="inbox-grid">
      <div>
        <label className="ch-eyebrow" htmlFor="sample">01 / Incoming request</label>
        <textarea id="sample" maxLength={650} spellCheck={false} autoComplete="off" aria-describedby="local-only" value={value} onChange={e=>change(e.target.value)}/>
        <p id="local-only">Use fictional details only. Changes stay in this tab. Nothing is sent.</p>
        <div className="signal-note"><strong>Words the model recognized</strong><br/>{result.matches.join(" · ")||"No matching words yet"}</div>
      </div>
      <div>
        <div className="inbox-verdict"><span className="ch-eyebrow">02 / Suggested route</span><span role="status">{status}</span></div>
        <dl>{[["Team",result.team],["Requested date",result.date||"Check with client"],["Client budget",result.budget||"Check with client"]].map(([label,text])=><div key={label}><dt>{label}</dt><dd>{text}</dd></div>)}</dl>
        {last ? <div className="desk-message" role="status"><strong>Reviewed reply added to the demo queue.</strong><p>{last}</p><small>Nothing was sent. Try the same request again to test the duplicate check.</small></div> :
        result.stop ? <div className="desk-message" role="status"><strong>Review needed</strong><p>{result.stop}</p></div> :
        <><label className="ch-eyebrow" htmlFor="draft">03 / Edit the suggested reply</label>
          <textarea id="draft" maxLength={800} autoComplete="off" spellCheck={false} value={draft??result.draft} onChange={e=>setDraft(e.target.value)}/>
          <button className="queue-reply" type="button" disabled={!(draft??result.draft).trim()} onClick={()=>{
            const reply = (draft??result.draft).trim();
            setLast(reply);
            setQueue([...queue,{key:keyFor(value), team:result.team,reply}]);
          }}>Approve for demo queue <ArrowRight aria-hidden size={18}/></button>
        </>}
      </div>
    </div>
    {queue.length>0 && <details className="reviewed-replies">
      <summary>Reviewed replies in this tab ({queue.length})</summary>
      <ol>{queue.map(({key,team,reply})=><li key={key}><strong>{team}</strong><p>{reply}</p></li>)}</ol>
    </details>}
  </div>;
}
