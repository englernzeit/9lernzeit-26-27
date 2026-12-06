/**
 * Lesson view — a competence page on the new system (DESIGN-SYSTEM.md Part B).
 *
 *   header — back tab · title plaque · open-tasks badge · level menu · PDF
 *   path   — the six slots (§16), ticked when their tasks are done (§20)
 *   stage  — one card at a time; Back / Next, arrow keys and swipe
 *
 * The level is chosen once per device (§15); every level has its own
 * content and its own saved answers. Old units never pass through here.
 */

import { KIT } from "../kit/index.js";
import { el, TICK } from "../kit/util.js";
import { LESSONS } from "../data/lessons/index.js";
import { LEVELS, getLevel, setLevel, levelLabel, getRecords, saveRecord } from "../state/lessonStore.js";
import { getName, setName } from "../state/answersStore.js";
import { createBackTab } from "../components/backTab.js";
import { buildLessonPdf, downloadPdf } from "../utils/pdf.js";

const SLOTS = [
  { id: "warmup", label: "Warm-up" },
  { id: "input", label: "Read" },
  { id: "practice", label: "Practise" },
  { id: "test", label: "Test" },
  { id: "yourTurn", label: "Write" },
  { id: "done", label: "Done" },
];

const RIBBON =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3.5h10.2c.4 0 .7.3.7.7v16.1l-6-4.1-5.9 4.1V4.2c0-.4.4-.7 1-.7Z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>';
const DOWNLOAD =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v10m-4.5-4.5L12 14l4.5-4.5M5.5 19h13" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const ARROW =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.4c4.6-.3 9.3-.2 13.6.1M13.4 6.8c1.9 1.9 3.6 3.6 5.2 5.6-1.7 1.8-3.4 3.6-5.3 5.5" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/**
 * @param {HTMLElement} root
 * @param {string} unitId
 * @param {string} sectionId
 */
export function renderLessonView(root, unitId, sectionId) {
  const lesson = LESSONS[`${unitId}/${sectionId}`];
  root.innerHTML = "";
  if (!lesson) {
    window.location.hash = "/";
    return;
  }
  const level = getLevel();
  if (!level) {
    root.append(levelPicker(null, (lv) => {
      setLevel(lv);
      renderLessonView(root, unitId, sectionId);
    }));
    return;
  }
  root.append(buildLesson(root, lesson, level));
}

/* ======================= the page ======================= */

function buildLesson(root, lesson, level) {
  const L = lesson.levels[level];
  const { unit, id: section } = lesson;
  const records = getRecords(unit, section, level);
  const labelOf = (slot) => lesson.labels?.[slot] ?? SLOTS.find((s) => s.id === slot)?.label ?? slot;
  const german = level === "start" ? "shown" : level === "g" ? "tap" : "none";

  const view = el("div.lesson", { "data-level": level });
  const tasks = []; // counted tasks: { id, slot, title, counted }
  const cards = []; // { slot, node }

  /* --- records ------------------------------------------------ */
  const rec = (id) => (records[id] ??= {});
  const save = (id) => saveRecord(unit, section, level, id, records[id]);
  const isDone = (t) => !!records[t.id]?.result?.done;

  function ctxFor(task) {
    return {
      state: records[task.id]?.state ?? null,
      update(state, result) {
        const r = rec(task.id);
        r.state = state;
        r.result = result;
        if (result.checked && r.firstScore == null) r.firstScore = result.score;
        save(task.id);
        refresh();
      },
    };
  }

  /* --- cards -------------------------------------------------- */
  function header(slot, task, { kicker } = {}) {
    const head = el("header.lcard__head", {},
      el("span.lcard__kicker", { text: kicker ?? labelOf(slot) }),
      el("h2.lcard__title", { text: task.title }));
    if (task.intro) {
      const intro = el("div.lcard__intro", {}, el("p", { text: task.intro }));
      if (task.introDe && german !== "none") {
        const de = el("p.lcard__de", { text: task.introDe });
        if (german === "tap") {
          de.hidden = true;
          const btn = el("button.lcard__de-btn", { type: "button", text: "Deutsch", "aria-expanded": "false" });
          btn.addEventListener("click", () => {
            de.hidden = !de.hidden;
            btn.setAttribute("aria-expanded", String(!de.hidden));
          });
          intro.append(btn);
        }
        intro.append(de);
      }
      head.append(intro);
    }
    return head;
  }

  function taskCard(slot, task, counted = true) {
    const node = el(`section.lcard.lcard--${slot}.lcard--${task.type}`, { "aria-label": task.title });
    node.append(header(slot, task), el("div.lcard__body", {}, KIT[task.type](task, ctxFor(task))));
    if (counted && task.counted !== false) tasks.push({ id: task.id, slot, title: task.title });
    cards.push({ slot, node });
  }

  // Warm-up: the story note, today's goal, the key words
  {
    const w = L.warmup;
    const node = el("section.lcard.lcard--warmup", { "aria-label": w.title });
    const note = el("div.warm__note", {},
      el("p.warm__hello", { text: w.title }),
      el("p.warm__says", { text: w.note }));
    if (w.noteDe && german === "shown") note.append(el("p.warm__de", { text: w.noteDe }));
    const story = el("div.warm__story", {},
      el("figure.warm__polaroid", {},
        el("div.warm__pic", { role: "img", "aria-label": `Picture coming: ${w.picture}` },
          el("span.warm__pic-tag", { text: "Bild folgt" }),
          el("span.warm__pic-what", { text: w.picture }))),
      note);
    const goal = el("div.warm__goal", {},
      el("p.warm__goal-label", { text: "Today" }),
      el("p.warm__goal-text", { text: w.goal }),
      w.goalDe && german === "shown" ? el("p.warm__de", { text: w.goalDe }) : null);
    const words = el("div.warm__words", {},
      el("p.warm__words-intro", { text: w.wordsIntro }),
      KIT.words(w, null));
    node.append(el("span.lcard__kicker", { text: labelOf("warmup") }), el("div.warm", {}, story, el("div.warm__right", {}, goal, words)));
    cards.push({ slot: "warmup", node });
  }

  // Input: the text
  {
    const node = el("section.lcard.lcard--input", { "aria-label": L.input.title });
    node.append(header("input", L.input), el("div.lcard__body.lcard__body--scroll", {}, KIT.text(L.input)));
    cards.push({ slot: "input", node });
  }

  L.practice.forEach((t) => taskCard("practice", t));
  L.test.forEach((t) => taskCard("test", t));
  taskCard("yourTurn", L.yourTurn);

  // Done: what is still open, the self-check, name + PDF
  const selfTask = { id: "self", type: "self-check", title: "How did it go?", lines: L.selfCheck };
  tasks.push({ id: "self", slot: "done", title: "Self-check" });
  const openList = el("ul.done__open");
  const openHead = el("p.done__open-head");
  const nameInput = el("input.done__name", { type: "text", value: getName(), placeholder: "Your name", "aria-label": "Your name", autocomplete: "name" });
  nameInput.addEventListener("input", () => setName(nameInput.value));
  const pdfBtn = el("button.kit-btn.kit-btn--ink.done__pdf", { type: "button", html: `${DOWNLOAD}<span>PDF for my teacher</span>` });
  pdfBtn.addEventListener("click", makePdf);
  {
    const node = el("section.lcard.lcard--done", { "aria-label": "Done" });
    node.append(
      el("span.lcard__kicker", { text: labelOf("done") }),
      el("div.done", {},
        el("div.done__left", {},
          el("h2.lcard__title", { text: "How did it go?" }),
          el("p.lcard__intro-p", { text: "Tap a face for every line." }),
          KIT["self-check"](selfTask, ctxFor(selfTask))),
        el("div.done__right", {},
          el("div.done__note", {}, openHead, openList),
          el("label.done__name-wrap", {}, el("span", { text: "Name" }), nameInput),
          pdfBtn)),
    );
    cards.push({ slot: "done", node });
  }

  if (L.challenge) {
    const node = el("section.lcard.lcard--challenge.lcard--write", { "aria-label": L.challenge.title });
    node.append(
      header("challenge", L.challenge, { kicker: "Extra · if you have time" }),
      el("div.lcard__body", {}, KIT[L.challenge.type](L.challenge, ctxFor(L.challenge))));
    cards.push({ slot: "challenge", node });
  }

  /* --- header ------------------------------------------------- */
  const badge = el("p.lhead__badge", { "aria-live": "polite" });
  const levelBtn = el("button.lhead__icon", { type: "button", html: RIBBON, "aria-label": "Change your course", title: "Kurs" });
  levelBtn.addEventListener("click", () => {
    view.append(levelPicker(level, (lv) => {
      setLevel(lv);
      renderLessonView(root, unit, section);
    }, () => view.querySelector(".lpick")?.remove()));
  });
  const headPdf = el("button.lhead__icon.lhead__icon--pdf", { type: "button", html: DOWNLOAD, "aria-label": "Download the PDF for your teacher" });
  headPdf.addEventListener("click", makePdf);

  const path = el("nav.lpath", { "aria-label": "Your way through the page" });
  const pathItems = SLOTS.map((s) => {
    const b = el("button.lpath__slot", { type: "button" },
      el("span.lpath__dot", { html: TICK }),
      el("span.lpath__label", { text: labelOf(s.id) }));
    b.addEventListener("click", () => go(cards.findIndex((c) => c.slot === s.id)));
    path.append(b);
    return { slot: s.id, b };
  });

  view.append(
    el("header.lhead", {},
      createBackTab("Back to Map", "/"),
      el("div.lhead__plaque", {},
        el("h1.lhead__title", { text: lesson.title }),
        el("p.lhead__sub", { text: lesson.competence })),
      el("div.lhead__tools", {}, badge, levelBtn, headPdf)),
    path,
  );

  /* --- stage + navigation -------------------------------------- */
  const stage = el("main.lstage");
  cards.forEach(({ node }, i) => {
    node.classList.add(i % 2 ? "lcard--tilt-r" : "lcard--tilt-l");
    node.prepend(el("span.lcard__tape.lcard__tape--l", { "aria-hidden": "true" }), el("span.lcard__tape.lcard__tape--r", { "aria-hidden": "true" }));
    stage.append(node);
  });
  const prev = el("button.lnav__btn.lnav__btn--prev", { type: "button", html: `${ARROW}<span>Back</span>` });
  const next = el("button.lnav__btn.lnav__btn--next", { type: "button", html: `<span>Next</span>${ARROW}` });
  prev.addEventListener("click", () => go(pos - 1));
  next.addEventListener("click", () => go(pos + 1));
  view.append(stage, el("footer.lnav", {}, prev, next));

  let pos = Math.min(records._pos?.state ?? 0, cards.length - 1);

  function go(i) {
    if (i < 0 || i >= cards.length) return;
    pos = i;
    cards.forEach(({ node }, k) => {
      node.classList.toggle("is-current", k === i);
      node.classList.toggle("is-before", k < i);
      node.classList.toggle("is-after", k > i);
      node.inert = k !== i;
    });
    prev.disabled = i === 0;
    next.disabled = i === cards.length - 1;
    const nextSlot = cards[i + 1]?.slot;
    next.querySelector("span").textContent = nextSlot === "challenge" ? "Extra" : "Next";
    const visited = (records._visited ??= {}).state ?? {};
    visited[cards[i].slot] = true;
    records._visited = { state: visited };
    records._pos = { state: i };
    save("_visited");
    save("_pos");
    refresh();
  }

  /* --- progress (§20, §21) ------------------------------------ */
  function openTasks() {
    return tasks.filter((t) => !isDone(t));
  }

  function refresh() {
    const open = openTasks();
    const n = open.length;
    badge.textContent = n ? (german === "shown" ? `${n} open · ${n} offen` : `${n} open`) : "";
    badge.hidden = n === 0;

    const visited = records._visited?.state ?? {};
    for (const { slot, b } of pathItems) {
      const own = tasks.filter((t) => t.slot === slot);
      const done = own.length ? own.every(isDone) : !!visited[slot];
      b.classList.toggle("is-done", done);
      const current = cards[pos]?.slot === slot;
      b.classList.toggle("is-current", current);
      b.setAttribute("aria-current", current ? "step" : "false");
    }

    openList.innerHTML = "";
    if (n) {
      openHead.textContent = german === "shown" ? `Still open · Noch offen (${n})` : `Still open (${n})`;
      for (const t of open) openList.append(el("li", { text: `${labelOf(t.slot)} · ${t.title}` }));
    } else {
      openHead.textContent = german === "shown" ? "Everything is done! · Alles erledigt!" : "Everything is done!";
    }
  }

  /* --- keyboard + swipe --------------------------------------- */
  const typing = (t) => t instanceof HTMLElement && (t.matches("input, textarea") || t.isContentEditable);
  const onKey = (e) => {
    if (!document.body.contains(view)) {
      document.removeEventListener("keydown", onKey);
      return;
    }
    if (typing(e.target) || view.querySelector(".lpick")) return;
    if (e.key === "ArrowRight") go(pos + 1);
    if (e.key === "ArrowLeft") go(pos - 1);
  };
  document.addEventListener("keydown", onKey);
  let sx = null;
  let sy = 0;
  stage.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse" || typing(e.target)) return;
    sx = e.clientX;
    sy = e.clientY;
  });
  stage.addEventListener("pointerup", (e) => {
    if (sx == null) return;
    const dx = e.clientX - sx;
    const dy = e.clientY - sy;
    sx = null;
    if (Math.abs(dx) > 80 && Math.abs(dy) < 50) go(pos + (dx < 0 ? 1 : -1));
  });

  /* --- PDF (§22) ---------------------------------------------- */
  function percentDone() {
    return Math.round((100 * tasks.filter(isDone).length) / tasks.length);
  }

  function makePdf() {
    const name = (getName() || "").trim();
    if (!name) {
      go(cards.findIndex((c) => c.slot === "done"));
      nameInput.focus();
      nameInput.classList.add("is-missing");
      return;
    }
    const all = [...L.practice, ...L.test, L.yourTurn];
    const pct = percentDone();
    const doc = {
      title: `${lesson.competence} · ${lesson.title}`,
      name,
      level: levelLabel(level),
      date: new Date().toLocaleDateString("de-DE"),
      percent: pct,
      open: openTasks().map((t) => `${labelOf(t.slot)} · ${t.title}`),
      tasks: all.map((t) => {
        const r = records[t.id] ?? {};
        const slot = tasks.find((x) => x.id === t.id)?.slot;
        return {
          heading: `${labelOf(slot)} · ${t.title}`,
          write: t.type === "write",
          min: t.min,
          words: r.result?.words ?? 0,
          done: !!r.result?.done,
          score: r.result?.checked ? r.result.score : null,
          firstScore: r.firstScore ?? null,
          total: r.result?.total ?? null,
          items: r.result?.items ?? [],
        };
      }),
      selfCheck: records.self?.result?.items ?? L.selfCheck.map((l) => ({ label: l, answer: "" })),
      plan: {
        title: lesson.plan.title,
        level: levelLabel(level),
        rows: lesson.plan.rows.map((row) => ({
          competence: row.competence,
          dates: row.dates,
          task: row.task?.[level] ?? "",
          percent: row.section === section ? pct : planPercent(unit, row.section, level),
        })),
      },
    };
    const blob = buildLessonPdf(doc);
    const safe = name.replace(/[^\p{L}\p{N}]+/gu, "_");
    downloadPdf(blob, `${lesson.competence}_${levelLabel(level)}_${safe}.pdf`);
  }

  go(pos);
  return view;
}

/** Completeness of another competence page on this iPad (null = never opened). */
function planPercent(unit, section, level) {
  if (!section) return null;
  const lesson = LESSONS[`${unit}/${section}`];
  if (!lesson) return null;
  const records = getRecords(unit, section, level);
  if (!Object.keys(records).length) return null;
  const L = lesson.levels[level];
  const ids = [...L.practice, ...L.test, L.yourTurn].map((t) => t.id).concat("self");
  return Math.round((100 * ids.filter((id) => records[id]?.result?.done).length) / ids.length);
}

/* ======================= level picker ======================= */

/**
 * Full-screen picker. `current` = null on the first visit (no way out),
 * otherwise the quiet "change your course" menu.
 */
function levelPicker(current, onPick, onClose) {
  const DESCR = {
    start: "Mit Hilfe auf Deutsch",
    g: "Grundkurs",
    e: "Erweiterungskurs",
  };
  const box = el("div.lpick", { role: "dialog", "aria-modal": "true", "aria-label": "Choose your course" });
  const sheet = el("div.lpick__sheet", {},
    el("h2.lpick__title", { text: current ? "Change your course" : "Which course are you in?" }),
    el("p.lpick__de", { text: current ? "Deine Antworten bleiben gespeichert." : "In welchem Kurs bist du? Du wählst nur einmal." }));
  const row = el("div.lpick__row");
  for (const l of LEVELS) {
    const b = el(`button.lpick__opt.lpick__opt--${l.id}`, { type: "button", "aria-pressed": String(l.id === current) },
      el("span.lpick__name", { text: l.label }),
      el("span.lpick__descr", { text: DESCR[l.id] }));
    b.addEventListener("click", () => onPick(l.id));
    row.append(b);
  }
  sheet.append(row);
  if (onClose) {
    sheet.append(el("button.lpick__close", { type: "button", text: "Keep my course", onclick: onClose }));
    box.addEventListener("click", (e) => e.target === box && onClose());
  }
  box.append(sheet);
  return box;
}
