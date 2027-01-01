import { calendar } from "@/data/festivals";
import FestiveClient, { type FestiveOptions } from "./FestiveClient";

/**
 * Marks <html data-festive="id"> before the first paint, so the bar's space is
 * there from the start and nothing jumps. Pages are static, so the visitor's own
 * date has to be read in the browser. Same matching rule as `festivalOn`.
 */
const script = (entries: string) => `(function(){
var d=new Date(),p=function(n){return(n<10?"0":"")+n},
t=d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate()),
m=${entries}.find(function(e){var s=t.slice(-e[1].length);return s>=e[1]&&s<=e[2]}),x;
if(!m)return;
try{x=localStorage.getItem("festive-dismissed")}catch(e){}
if(x!==m[0]+"@"+t.slice(0,4))document.documentElement.dataset.festive=m[0];
})()`;

/**
 * The festival bar on every page, and confetti on the home page.
 *
 * festival   "auto" follows the calendar. An id from festivals.ts always shows
 *            that one; "none" switches everything off.
 * banner     "minimal" wears the site's own colours, "vibrant" the festival's.
 * direction  "fall", "rise", "sides" or "wind" for every festival, or "auto" for
 *            each festival's own, set in festivals.ts.
 * shapes     "line" for the site's own drawings, "emoji" for colourful Noto Emoji.
 * signature  "on" plays the festival's own scene first (a rocket, a flypast), and
 *            the confetti when it is over. "off" goes straight to the confetti.
 */
export default function Festive({
  festival = "auto",
  banner = "minimal",
  direction = "fall",
  shapes = "line",
  signature = "off",
}: { festival?: "auto" | "none" | (string & {}) } & Partial<FestiveOptions>) {
  if (festival === "none") return null;

  const entries =
    festival === "auto" ? calendar : [[festival, "01-01", "12-31"]];

  return (
    <>
      <script
        dangerouslySetInnerHTML={{ __html: script(JSON.stringify(entries)) }}
      />
      <FestiveClient
        banner={banner}
        direction={direction}
        shapes={shapes}
        signature={signature}
      />
    </>
  );
}
