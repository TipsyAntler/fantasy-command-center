import AtAGlance from "@/components/AtAGlance";
import { week16Number, week16PoolGames, week16PendingPoolGames, week16PoolStatus, week16MarketAsOf, week16ReviewedAt, week16ReviewedLabel, week16CapturedLabel, week16Tiebreaker, week16Standing, week16SubmittedCard } from "@/data/pickem-week16";
import { actionableAlerts } from "@/data/actionable-alerts";
import styles from "./board.module.css";

export const dynamic = "force-dynamic";

function label(team:string, line:number){return team+" "+(line>0?"+":"")+line;}
function weekET(){
 const parts=new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date());
 const num=(k:string)=>Number(parts.find(p=>p.type===k)?.value||0);
 return Math.max(9,9+Math.floor((Date.UTC(num("year"),num("month")-1,num("day"))-Date.UTC(2026,10,3))/604800000));
}
function evidence(s:string){return s.startsWith("FROZEN-NUMBER")?"Frozen-number advantage":s.startsWith("SMALL EXACT-LINE")?"Small exact-line price lean":"No measured edge";}

export default function PickemBoard(){
 const week=weekET(),current=week===week16Number;
 const games=current?week16PoolGames:[];
 const pending=current?week16PendingPoolGames:[];
 const flips=actionableAlerts.filter(a=>a.category==="Pick'em"&&a.id.startsWith("2026-w"+week+"-")&&a.headline.includes("FLIP:"));
 const audited=Boolean(week16ReviewedAt);
 const submittedCount=Object.keys(week16SubmittedCard.picks).length;
 const fullySubmitted=current&&games.length>0&&submittedCount===games.length;
 const expectedCount=16;
 const completeBoard=current&&games.length===expectedCount&&pending.length===0;
 const hours=audited?Math.max(0,Math.floor((Date.now()-Date.parse(week16ReviewedAt))/3600000)):null;
 const stale=hours!==null&&hours>=18;
 return <main><div className="shell page-shell">
  <header className="page-hero"><div className="eyebrow">PICK&apos;EM OPERATIONS · WEEK {week} · ATS</div><h1>Pick&apos;em Room</h1><p className="hero-copy">The recommendation first. Tap any game for the evidence, market snapshot and what could change.</p></header>
  {!current?<section className="panel survivor-template"><h2>Week {week} lines pending</h2><p className="panel-explainer">Previous-week picks are hidden until the new SZN frozen lines are verified and the next card is published. No old spread is reused.</p></section>:<>
   <div className={styles.freshness}><div><strong>{!audited?"Full audit pending":stale?"Review due":"Board reviewed"}</strong><span>{audited?"Last checked "+week16ReviewedLabel+" · "+hours+"h ago. Quotes are dated snapshots, not a live feed.":"Exact pool lines captured "+week16CapturedLabel+"; early market screen only, full audit pending."}</span></div><a href="#flip-history">Flip history ↓</a></div>
   <AtAGlance items={[
    {label:"Card coverage",value:games.length+"/"+expectedCount+" verified",note:completeBoard?"Complete board · count checked":"Incomplete — review required",tone:"accent"},
    {label:"SZN submission",value:submittedCount+" confirmed",note:fullySubmitted?"Submitted in The SZN":"Enter picks in The SZN",tone:"accent"},
    {label:"Documented flips",value:String(flips.length),note:"Old → new recommendations",tone:"accent"},
    {label:"Last standing snapshot",value:"#"+week16Standing.rank, note:"Dec 22 · "+week16Standing.correct+" correct · 7/16 last week"}
   ]}/>
   <p className={styles.notice}><strong>{completeBoard?"16-game board verified.":"Board incomplete — do not submit."} {fullySubmitted?"Submitted card — baseline preserved.":audited?"Reviewed recommendations — submission unconfirmed.":"Preliminary card — submission unconfirmed."}</strong> {week16PoolStatus}. {fullySubmitted?"Any later FFCC recommendation is tracked separately and does not alter the submitted baseline.":audited?"Enter or update remaining picks before Sunday 1 PM ET or the earlier actual lock. No SZN submission confirmed.":"Do not treat these as final until the full audit is complete; no SZN submission confirmed."} Mike's vibes have not been supplied; only FFCC recommendations are shown.</p>
   {pending.length>0&&<section className="panel survivor-template second-heading"><div className={styles.heading}><h2>Exact line still needed</h2><span>{pending.length} matchup</span></div>{pending.map(g=><div key={g.away+"-"+g.home} className="decision-grid"><div><span>Game</span><strong>{g.away} @ {g.home}</strong></div><div><span>Kickoff</span><strong>{g.day} · {g.kickoff} ET</strong></div><div><span>Mike&apos;s vibe</span><strong>{g.mikeVibe}</strong></div><div><span>Pool spread</span><strong>Not visible</strong></div><p className="panel-explainer">{g.reason}</p></div>)}</section>}
   <div className={styles.heading}><h2>{games.length} verified-spread matchups</h2><span>{fullySubmitted?"Submitted baseline":audited?"Reviewed FFCC advice":"FFCC provisional"} · frozen SZN spreads · evidence</span></div>
   <section className={styles.games}>{games.map((g,index)=>{
    const id=(g.away+"-"+g.home).toLowerCase(),pick=label(g.poolPick,g.poolLine);
    const changed=flips.some(a=>a.headline.includes(pick+" replaces"));
    return <details id={id} key={id} className={changed?styles.flipped:styles.game}>
      <summary className={styles.summary}>
       <div className={styles.match}><strong>{index+1}. {g.away} @ {g.home}</strong><small>{g.day} · {g.kickoff} ET</small><small>Submitted: {week16SubmittedCard.picks[g.away+"-"+g.home]||"Not confirmed"}</small>{changed&&<span className={styles.flipPill}>PICK FLIPPED</span>}</div>
       <div className={styles.sides}><div><small>FFCC PICK</small><strong className={styles.ffcc}>{pick}</strong></div><div><small>VIBES</small><strong>Not provided</strong></div></div>
       <div className={styles.reason}><strong>{evidence(g.signal)}</strong><span>{g.signal.startsWith("FROZEN-NUMBER")?"Pool line appears better than reviewed market; edge not quantified.":g.signal.startsWith("SMALL EXACT-LINE")?"Modest lean at the exact frozen spread.":"Provisional tie choice; no measured advantage."}</span></div><span className={styles.arrow}>⌄</span>
      </summary>
      <div className={styles.details}><div><h4>Why this side</h4><p>{g.rationale}</p></div><div><h4>Market evidence · dated</h4><p>Frozen pool: {g.poolFavorite} -{g.poolSpread} / {g.poolFavorite===g.away?g.home:g.away} +{g.poolSpread}. {g.marketLabel}{g.marketTotal!==null?" O/U "+g.marketTotal+".":""}</p><p>{g.signal}</p></div><div><h4>What could change it</h4><p>{g.watch}</p></div></div>
     </details>;
   })}</section>
   <section id="flip-history" className="panel survivor-template second-heading"><div className={styles.heading}><h2>Changes this week</h2><span>{flips.length} documented flips</span></div><p className="panel-explainer">Every verified flip shows the original and new FFCC side. A flip never changes your SZN submission.</p><div className={styles.history}>{flips.map(a=>{const g=games.find(g=>a.headline.includes(label(g.poolPick,g.poolLine)+" replaces"));return <a key={a.id} href={g?"#"+(g.away+"-"+g.home).toLowerCase():"#flip-history"}><strong>{a.headline.replace("PICK’EM FLIP: ","")}</strong><span>{a.active?"Current actionable recommendation":"Archived · recorded decision"}</span></a>;})}{flips.length===0&&<p>Initial card only; no subsequent recommendation changes recorded.</p>}</div></section>
   <section className="panel survivor-template second-heading"><h2>Final-game tiebreaker</h2><div className="decision-grid"><div><span>Game</span><strong>{week16Tiebreaker.matchup}</strong></div><div><span>{audited?"FFCC total":"FFCC provisional total"}</span><strong>{week16Tiebreaker.earlyFfccTarget}</strong></div><div><span>Last market total</span><strong>{week16Tiebreaker.currentMarketTotal}</strong></div><div><span>Submitted</span><strong>{week16SubmittedCard.tiebreaker||"Not confirmed"}</strong></div></div><p className="panel-explainer">{week16Tiebreaker.note}</p></section>
   <section className={styles.footer}><strong>Evidence status</strong><p>{week16MarketAsOf}</p><p>Last known standing from the Dec. 22 screenshot: #{week16Standing.rank}. Reviews are timestamped only after actual verification, not every page load. <a href="/pickem/strategy">Read the market-first methodology →</a></p></section>
  </>}
 </div></main>;
}
