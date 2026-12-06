/**
 * The widget kit (DESIGN-SYSTEM.md §18). A page is built only from these.
 * Not built yet: audio, rule, speak — they come with the first page that needs them.
 */

import { createText } from "./text.js";
import { createWords } from "./words.js";
import { createChoice } from "./choice.js";
import { createTrueFalse } from "./trueFalse.js";
import { createGaps } from "./gaps.js";
import { createMatch } from "./match.js";
import { createSort } from "./sort.js";
import { createOrder } from "./order.js";
import { createWrite } from "./write.js";
import { createSelfCheck } from "./selfCheck.js";

export const KIT = {
  text: createText,
  words: createWords,
  choice: createChoice,
  "true-false": createTrueFalse,
  gaps: createGaps,
  match: createMatch,
  sort: createSort,
  order: createOrder,
  write: createWrite,
  "self-check": createSelfCheck,
};

/** Widgets that only show something; they are never counted as tasks. */
export const SHOW_ONLY = new Set(["text", "words"]);
