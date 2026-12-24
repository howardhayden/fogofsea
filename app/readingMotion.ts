import {useLayoutEffect, useRef} from "react";

// Measure the actual content, including localized and wrapped text. Height is
// constrained only while moving, so text selection and dynamic type still work.
const running = new WeakMap<HTMLElement, {open:boolean; effects:Animation[]}>();
const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const ease = "cubic-bezier(.22,.84,.27,1)";

function unfold(node:HTMLElement, open:boolean, summary?:HTMLElement) {
  const previous=running.get(node);
  const details=summary ? node as HTMLDetailsElement : null;
  const height=()=>node.getBoundingClientRect().height;
  const from = previous || details ? height() : open ? 0 : node.scrollHeight;
  const faded=summary?.nextElementSibling || (!details ? node : null);
  const opacity = previous && faded ? getComputedStyle(faded).opacity : open ? ".06" : "1";
  previous?.effects.forEach(a=>a.cancel());
  const finish=()=>{
    if (details) details.open=open;
    delete node.dataset.unfold;
    running.delete(node);
  };
  if (still() || !node.animate) { finish(); return; }
  if (details) details.open=true;
  node.dataset.unfold=open ? "opening" : "closing";
  const to = open ? height() : summary ? summary.offsetTop + summary.offsetHeight + parseFloat(getComputedStyle(node).paddingBottom) + node.offsetHeight-node.clientHeight : 0;
  const duration = open ? 380 : 285;
  const resize=node.animate([{height:from+"px"},{height:to+"px"}], {duration, easing:ease});
  const effects=[resize];
  if(faded) effects.push(faded.animate([
    {opacity, translate:open && !previous ? "0 -6px" : "0 0"},
    {opacity:open?1:0, translate:open?"0 0":"0 -3px"}
  ],{duration:open ? 285 : 225, easing:"ease-out",fill:"both"}));
  running.set(node,{open,effects});
  if (open && !previous) {
    const control=summary || node.previousElementSibling;
    const scroller=node.closest<HTMLElement>(".mission-panel,.force-panel,.academy-scroll-surface,.field-guide,.result-card,.kriegsspiel-panel");
    if (control && scroller && scroller.clientHeight>0) {
      const pane=scroller.getBoundingClientRect();
      const top=control.getBoundingClientRect().top;
      const shift=Math.min(top-pane.top-14,top+Math.min(to,340)+65-pane.bottom);
      if(shift>12) window.setTimeout(()=>{
        if(running.get(node)?.effects===effects) scroller.scrollBy({top:shift,behavior:"smooth"});
      },70);
    }
  }
  resize.onfinish=()=>{
    if(running.get(node)?.effects!==effects) return;
    finish();
    for(const effect of effects) effect.cancel();
  };
}

export function toggleReading(event:MouseEvent) {
  if(event.defaultPrevented || !(event.target instanceof Element) || event.target.closest("a,button,input,select")) return;
  const summary=event.target.closest("summary");
  const details=summary?.parentElement;
  if(!summary || !(details instanceof HTMLDetailsElement) ||
    details.matches(".mobile-disclosure,.global-tools-menu,.sound-settings,.flight-weather,.plot-data-readout,.legend,.environment-readout,.weather-menu")) return;
  if(still()) return;
  event.preventDefault();
  unfold(details,!(running.get(details)?.open ?? details.open),summary);
}

export function useReadingPanel(id:string, open:boolean) {
  const previous=useRef<{node:HTMLElement,open:boolean}|null>(null);
  useLayoutEffect(()=>{
    const node=document.getElementById(id);
    if(!node) {previous.current=null;return;}
    if(previous.current?.node===node && previous.current.open!==open) {
      // The hidden attribute updates synchronously for assistive technologies.
      if(!open) node.dataset.unfold="closing";
      unfold(node,open);
    }
    previous.current={node,open};
  });
}
