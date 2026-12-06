/**
 * Lesson view — a competence page on the new system (DESIGN-SYSTEM.md Part B).
 * Look: the journal page (§26).
 *
 *   header — on the teal cover: Map · title · the six slots · "n tasks open" · course · PDF
 *   sheet  — one torn page of map paper; one card at a time on it
 *   card   — head (title + instruction) · the widget · bottom bar (Back · Check · Next)
 *
 * Everything the student presses to do the task is clay; navigation and
 * text stay flat. When a task is finished, a postmark lands on the card.
 * The level is chosen once per device (§15); every level has its own
 * content and its own saved answers. Old units never pass through here.
 */

import { KIT } from "../kit/index.js";
import { el, RING } from "../kit/util.js";
import { LESSONS } from "../data/lessons/index.js";
import { LEVELS, getLevel, setLevel, levelLabel, getRecords, saveRecord } from "../state/lessonStore.js";
import { getName, setName } from "../state/answersStore.js";
import { buildLessonPdf, downloadPdf } from "../utils/pdf.js";

const SLOTS = [
  { id: "warmup", label: "Warm-up" },
  { id: "input", label: "Read" },
  { id: "practice", label: "Practise" },
  { id: "test", label: "Test" },
  { id: "yourTurn", label: "Write" },
  { id: "done", label: "Done" },
];

// Line icons, one set (lucide shapes), 18 px, stroke 1.5
const icon = (paths) => `<svg class="licon" viewBox="0 0 24 24" aria-hidden="true">${paths}</svg>`;
const MAP = icon('<path d="M9 4 3 7v13l6-3 6 3 6-3V4l-6 3-6-3z"/><path d="M9 4v13M15 7v13"/>');
const DOWNLOAD = icon('<path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14"/>');
const COURSE = icon('<path d="M7 4h10v16l-5-3.5L7 20z"/>');
const PAPER = icon('<path d="M4 20h15a2 2 0 0 0 2-2V5a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v13a2 2 0 0 1-4 0v-7a1 1 0 0 1 1-1h3"/><path d="M11 8h6M11 12h6M11 16h4"/>');

/** Paper edges and the postmark arc live in one hidden SVG per document. */
function ensureDefs() {
  if (document.getElementById("lesson-defs")) return;
  document.body.insertAdjacentHTML(
    "beforeend",
    `<svg id="lesson-defs" width="0" height="0" style="position:absolute" aria-hidden="true">
      <filter id="l-tear-page" x="-3%" y="-3%" width="106%" height="106%"><feTurbulence type="fractalNoise" baseFrequency=".04" numOctaves="4" seed="2"/><feDisplacementMap in="SourceGraphic" scale="8" xChannelSelector="R" yChannelSelector="G"/></filter>
      <filter id="l-tear-note" x="-6%" y="-10%" width="112%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".06" numOctaves="3" seed="9"/><feDisplacementMap in="SourceGraphic" scale="7" xChannelSelector="R" yChannelSelector="G"/></filter>
      <filter id="l-tear-clip" x="-4%" y="-4%" width="108%" height="108%"><feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="3" seed="5"/><feDisplacementMap in="SourceGraphic" scale="6" xChannelSelector="R" yChannelSelector="G"/></filter>
      <path id="l-arc" d="M66 66m-50 0a50 50 0 1 1 100 0a50 50 0 1 1 -100 0"/>
    </svg>`,
  );
}

/** The postmark: the moment a task is finished (§26). */
function postmark(arc) {
  const box = el("div", {
    html: `<svg class="lstamp" viewBox="0 0 132 132" aria-hidden="true">
      <circle cx="66" cy="66" r="62" fill="none" stroke="currentColor" stroke-width="2.5"/>
      <circle cx="66" cy="66" r="38" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <text font-size="11" letter-spacing="2.2"><textPath href="#l-arc">${arc}</textPath></text>
      <text class="lstamp__big" x="66" y="74" text-anchor="middle" font-size="24" font-weight="700"></text>
      <text class="lstamp__small" x="66" y="90" text-anchor="middle" font-size="11"></text>
    </svg>`,
  });
  return box.firstElementChild;
}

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
  ensureDefs();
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
  const arcBase = lesson.stamp ?? lesson.title.toUpperCase();

  const view = el("div.lesson", { "data-level": level });
  const tasks = []; // counted tasks: { id, slot, title }
  const cards = []; // { slot, node, kind, task?, stamp?, back, next }
  let pos = 0;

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
  function head(task, extra) {
    const h = el("header.lcard__head", {}, el("h2.lcard__title", { text: task.title }));
    if (extra) h.append(el("p.lcard__extra", { text: extra }));
    if (task.intro) {
      const intro = el("div.lcard__intro", {}, el("p", { text: task.intro }));
      if (task.introDe && german !== "none") {
        const de = el("p.lcard__de", { text: task.introDe, lang: "de" });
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
      h.append(intro);
    }
    return h;
  }

  /**
   * One card = head + content + the bottom bar. The widget's Check row
   * moves into the bar, so Back, Check and Next are always in one place.
   * kind: "show" (nothing to do: Next is the ochre button), "task"
   * (Check is ochre until checked, then Next), "done" (the PDF is).
   */
  function addCard(slot, node, main, kind, task) {
    const back = el("button.lbtn.lbtn--quiet.lcard__back", { type: "button", text: "Back" });
    const next = el("button.lbtn.clay.lcard__next", { type: "button", text: "Next" });
    const bar = el("footer.lcard__bar", {}, back, el("span.lcard__gap"));
    const check = main.querySelector(".kit-check");
    if (check) bar.append(check);
    bar.append(next);
    node.append(main, bar);
    back.addEventListener("click", () => go(pos - 1));
    next.addEventListener("click", () => go(pos + 1));
    const card = { slot, node, kind, task, back, next };
    if (kind === "task") {
      card.stamp = postmark(`${arcBase} · ${task.type === "write" ? "WRITTEN" : "CHECKED"} ·`);
      node.append(card.stamp);
      // after the widget has checked: remember this score and stamp again
      node.addEventListener("click", (e) => {
        if (!e.target.closest?.(".kit-check__btn")) return;
        const r = records[task.id];
        if (!r?.result?.checked) return;
        r.lastScore = r.result.score;
        save(task.id);
        card.stamp.classList.remove("is-stamped");
        void card.stamp.getBoundingClientRect();
        refresh();
      });
    }
    cards.push(card);
  }

  function taskCard(slot, task, { counted = true, extra } = {}) {
    const node = el(`section.lcard.lcard--${slot}.lcard--${task.type}`, { "aria-label": task.title });
    const h = head(task, extra);
    const main = el("div.lcard__main", {}, h,
      el("div.lcard__body", {}, KIT[task.type](task, ctxFor(task))));
    // Tasks that ask for "the line" can open the article next to them
    if (task.withLine || task.showText) textToggle(main, h);
    if (counted && task.counted !== false) tasks.push({ id: task.id, slot, title: task.title });
    addCard(slot, node, main, "task", task);
  }

  /** "Show the text": the article clipping opens beside the task (below it on portrait). */
  function textToggle(main, h) {
    const label = el("span", { text: "Show the text" });
    const btn = el("button.clay.lcard__textbtn", { type: "button", "aria-expanded": "false" });
    btn.innerHTML = PAPER;
    btn.append(label);
    let pane = null;
    btn.addEventListener("click", () => {
      if (!pane) {
        pane = el("div.lclip.lcard__pane", { role: "region", "aria-label": L.input.text.headline }, KIT.text(L.input));
        main.append(pane);
      }
      const open = !main.classList.contains("is-text-open");
      main.classList.toggle("is-text-open", open);
      pane.hidden = !open;
      btn.setAttribute("aria-expanded", String(open));
      label.textContent = open ? "Hide the text" : "Show the text";
    });
    h.classList.add("has-tool");
    h.append(btn);
  }

  // Warm-up: the story scene with Jonas's note, today's goal, the key words
  {
    const w = L.warmup;
    const node = el("section.lcard.lcard--warmup", { "aria-label": w.title });
    const note = el("div.warm__note", {},
      el("p.warm__hello", { text: w.title }),
      el("p.warm__says", { text: w.note }));
    if (w.noteDe && german === "shown") note.append(el("p.warm__de", { text: w.noteDe, lang: "de" }));
    const scene = el("figure.warm__scene", {},
      w.image ? el("img", { src: w.image, alt: `Watercolour sketch: ${w.picture}` }) : null,
      note);
    const goal = el("div.warm__goal", {},
      el("h2.warm__goal-h", { text: w.goalTitle ?? "Today" }),
      el("p.warm__goal-text", { text: w.goal }),
      w.goalDe && german === "shown" ? el("p.warm__de", { text: w.goalDe, lang: "de" }) : null,
      el("p.warm__label", { text: w.wordsIntro.replace(/\.$/, "") }),
      KIT.words(w, null));
    const main = el("div.lcard__main.warm", { "data-image": w.image ? "yes" : "no" }, scene, goal);
    addCard("warmup", node, main, "show");
  }

  // Input: the article, pasted in as a newspaper clipping
  {
    const node = el("section.lcard.lcard--input", { "aria-label": L.input.title });
    const main = el("div.lcard__main", {}, head(L.input), el("div.lclip", {}, KIT.text(L.input)));
    addCard("input", node, main, "show");
  }

  L.practice.forEach((t) => taskCard("practice", t));
  L.test.forEach((t) => taskCard("test", t));
  taskCard("yourTurn", L.yourTurn);

  // Done: the self-check, what is still open, name + PDF
  const selfTask = { id: "self", type: "self-check", title: "How did it go?", lines: L.selfCheck };
  tasks.push({ id: "self", slot: "done", title: "Self-check" });
  const openList = el("ul.done__open");
  const openHead = el("p.done__open-head");
  const nameInput = el("input.done__name.lwell", { type: "text", value: getName(), placeholder: "First and last name", autocomplete: "name" });
  nameInput.addEventListener("input", () => {
    setName(nameInput.value);
    nameInput.classList.remove("is-missing");
  });
  const pdfBtn = el("button.lbtn.clay.clay--ochre.done__pdf", { type: "button", html: `${DOWNLOAD}<span>PDF for my teacher</span>` });
  pdfBtn.addEventListener("click", makePdf);
  {
    const node = el("section.lcard.lcard--done", { "aria-label": "Done" });
    const main = el("div.lcard__main.done", {},
      el("div.done__left", {},
        el("header.lcard__head", {},
          el("h2.lcard__title", { text: "How did it go?" }),
          el("div.lcard__intro", {}, el("p", { text: "Tap a face for every line." }))),
        KIT["self-check"](selfTask, ctxFor(selfTask))),
      el("div.done__right", {},
        el("div.done__note", {}, openHead, openList),
        el("label.done__name-wrap", {}, el("span", { text: "Your name for the PDF" }), nameInput),
        pdfBtn));
    addCard("done", node, main, "done");
  }
  // The whole page finished (the 90 % rule, §21): the last postmark
  const doneStamp = postmark(`${arcBase} · DONE ·`);
  doneStamp.classList.add("lstamp--page");
  cards.find((c) => c.slot === "done").node.append(doneStamp);

  if (L.challenge) {
    taskCard("challenge", L.challenge, { counted: false, extra: "Extra, if you have time. It does not count." });
  }

  // Labels that depend on the neighbours
  cards.forEach((c, i) => {
    if (i === 0) c.back.classList.add("is-hidden");
    if (i === cards.length - 1) c.next.hidden = true;
    if (cards[i + 1]?.slot === "challenge") c.next.textContent = "Extra";
  });

  /* --- header ------------------------------------------------- */
  const openCount = el("p.lhead__open", { "aria-live": "polite" });
  const levelBtn = el("button.lhead__level", { type: "button", html: COURSE, "aria-label": "Change your course", title: "Kurs" });
  levelBtn.addEventListener("click", () => {
    view.append(levelPicker(level, (lv) => {
      setLevel(lv);
      renderLessonView(root, unit, section);
    }, () => view.querySelector(".lpick")?.remove()));
  });
  const headPdf = el("button.lhead__pdf.clay.clay--teal", { type: "button", html: DOWNLOAD, "aria-label": "Download the PDF for your teacher" });
  headPdf.addEventListener("click", makePdf);
  const mapBtn = el("button.lhead__map", { type: "button", html: `${MAP}<span>Map</span>`, "aria-label": "Back to the map" });
  mapBtn.addEventListener("click", () => (window.location.hash = "/"));

  const path = el("nav.lpath", { "aria-label": "Your way through the page" });
  const pathItems = SLOTS.map((s) => {
    const b = el("button.lpath__slot", { type: "button" },
      el("span.lpath__mark", { html: RING }),
      el("span.lpath__label", { text: labelOf(s.id) }));
    b.addEventListener("click", () => go(cards.findIndex((c) => c.slot === s.id)));
    path.append(b);
    return { slot: s.id, b };
  });

  view.append(
    el("header.lhead", {},
      mapBtn,
      el("h1.lhead__title", {}, lesson.title, el("span.lhead__sub", { text: lesson.competence })),
      path,
      openCount,
      levelBtn,
      headPdf),
  );

  /* --- the sheet + navigation ---------------------------------- */
  const sheet = el("main.lsheet");
  cards.forEach(({ node }) => sheet.append(node));
  view.append(sheet);

  pos = Math.min(records._pos?.state ?? 0, cards.length - 1);

  function go(i) {
    if (i < 0 || i >= cards.length) return;
    pos = i;
    cards.forEach(({ node }, k) => {
      node.classList.toggle("is-current", k === i);
      node.classList.toggle("is-before", k < i);
      node.inert = k !== i;
    });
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
    const word = n === 1 ? "task" : "tasks";
    openCount.textContent = n ? (german === "shown" ? `${n} ${word} open / ${n} offen` : `${n} ${word} open`) : "";
    openCount.hidden = n === 0;

    const visited = records._visited?.state ?? {};
    for (const { slot, b } of pathItems) {
      const own = tasks.filter((t) => t.slot === slot);
      const done = own.length ? own.every(isDone) : !!visited[slot];
      b.classList.toggle("is-done", done);
      const current = cards[pos]?.slot === slot;
      b.classList.toggle("is-current", current);
      b.setAttribute("aria-current", current ? "step" : "false");
    }

    // The ochre button is always the thing to do next
    for (const c of cards) {
      if (c.kind === "show") c.next.classList.add("clay--ochre");
      if (c.kind !== "task") continue;
      const r = records[c.task.id];
      const res = r?.result;
      const done = !!res?.done;
      c.next.classList.toggle("clay--ochre", done);
      c.stamp.classList.toggle("is-stamped", done);
      if (!done) continue;
      const big = c.stamp.querySelector(".lstamp__big");
      const small = c.stamp.querySelector(".lstamp__small");
      if (c.task.type === "write") {
        big.textContent = String(res.words ?? 0);
        big.setAttribute("y", "70");
        small.textContent = "words";
      } else {
        big.textContent = `${r.lastScore ?? r.firstScore ?? res.score}/${res.total}`;
        big.setAttribute("y", "74");
        small.textContent = "";
      }
    }

    const pct = percentDone();
    doneStamp.classList.toggle("is-stamped", pct >= 90);
    doneStamp.querySelector(".lstamp__big").textContent = `${pct}%`;

    openList.innerHTML = "";
    if (n) {
      openHead.textContent = german === "shown" ? `Still open / Noch offen` : "Still open";
      for (const t of open) {
        openList.append(el("li", {}, el("span", { text: t.title }), el("span.done__slot", { text: labelOf(t.slot) })));
      }
    } else {
      openHead.textContent = german === "shown" ? "Everything is done / Alles erledigt" : "Everything is done";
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
  sheet.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse" || typing(e.target)) return;
    sx = e.clientX;
    sy = e.clientY;
  });
  sheet.addEventListener("pointerup", (e) => {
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
 * Full-screen picker on the teal cover. `current` = null on the first
 * visit (no way out), otherwise the quiet "change your course" menu.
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
    el("p.lpick__de", { lang: "de", text: current ? "Deine Antworten bleiben gespeichert." : "In welchem Kurs bist du? Du wählst nur einmal." }));
  const row = el("div.lpick__row");
  for (const l of LEVELS) {
    const b = el(`button.lpick__opt.clay`, { type: "button", "aria-pressed": String(l.id === current) },
      el("span.lpick__name", { text: l.label }),
      el("span.lpick__descr", { lang: "de", text: DESCR[l.id] }));
    b.addEventListener("click", () => onPick(l.id));
    row.append(b);
  }
  sheet.append(row);
  if (onClose) {
    sheet.append(el("button.lbtn.lbtn--quiet.lpick__close", { type: "button", text: "Keep my course", onclick: onClose }));
    box.addEventListener("click", (e) => e.target === box && onClose());
  }
  box.append(sheet);
  return box;
}
