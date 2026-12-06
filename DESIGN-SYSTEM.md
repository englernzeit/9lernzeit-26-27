# ENGLISH EXPLORER — ДИЗАЙН-СИСТЕМА

Единый визуальный язык проекта. Все изображения, интерфейсные элементы и
анимации создаются строго по этому документу (правило спеки: «lock one
watercolor reference/style up front»). Эталон — референс главной страницы
(journey map). Отклонения от системы = визуальный дрейф между юнитами,
чего допускать нельзя.

> **Part A** (§1–13, this part) — the visual language.
> **Part B** (§14–25, [below](#part-b--learning-system-unit-3-onward)) — the
> learning system: levels, page skeleton, widget kit, progress, PDF. It applies
> to every unit built from Unit 3 on.

---

## 1. Художественная концепция

**«Дневник путешественника-исследователя» (Explorer's Travel Journal).**

Сайт — это раскрытый бумажный журнал ученика-путешественника: состаренная
крафт-бумага, акварельные зарисовки мест, приклеенные скотчем записки,
пунктирный маршрут от START до FINISH, компас, бумажные самолётики.
Настроение: тёплое, приключенческое, рукодельное, оптимистичное.
Аудитория — школьники ~9 класса; стиль дружелюбный, но не «детсадовский»:
никакого глянца, градиентов-неона, флэт-иконок из UI-китов.

Три кита стиля:
1. **Всё нарисовано рукой** — линии слегка дрожат, заливки выходят за контур.
2. **Всё физически лежит на бумаге** — каждый элемент имеет материал
   (бумага, скотч, чернила) и лёгкую тень.
3. **Один свет, один воздух** — мягкий верхний свет, тёплый воздух;
   никаких резких контрастов и чёрных теней.

---

## 2. Цветовая палитра

### Основа (бумага и чернила)
| Токен | HEX | Роль |
|---|---|---|
| `--paper` | `#F5EFE0` | фон-бумага, базовый холст |
| `--paper-card` | `#FFFDF6` | карточки, блокнот, страницы секций |
| `--paper-shadowed` | `#E8DCC3` | затемнённые края бумаги, виньетка |
| `--ink` | `#2C2A26` | основной рисующий контур, текст |
| `--ink-blue` | `#1D3A5F` | заголовки, акцентные надписи, галочки |

### Акценты юнитов (жёстко закреплены)
| Токен | HEX | Юнит |
|---|---|---|
| `--unit-1` | `#C94F3D` | 1 · Australia — тёплый кирпично-красный |
| `--unit-2` | `#6D8F4E` | 2 · Respect & Community — оливково-зелёный |
| `--unit-3` | `#D9962E` | 3 · Looking Forward — янтарный |
| `--unit-4` | `#7B5EA7` | 4 · Generation Like — черничный фиолетовый |

### Акварельные заливки (окружение, пейзажи)
| Токен | HEX | Роль |
|---|---|---|
| `--wash-sky` | `#A8C6D6` | небо, вода |
| `--wash-teal` | `#3B6E8F` | глубокая вода, хвоя, тени в пейзаже |
| `--wash-sage` | `#B5C4A1` | зелень, трава |
| `--wash-sand` | `#E3C795` | песок, скалы, тёплые фасады |
| `--wash-blush` | `#E8B4A8` | закат, румянец, коралловый декор |
| `--accent-coral` | `#E07A6F` | подчёркивания-маркеры, ленты, сердечки |
| `--tape` | `#FFF4C8` (α 0.85) | клейкая лента, плашки-лейблы |

Правила:
- Все цвета **приглушённые, «отмытые» водой** — насыщенность как будто
  выцвела на солнце. Никаких чистых RGB-цветов.
- Белый в иллюстрациях — это цвет бумаги (`--paper-card`), не `#FFFFFF`.
- Чёрный запрещён; самое тёмное — `--ink`.
- Цвет юнита — единственный «громкий» акцент своего экрана.

## 3. Стиль акварели

- **Техника:** лёгкая прозрачная акварель поверх карандашно-чернильного
  контура (ink & wash). Контур — тонкое неровное перо цвета `--ink`,
  толщина «дышит».
- **Заливка неидеальна:** выходит за контур на 1–2 мм, оставляет
  непрокрашенные «пробелы света», у краёв — характерные тёмные кромки
  подсыхающей воды (blooming edges).
- **Гранулярность:** лёгкая зернистость пигмента допустима; фотореализм,
  3D-объём, жёсткие градиенты — запрещены.
- **Детализация:** средняя. Сцены читаются с расстояния вытянутой руки
  iPad; мелкие детали — намёками (окна — точки, листва — пятна).
- **Люди:** простые пропорции, точечные лица, разнообразие; без
  прорисованных черт лица.

## 4. Стиль бумаги

- **Фон-холст:** тёплая состаренная бумага `--paper` с едва заметной
  текстурой волокна и лёгкой виньеткой `--paper-shadowed` по краям.
  Углы могут быть чуть загнуты/потёрты.
- **Страницы и карточки:** более чистая сливочная бумага `--paper-card`
  с тонкой линовкой там, где это «блокнот».
- **Рваный край (torn paper):** белая «мякоть» бумаги по линии отрыва,
  край неровный, крупные волны + мелкая бахрома. Используется на
  back-табах и декоративных вставках.
- Текстура бумаги — одна на весь проект (один seamless-ассет), чтобы
  зерно не «прыгало» между экранами.

## 5. Стиль стикеров (записки, sticky notes)

- Квадратные листочки пастельных оттенков (`--tape`-жёлтый, разбавленные
  `--wash-sky`, `--wash-blush`).
- Всегда слегка повёрнуты (±2–4°), нижний свободный угол чуть отогнут
  с мягкой тенью под ним.
- Крепление: кусочек скотча сверху ИЛИ «клеевая» тень — не оба сразу.
- Текст на стикерах — рукописный шрифт, цвет `--ink`.
- Экспорт: **прозрачный фон** (WebP + PNG fallback), тень — в ассете.

## 6. Стиль клейкой ленты (masking tape)

- Полупрозрачная бумажная лента `--tape` (opacity ~0.85), сквозь неё
  слегка виден фон.
- Края рваные/зубчатые, никогда не резаные ровно; ширина ленты неравномерна.
- Лёгкие складки-морщинки бликом и тенью.
- Наклон ±3–7°. Два куска ленты на одном элементе — по диагонали углов.
- Употребление: крепит фото-карточки, лейблы юнитов, back-табы.

## 7. Стиль кнопок

Кнопка — это **физический предмет на бумаге**, не UI-прямоугольник.

- **Формы:** плашка на скотче (лейблы юнитов), деревянный указатель
  (signpost — крупные CTA), полароид/открытка (локации в карусели),
  торн-пейпер таб (Back).
- **Состояния:**
  - *rest* — лежит на бумаге, базовая тень;
  - *hover/focus* — приподнимается: `translateY(-4px)` + лёгкий
    поворот до 1–2° + тень растёт; `focus-visible` дополнительно
    рисует чернильную обводку `--ink-blue` (2px, скруглённую);
  - *active/tap* — прижимается: `scale(0.97)`, тень уменьшается.
- Никаких: рамок-«bevel», глянцевых бликов, изменения цвета фона как
  единственной реакции.
- Минимальная тап-зона 44×44 px (iPad-палец).

## 8. Стиль карточек

- Материал `--paper-card`, скругление 4–6 px (бумага, не «пилюля»).
- Лёгкий случайный поворот ±1.5° — карточки «разложены», не свёрстаны.
- Крепление скотчем по верхним углам (декоративные карточки) или
  фото-уголками (карточки локаций).
- Внутри: заголовок рукописным шрифтом, тонкая линовка/разделители
  `--ink` с opacity 0.12.
- Секционная страница = большая карточка-разворот журнала по центру.

## 9. Стиль теней

Одна логика теней на весь проект — **мягкий верхний свет**:

| Уровень | Употребление | CSS |
|---|---|---|
| lift-1 | лежит на бумаге (лента, стикер) | `0 2px 5px rgba(44,42,38,.18)` |
| lift-2 | карточки, блокнот | `0 3px 10px rgba(44,42,38,.15)` |
| lift-3 | поднятая (hover) / модальный слой | `0 8px 20px rgba(44,42,38,.18)` |

- Цвет тени — тёплый `rgba(44,42,38,…)`, **никогда** чистый чёрный.
- Смещение только вниз (свет сверху); никаких цветных glow.
- В растровых ассетах тень рисуется акварельно — размытое тёплое пятно.

## 10. Стиль иконок

- Рукописные чернильные дудлы пером `--ink`: компас, бумажный самолётик,
  звёздочки-искры, сердечки, стрелки, капля воды, смайлик.
- Линия 2–2.5 px в масштабе 32 px, с «дрожью»; заливка — одно акварельное
  пятно максимум (например, красная капля в компасе).
- Формат: **SVG** (для UI-иконок), крупные — WebP/PNG с прозрачностью.
- Запрещены: пиксель-перфектные геометричные иконки, emoji, иконки из
  библиотек (Material, FontAwesome).
- Галочка чек-листа — размашистый чернильный тик `--ink-blue`, одним
  движением, чуть выходящий за рамку квадратика.

## 11. Стиль анимаций

Принцип: **бумага живёт, но не летает**. Всё скромно, físически
правдоподобно и только через `transform`/`opacity` (спека: 60 FPS, iPad).

- **Длительности:** микро-отклики 150–250 мс; переходы панелей 300–400 мс.
- **Изинг:** `ease` / `ease-out`; без bounce-пружин и overshoot > 2%.
- **Словарь движений:**
  - *lift* — подъём на hover (кнопки, карточки);
  - *press* — прижатие на tap;
  - *slide-swap* — карусель юнита въезжает, старая уезжает (панели
    никогда не стекаются);
  - *page-turn-fade* — смена вью: лёгкий сдвиг + fade 350 мс;
  - *idle-float* — редкие декор-элементы (самолётик, шар) медленно
    покачиваются, цикл 6–10 с, амплитуда ≤ 6 px;
  - *ink-tick* — галочка «прорисовывается» (scale 0→1 от угла, 200 мс).
- Вода: MP4-луп ИЛИ CSS/SVG-шиммер — прототипировать оба на iPad,
  оставить один (из спеки).
- Запрещены: parallax-слои, WebGL, canvas-частицы, бесконечные крутилки.
- Уважать `prefers-reduced-motion`: idle-анимации отключаются.

## 12. Стиль карты

- **Карта = разворот журнала**, не географическая проекция. Сцены юнитов —
  акварельные «островки»-виньетки, растворяющиеся в бумагу по краям
  (без рамок).
- **Маршрут:** чернильный пунктир `--ink` от START (рюкзак с табличкой,
  левый низ) через стопы 1→2→3→4 к FINISH (флажок-лента, кубок, паспорт,
  правый низ). Штрихи неровные, повороты — плавные петли.
- **Стопы юнитов:** номерной круглый бейдж цвета юнита + плашка-лейбл на
  скотче + сцена-иллюстрация (маяк/кенгуру, школьный двор, горы с
  указателем, город с телефоном).
- **Декор-слой:** компас (лево-верх), Today's Plan-блокнот (право-верх),
  самолётики по пунктиру, воздушный шар, звёздочки, веточки. Декор не
  перекрывает тап-зоны стопов.
- Вода вокруг «Австралии» — единственная анимируемая зона карты.

## 13. Стиль типографики

| Роль | Шрифт | Токен |
|---|---|---|
| Заголовки, кнопки, лейблы | рукописный маркер/кисть (Caveat / Patrick Hand — подобрать один и зафиксировать) | `--font-hand` |
| Учебный текст секций | гуманистическая антиква с высокой читаемостью (Georgia до подключения финального) | `--font-body` |

- Заголовок H1 — «двухцветный леттеринг» как в референсе: тёмно-синий
  `--ink-blue` + бирюзовый `--wash-teal`, допускается коралловая
  плашка-подчёркивание `--accent-coral`.
- Кегли (iPad landscape): H1 40–48 px, H2 28–32 px, кнопки 18–20 px,
  учебный текст 18–20 px / интерлиньяж 1.5, чек-лист 17 px.
- Рукописный шрифт **не используется** для длинного учебного текста —
  только заголовки, лейблы, стикеры, подписи.
- Текст всегда `--ink` / `--ink-blue` на светлой бумаге; светлый-на-тёмном
  не используется (кроме цифр в цветных бейджах).
- Выделения в тексте — «маркер»: полупрозрачная полоса `--accent-coral`
  или `--tape` за словом, не bold-спам.

---

## Мастер-промпт для генерации ассетов

Каждый новый ассет генерируется с этой базой (EN), меняется только
предметная часть:

> Hand-drawn travel journal illustration, loose ink outline with light
> watercolor wash, muted sun-faded palette (cream paper #F5EFE0, warm
> reds #C94F3D, olive green #6D8F4E, amber #D9962E, blueberry purple
> #7B5EA7, dusty teal #3B6E8F), soft top-down light, paper grain,
> imperfect edges where paint bleeds past the line, white of the paper
> showing through, no photorealism, no 3D, no hard gradients, no black.
> Transparent background. Subject: **[предмет]**.

Чек-лист приёмки ассета: палитра из §2 · контур `--ink` · заливка
выходит за контур · тень тёплая и мягкая (§9) · фон прозрачный, если
элемент накладной · стиль людей по §3.

---

## Связь с кодом

Все значения продублированы в [css/tokens.css](css/tokens.css) —
это единственный источник токенов для вёрстки. Менять цвет/тень/шрифт =
менять токен, не локальные значения в компонентах.

---
---

# Part B — Learning system (Unit 3 onward)

Agreed with the teacher on 2026-12-06. Part A decides how a page **looks**;
Part B decides what a page **is**: who uses it, what it contains, how
progress is counted and what the teacher receives. Every page built from
Unit 3 on follows Part B. Units 1, 2 and 4 stay on the old builder until
they are deliberately moved over (§24).

When a rule here conflicts with an older note (spec-addendum, README,
memory), **Part B wins**.

## 14. The user and the goal

- **User:** one student, alone, on an iPad, during Lernzeit. About
  **45 minutes per competence**. No teacher beside them, so every task
  must explain itself.
- **Three goals, all required:**
  1. The student can do the **class-test tasks** of this competence:
     same formats, same kind of text.
  2. The student **enjoys it and keeps going**.
  3. The teacher **sees what the student did** (the PDF, §22).
- **Quality judge:** the teacher's eye plus Claude's method knowledge.
  The checklist in §25 is the shared definition of "done".

## 15. Levels

| id | Label (shown in the menu and PDF only) | Was |
|---|---|---|
| `start` | **Start** | LE |
| `g` | **G-Kurs** | Step 2 |
| `e` | **E-Kurs** | Step 3 |

- **Chosen once.** On the first visit of a new-system unit, the student
  picks their level in a full-screen picker. The device remembers it
  (`explorer:level`).
- **Quiet change.** A small icon in the page header opens the level menu.
  The level name is **not** shown on the page itself, and levels have no
  colours of their own: every level uses the unit accent (§2). A student
  should never see a label on every page.
- **One path per student.** A page shows only the student's level. The
  other levels exist but stay hidden.
- **Three separate pages, one topic.** Levels are **not** one task with
  more or less help. Each level has its **own text, own questions, own
  tasks, own wording**. G-Kurs instructions are written in plainer,
  more understandable English than E-Kurs.
- **Language support per level:**

  | Level | Instructions | In the text |
  |---|---|---|
  | Start | English + German directly underneath (`introDe`) | German glosses on hard words |
  | G-Kurs | short, plain English; German on tap | glosses on a few words |
  | E-Kurs | English only | no glosses |

- **Answers are stored per level** (`explorer:answers:<unit>:<section>:<level>`).
  Switching level hides answers and never deletes them.

## 16. The page skeleton

Every competence page, on every level, has the same six slots in this order.
Only the content and the widgets inside them change.

| # | Slot | Time | Job |
|---|---|---|---|
| 1 | **Start** | ~3 min | where we are in the unit story (§19), what you will be able to do, the key words |
| 2 | **Input** | ~8–10 min | the text / recording / rule the week is about |
| 3 | **Practice** | ~15 min | three tasks, easier → harder, all self-checking |
| 4 | **Test task** | ~10 min | exactly the class-test format of this competence |
| 5 | **Your turn** | ~5 min | writing (or speaking with a written script) |
| 6 | **Done** | ~2 min | open tasks, "Ich kann …" self-check, PDF |
|   | *Challenge* | extra | optional, for students who finish early; not counted (§21) |

Students see the slots as **Warm-up · Read · Practise · Test · Write · Done**
("Read" changes with the competence, e.g. "Listen"; set by `labels` in the
lesson data). The first slot is not called "Start", so it never clashes with
the Start level.

Rules:

- **One card = one job**, and every card fits an iPad screen, both 1024×768
  and 768×1024. Only the Input text may scroll inside its card.
- **No numbering inside cards** ("Task 1", "Step 2", "Move 3"). The slot
  path (§20) carries the navigation.
- **Short instructions.** One or two sentences. Hints go in placeholders or
  behind a "Help" tap, not in paragraphs above the task.
- **Size guide** (keeps the page inside 45 minutes):

  | | Start | G-Kurs | E-Kurs |
  |---|---|---|---|
  | Input text | 150–200 words | 250–300 words | 350–450 words |
  | Items per practice task | 4–5 | 5–6 | 6–8 |
  | Items in the test task | 5 | 6–7 | 8 |

## 17. Productive writing

- Every competence has **exactly two writing tasks** (counted ones):
  **Your turn** (slot 5), plus one more in Practice or the Test task (where
  the test format is written, it is the test task).
- **Minimum per writing task:** Start **20 words** · G-Kurs **50 words** ·
  E-Kurs **70 words**. Words, not sentences: students forget full stops.
- The writing widget shows a live word counter against the minimum.
- **Support by level:** Start writes with sentence frames and a word box;
  G-Kurs with sentence starters; E-Kurs freely.
- A writing task is never "a couple of words". It asks for full sentences
  about something the student has an opinion or experience about.

## 18. The widget kit

Pages are built only from these widgets. Each is designed once, fits the
iPad, and behaves the same everywhere, so students learn the controls once.

| Widget | Does | Typical slot |
|---|---|---|
| `text` | reading text with line numbers and optional glosses | Input |
| `audio` | player with replay, optional transcript (Start) | Input |
| `rule` | grammar / skill box with examples | Input |
| `word-cards` | picture or word cards, tap to hear and see German | Start |
| `choice` | one answer from 3 (Start) or 4 options | Practice, Test |
| `true-false` | true/false, optionally "give the line" | Practice, Test |
| `gaps` | fill gaps by typing or from a word box | Practice, Test |
| `match` | pair items (incl. "which line says the same?") | Practice, Test |
| `sort` | sort items into 2–3 groups | Practice |
| `order` | put items in the right order | Practice |
| `write` | writing frame: starters / word box / free, word counter | Practice, Your turn |
| `speak` | script to prepare, model read aloud (TTS), say it | Your turn |
| `self-check` | "Ich kann …" with four smileys | Done |

**Widget contract** (every widget, no exceptions):

- takes plain data; renders inside one card;
- **shuffles options and orders randomly per learner** (`Math.random`), never
  a fixed or pseudo-shuffle;
- saves its state through the answers store and restores it on reload;
- reports `{ done, score, firstScore, answers }` (§21);
- has a PDF form: how its answers and result print (§22);
- tap targets ≥ 44 px, keyboard-usable, `focus-visible` ring (§7);
- motion only via `transform`/`opacity`, respects reduced motion (§11).

**Adding a widget** is allowed when an interesting task needs it and no kit
widget can do the job. It must meet the full contract and is added to this
table.

## 19. Keeping it interesting

- **Variety inside the slots.** The Practice slot changes widget types from
  competence to competence. Two consecutive competences in a unit never
  use the same three practice widgets in the same order.
- **One story per unit.** A story bible (`docs/units/<unit>/story.md`,
  one page: characters, setting, what happens in each of the 8 weeks) is
  written from the teacher's source worksheets and **approved by the
  teacher before anything is built**. Every competence continues it; the
  Start slot says where we are in the story.
- **Visible progress** (§20).
- **No points, badges or leaderboards.**

## 20. Progress on the page

- **Slot path:** a strip at the top of the page with the six slots; a slot
  is ticked (ink tick, §10) when all its tasks are done.
- **Open-tasks badge:** always visible in the page header, e.g.
  **"3 open"** (Start adds "3 offen"). It disappears at 0.
- **Done slot:** lists the open tasks **by name**. No jump links.
- The PDF lists the same open tasks (§22). Badge, Done slot and PDF always
  agree.

## 21. When is a task done?

- **Self-checking task:** done once it has been **checked at least once**,
  right or wrong. Retrying is allowed. The store keeps the **first** score
  (`firstScore`, honest picture for the teacher) and the latest one.
- **Writing task:** done once it reaches its **word minimum** (§17).
- **Self-check:** done once every "Ich kann" line has a smiley.
- **Not counted:** Input and Start cards, the Challenge.
- **Competence completeness** = done tasks ÷ counted tasks on the student's
  level, in %. **"Erledigt" from 90 %.**

## 22. The PDF

One button in the Done slot (and the header) downloads it. It is built by
the existing writer in [js/utils/pdf.js](js/utils/pdf.js) (no libraries).

**Page 1 — the answers** (one page is the goal):

- header: unit, competence, **name, level, date**, completeness %;
- every counted task with the student's answers:
  - the student's **own words highlighted in marker yellow**;
  - self-checking tasks with **green ✓ / red ✗** per item and a score
    such as **"4/5"** (first try);
  - open tasks marked as open;
- the "Ich kann" self-check.
- If it does not fit: the type gets smaller down to a readable minimum
  (9 pt). If it still does not fit, it continues on an extra page **before**
  the plan. Nothing is ever cut off.

**Last page — the Lernzeitplan** for the student's level:

- the unit's plan as in the teacher's docx (Nr., Datum, contents,
  Lernzeitaufgaben), filled in automatically from this iPad:
  completeness % per competence and **"erledigt"** from 90 %;
- competences never opened on this iPad stay empty.
- The plan's content lives in the unit data (`plan`), one per level.

## 23. Data and code layout

- A unit opts in with `system: 2` in [js/data/units.js](js/data/units.js)
  (from Unit 3; the demo runs on its own route `#/demo/<competence>`).
- New-system code sits next to the old one and never changes it:
  [js/kit/](js/kit/) (widgets, one file each, registry in `index.js`),
  [js/views/lessonView.js](js/views/lessonView.js) (skeleton, slot path,
  badge, level menu, PDF data), [js/state/lessonStore.js](js/state/lessonStore.js)
  (level + saved tasks), data in `js/data/lessons/<unit>-<competence>.js`
  (registered in `js/data/lessons/index.js`), styles in
  [css/views/lesson.css](css/views/lesson.css) and
  [css/components/kit.css](css/components/kit.css).
- Built so far: `text`, `words`, `choice`, `true-false`, `gaps`, `match`,
  `sort`, `order`, `write`, `self-check`. `audio`, `rule` and `speak` are
  built with the first page that needs them.
- Data shape of a competence:

  ```js
  export default {
    id, title, competence,            // e.g. "reading"
    levels: {
      start: { start, input, practice: [a, b, c], test, yourTurn, selfCheck, challenge? },
      g:     { … same slots, own content … },
      e:     { … },
    },
  };
  ```

- Visual: the journal page (§26). Part A still describes the old pages
  (Units 1, 2, 4); new-system pages follow §26.

## 24. Rollout

1. **Demo page** (hidden route `#/demo/reading`, not on the map). Reading,
   all three levels, topic **"A school without phones for one week"**,
   content invented. Test tasks:
   - Start: true/false + choose from 3;
   - G-Kurs: true/false with the line as proof + choose from 4;
   - E-Kurs: as G-Kurs + "which line says the same?".
2. The teacher judges the demo on the iPad; Part B is corrected from what
   we learn.
3. **Unit 3 "Looking forward"** is built in the new system: source
   worksheets → story bible → approval → build, competence by competence.
4. Units 1, 2 and 4 may move over later, one competence at a time.

## 25. Page checklist (definition of done)

A competence page is finished when **all** of these hold:

- [ ] all three levels exist with their own text, tasks and wording (§15)
- [ ] the six slots in order; Challenge optional (§16)
- [ ] every card fits 1024×768 and 768×1024 (only the Input text scrolls)
- [ ] no numbering inside cards; instructions of one or two sentences
- [ ] Start: German under every instruction; G-Kurs: German on tap; E-Kurs: none
- [ ] the test task matches the class-test format of this competence
- [ ] two writing tasks with 20 / 50 / 70-word minimums (§17)
- [ ] practice widgets differ from the previous competence (§19)
- [ ] the page continues the unit story (§19)
- [ ] options shuffled per learner; answers survive a reload and a level switch
- [ ] badge, Done slot and PDF show the same open tasks
- [ ] PDF: page 1 readable and complete, plan page filled, 90 % rule
- [ ] 0 console errors; reduced motion respected; tap targets ≥ 44 px
- [ ] the journal look (§26): clay only on what the student presses, one
  ochre button per card, a postmark on every finished task
- [ ] a teacher look on the iPad: calm, clear, nothing to explain

## 26. The journal page (the look)

Chosen by the teacher on 2026-12-06 in the design lab (lab/c2-journal.html)
after the first demo looked "basic" and the Unit 2 look was not wanted
either. Code: [css/views/lesson.css](css/views/lesson.css),
[css/components/kit.css](css/components/kit.css). Design pass guided by
unslop by Damir Sokolovsky (@heydamir), CC BY 4.0.

**Direction**

- **Product:** a self-study English course: a 9th grader works alone on an
  iPad through one competence in 45 minutes and hands the teacher a PDF.
- **Character:** curious, patient, hand-made.
- **World:** an explorer's travel journal: torn map paper, ochre
  watercolour paper, the teal-navy ink of the logo.
- **Moments:** the watercolour scene in the Warm-up; the postmark that
  lands on a task when it is finished.
- **Signature:** the teal postmark ring marks everything finished (slots
  in the header, right answers, finished tasks, the finished page).

**The page**

- The **teal cover** (`#2b5755`) fills the screen. On it, quiet and flat:
  Map, the title, the six slots (done = ring, current = ochre underline),
  "n tasks open", the course icon, a teal clay PDF button.
- **One torn page** of map paper (`background-travel.jpg` under a warm
  wash, `#f6ead0`) carries one card at a time. Cards slide 24 px and fade.
- Every card: serif title, one or two sentences of instruction (G-Kurs:
  "Deutsch" on tap), the widget, and the **bottom bar**: Back (flat text) ·
  result + Check · Next. Check is always in the same place.
- A task that asks for **the line** (`withLine`, or `showText: true` on
  any task) gets a cream clay **Show the text** button in its head. The
  article clipping opens beside the task (above it on portrait), headline
  and numbered lines only, 480 px wide so every printed line stays one
  line; the button sinks while the text is open ("Hide the text").

**Clay rule.** Everything the student presses to do the task is soft clay
that sinks in when pressed or chosen: answers, true/false, chips, cards to
sort or pair, faces, Check, Next. Navigation and text stay flat. Things
you type into are **wells** pressed into the paper, with a teal baseline.

- Cream clay `#fcf6ea` = can be pressed.
- **Ochre clay** `#dcab48` = what you chose, and the one thing to do next:
  Next on cards with nothing to do; Check until the task is checked, then
  Next; the PDF button on Done. Never two ochre buttons in the bar.
- Soft red clay `#f1d3c9` + an x = wrong after Check (only the wrong part:
  in true/false + line, either the choice or the line).
- Teal ring = right.

**The postmark** (132 px viewBox, shown at 112 px, turned −14°): the arc
says `<unit stamp> · CHECKED ·` / `· WRITTEN ·` / `· DONE ·`, the middle
the score of the last Check (the PDF keeps the first try), the word count
of a writing task, or the page percentage once it reaches 90 %.
`stamp` in the lesson data sets the arc text (e.g. "HILLSIDE · NO PHONES WEEK").

**Colours** (taken from the site's own assets)

| Role | Value |
|---|---|
| Cover | `#2b5755`, text on it `#f1ece0` / `#bfd0cb` |
| Page | `#f6ead0` over the map paper; the article clipping `#faf4e6` |
| Text | navy `#1d3346`, `#4c5a66`, muted `#6f7a80` |
| Ink (headings, marks, postmark) | teal `#245a57` |
| Accent | ochre `#d9a845` (clay `#dcab48`); notes `#e9c56f` |
| Wrong | `#b4483c` |

**Type.** Young Serif (headings, the masthead, notes) + Atkinson
Hyperlegible 400/700 (everything a student reads; drawn for legibility).
Both in `assets/fonts`, OFL. Sizes on a 4 px grid; title 30/36, body 16–17,
meta 14. No all-caps labels (only the postmark arc), no italic, no
exclamation marks in the interface, headings without a final full stop.

**Motion.** One easing `cubic-bezier(.22, 1, .36, 1)`; 150 ms for presses,
250–300 ms for a card or the postmark. Transform and opacity only; off
with reduced motion.

**Warm-up scene.** One watercolour per unit story, painted into the page
(`mix-blend-mode: multiply`), Jonas's note on torn ochre paper over its
foot. The demo uses a stand-in (`sticker-unit2-community.webp`). Prompt
for the real one: *Jonas, a 14-year-old school reporter, sits on the
school steps writing in a notebook while classmates behind him hand their
phones in at the office window. Watercolour and brown ink sketch in the
style of a travel-journal sticker, warm light from the left, soft paper
background #f3eee3, subject on the left half, no text, no letters, no
logos, 1:1 at 1024 px.*
