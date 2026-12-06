/**
 * words — the key words of the week as small paper cards: tap to hear
 * the word and turn the card to its German meaning. Not counted.
 *
 * task.words = [{ en, de }]
 */

import { el, say } from "./util.js";

export function createWords(task) {
  const grid = el("div.kit-words");
  for (const w of task.words) {
    const card = el("button.kit-word", { type: "button", "aria-label": `${w.en} — ${w.de}` },
      el("span.kit-word__en", { text: w.en }),
      el("span.kit-word__de", { text: w.de, "aria-hidden": "true" }),
    );
    card.addEventListener("click", () => {
      card.classList.add("is-open");
      say(w.en.replace(/sth\./g, "something"), 0.85);
    });
    grid.append(card);
  }
  return grid;
}
