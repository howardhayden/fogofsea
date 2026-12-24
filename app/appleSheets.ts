import {toggleReading} from "./readingMotion";
import { useEffect } from "react";

const compact = () => matchMedia("(max-width:760px)").matches;
const reduced = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
const active = new WeakSet<HTMLElement>();

// Keep the underlying control inert until the sheet finishes, then restore focus.
export function dismissSheet(done: () => void) {
  const sheet = Array.from(document.querySelectorAll<HTMLElement>(".modal-backdrop:not([inert]) > section, .academy-backdrop > section")).at(-1);
  if (!sheet || reduced() || !sheet.animate) { done(); return; }
  if (active.has(sheet)) return;
  active.add(sheet);
  const slide = compact() && !sheet.classList.contains("confirm-dialog");
  const duration = slide ? 220 : 145;
  const target = slide ? "translateY(110%)" : "scale(.96) translateY(6px)";
  const animation = sheet.animate([{transform:getComputedStyle(sheet).transform,opacity:1},{transform:target,opacity:slide ? .95 : 0}], {duration,fill:"forwards",easing:"cubic-bezier(.32,0,.68,.25)"});
  sheet.parentElement?.animate([{opacity:1},{opacity:0}],{duration,fill:"forwards",easing:"ease-in"});
  animation.finished.then(done,done);
}

export function useAppleSheets() {
  useEffect(() => {
    let drag: {sheet:HTMLElement; y:number; start:number; id:number} | undefined;
    const menus = ".sound-settings, .global-tools-menu, .mobile-disclosure, .flight-weather";
    function down(e:PointerEvent) {
      if (!(e.target instanceof Element)) return;
      for (const menu of document.querySelectorAll<HTMLDetailsElement>(menus)) {
        if (menu.open && !menu.contains(e.target)) menu.open = false;
      }
      if (!compact() || !e.isPrimary || e.target.closest("button, input, select, a, summary")) return;
      const head = e.target.closest<HTMLElement>(".guide-header, .academy-header, .sheet-title");
      const sheet = head?.closest<HTMLElement>("[role=dialog]");
      if (!head || !sheet) return;
      head.setPointerCapture(e.pointerId);
      drag = {sheet, y:e.clientY, start:e.timeStamp, id:e.pointerId};
    }
    function move(e:PointerEvent) {
      if (drag && drag.id===e.pointerId && !reduced()) drag.sheet.style.transform = "translateY("+Math.max(0,e.clientY-drag.y)+"px)";
    }
    function end(e:PointerEvent) {
      if (!drag || drag.id!==e.pointerId) return;
      const {sheet,y,start} = drag;
      drag = undefined;
      const distance = e.clientY-y;
      const close = sheet.querySelector<HTMLButtonElement>(".guide-header > button,.academy-close,.sheet-close");
      if (close && !close.disabled && e.type==="pointerup" && (distance>96 || (distance>38 && distance/Math.max(e.timeStamp-start,1)>.58))) {
        close.click();
      } else {
        if (!reduced()) sheet.animate([{transform:sheet.style.transform || "none"},{transform:"translateY(0)"}], {duration:290,easing:"cubic-bezier(.16,1.2,.3,1)"});
        sheet.style.removeProperty("transform");
      }
    }
    function keys(e:KeyboardEvent) {
      if (!(e.target instanceof Element)) return;
      const menu = e.target.closest<HTMLDetailsElement>(menus);
      // Sound settings can be opened from a different toolbar or drawer.
      // Its own handler restores focus to the actual invoking element.
      if (!menu?.open || e.defaultPrevented || menu.matches(".sound-settings")) return;
      const summary = menu.querySelector("summary");
      if (e.key==="Escape") { e.preventDefault(); e.stopPropagation(); menu.open=false; summary?.focus(); }
      if (["ArrowUp","ArrowDown"].includes(e.key) && !e.target.closest("select,input")) {
        const actions = Array.from(menu.querySelectorAll<HTMLButtonElement>("button:not(.mobile-menu-scrim):enabled")).filter(b=>b.getClientRects().length);
        if (actions.length) {
          e.preventDefault();
          const index = actions.indexOf(e.target as HTMLButtonElement);
          actions[(index + (e.key==="ArrowDown" ? 1 : index<0 ? 0 : -1) + actions.length)%actions.length].focus();
        }
      }
    }
    document.addEventListener("click",toggleReading);
    document.addEventListener("pointerdown",down,true);
    document.addEventListener("pointermove",move);
    document.addEventListener("pointerup",end);
    document.addEventListener("pointercancel",end);
    document.addEventListener("keydown",keys,true);
    return () => {
      document.removeEventListener("click",toggleReading);
      document.removeEventListener("pointerdown",down,true);
      document.removeEventListener("pointermove",move);
      document.removeEventListener("pointerup",end);
      document.removeEventListener("pointercancel",end);
      document.removeEventListener("keydown",keys,true);
    };
  },[]);
}
