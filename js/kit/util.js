/**
 * Kit helpers shared by every widget (DESIGN-SYSTEM.md §18).
 *
 * The widget contract: `createX(task, ctx)` returns one element and calls
 * `ctx.update(state, result)` whenever the learner changes something.
 *   state  — whatever the widget needs to restore itself (saved per level)
 *   result — { done, checked?, score?, total?, items: [{ label, answer, ok?, own? }] }
 * `ctx.state` holds the saved state (or null) when the widget is built.
 */

/** Shuffle a copy (Math.random — a fresh order for every learner). */
export function shuffled(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  // Never hand back the original order when there is a choice
  if (a.length > 2 && a.every((x, i) => x === arr[i])) return shuffled(arr);
  return a;
}

/**
 * Tiny element builder: el("div.card.card--x", { onclick, text, html, attrs }, ...children)
 */
export function el(spec, props = {}, ...children) {
  const [tag, ...classes] = spec.split(".");
  const node = document.createElement(tag || "div");
  if (classes.length) node.className = classes.join(" ");
  for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k === "text") node.textContent = v;
    else if (k === "html") node.innerHTML = v;
    else if (k.startsWith("on")) node.addEventListener(k.slice(2), v);
    else if (k === "style") node.style.cssText = v;
    else node.setAttribute(k, v === true ? "" : v);
  }
  for (const c of children.flat()) {
    if (c == null || c === false) continue;
    node.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return node;
}

/** Read an English phrase aloud (Web Speech, en-GB); silent without it. */
export function say(text, rate = 0.9) {
  try {
    const synth = window.speechSynthesis;
    if (!synth) return;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/[“”"]/g, ""));
    u.lang = "en-GB";
    u.rate = rate;
    synth.speak(u);
  } catch {
    /* no speech on this device */
  }
}

/** Count words the way a teacher would: letters (with ' and -) in a row. */
export function countWords(text) {
  return (text.match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) ?? []).length;
}

/** Hand-drawn ink tick / cross (DS §10) for right / wrong marks. */
export const TICK =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13.5c2.2 1.6 3.7 3.4 5 5.6C11.6 12.8 15.6 7.6 20.5 4" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
export const CROSS =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6.5c4 3.6 8 7.6 12 11.4M18.2 5.8C14 9.6 9.9 13.7 5.8 18.3" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';

/**
 * The shared "Check" row: button + feedback line. `onCheck` returns
 * { score, total }; the row shows a friendly line in handwriting.
 */
export function checkRow(onCheck, { label = "Check" } = {}) {
  const msg = el("span.kit-check__msg", { "aria-live": "polite" });
  const btn = el("button.kit-btn.kit-btn--ink", { type: "button", text: label });
  btn.addEventListener("click", () => {
    const { score, total } = onCheck();
    showScore(msg, score, total);
  });
  return { row: el("div.kit-check", {}, btn, msg), msg, btn };
}

export function showScore(msg, score, total) {
  msg.textContent =
    score === total ? `${score} / ${total} — all right!` : `${score} / ${total} — look at the red ones again.`;
  msg.classList.toggle("is-full", score === total);
}

/** Mark an element right / wrong with a tick or cross badge. */
export function mark(node, ok) {
  node.classList.toggle("is-right", ok === true);
  node.classList.toggle("is-wrong", ok === false);
  let badge = node.querySelector(":scope > .kit-mark");
  if (ok == null) {
    badge?.remove();
    return;
  }
  if (!badge) {
    badge = el("span.kit-mark", { "aria-hidden": "true" });
    node.append(badge);
  }
  badge.innerHTML = ok ? TICK : CROSS;
}
