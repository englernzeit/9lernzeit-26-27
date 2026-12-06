/**
 * true-false — decide true or false; with `task.withLine`, also give the
 * line that proves it (the class-test format for G-Kurs and E-Kurs).
 *
 * task.items = [{ s, answer: true|false, lines?: [7] or [7, 8] }]
 * Any of the given lines counts as proof.
 */

import { el, checkRow, showScore, mark } from "./util.js";

export function createTrueFalse(task, ctx) {
  const state = ctx.state ?? { tf: {}, line: {}, checked: false };
  const wrap = el("div.kit-tf");
  const rows = [];

  task.items.forEach((item, i) => {
    const row = el("div.kit-tf__item");
    const pick = el("div.kit-tf__pick", { role: "group", "aria-label": "true or false" });
    for (const [label, val] of [["true", true], ["false", false]]) {
      const b = el(`button.kit-stamp.kit-stamp--${label}`, { type: "button", text: label, "aria-pressed": String(state.tf[i] === val) });
      b.addEventListener("click", () => {
        state.tf[i] = val;
        pick.querySelectorAll(".kit-stamp").forEach((s) => s.setAttribute("aria-pressed", String(s === b)));
        mark(row, null);
        push();
      });
      pick.append(b);
    }
    row.append(el("p.kit-tf__s", { text: item.s }), pick);
    if (task.withLine) {
      const input = el("input.kit-tf__line", {
        type: "text", inputmode: "numeric", maxlength: "3", value: state.line[i] ?? "",
        "aria-label": "line", placeholder: "line",
      });
      input.addEventListener("input", () => {
        state.line[i] = input.value.replace(/\D/g, "");
        input.value = state.line[i];
        mark(row, null);
        push();
      });
      row.append(el("label.kit-tf__linewrap", {}, el("span", { text: "l." }), input));
    }
    rows.push(row);
    wrap.append(row);
  });

  const okAt = (i) => {
    const it = task.items[i];
    if (state.tf[i] !== it.answer) return false;
    return !task.withLine || (it.lines ?? []).includes(Number(state.line[i]));
  };
  const evaluate = () => {
    rows.forEach((row, i) => mark(row, okAt(i)));
    return { score: task.items.filter((_, i) => okAt(i)).length, total: task.items.length };
  };
  const { row: check, msg } = checkRow(() => {
    state.checked = true;
    const r = evaluate();
    push();
    return r;
  });
  wrap.append(check);

  function push() {
    ctx.update(state, {
      done: state.checked,
      checked: state.checked,
      score: task.items.filter((_, i) => okAt(i)).length,
      total: task.items.length,
      items: task.items.map((it, i) => ({
        label: it.s,
        answer: state.tf[i] == null ? "" : `${state.tf[i] ? "true" : "false"}${task.withLine && state.line[i] ? ` (line ${state.line[i]})` : ""}`,
        ok: state.checked ? okAt(i) : undefined,
      })),
    });
  }

  if (state.checked) {
    const r = evaluate();
    showScore(msg, r.score, r.total);
  }
  return wrap;
}
