/**
 * DEMO — Reading on the new system (DESIGN-SYSTEM.md Part B, §24).
 * Hidden route #/demo/reading; not on the map. Content invented for the
 * demo: "A school without phones for one week".
 *
 * One topic, three separate pages: each level has its own article,
 * its own tasks and its own wording (§15). Reading texts are pre-broken
 * into printed lines so "line 7" is the same on every screen;
 * [word|German] marks a tappable gloss.
 */

// Stand-in watercolour for the Warm-up scene (the real one: Jonas on the
// school steps, see DESIGN-SYSTEM.md §26). One picture for all levels.
const SCENE = "assets/images/sticker-unit2-community.webp";

const PAPER = { masthead: "The Hillside Voice", date: "School newspaper, March" };

/* ======================= START ======================= */

const START = {
  warmup: {
    title: "Hi, I'm Jonas",
    picture: "Jonas with the school newspaper",
    image: SCENE,
    note: "I write for our school newspaper. Last month our school had no phones for a whole week. Read my article!",
    noteDe: "Ich schreibe für unsere Schülerzeitung. Letzten Monat hatte unsere Schule eine ganze Woche lang keine Handys. Lies meinen Artikel!",
    goalTitle: "Today you find the facts in Jonas's article",
    goal: "You can read a short newspaper article and find the important information.",
    goalDe: "Du kannst einen kurzen Zeitungsartikel lesen und die wichtigen Informationen finden.",
    wordsIntro: "Tap a word. You hear it and see it in German.",
    words: [
      { en: "message", de: "Nachricht" },
      { en: "break", de: "Pause" },
      { en: "quiet", de: "ruhig" },
      { en: "to miss sth.", de: "etwas vermissen" },
      { en: "important", de: "wichtig" },
      { en: "to try", de: "ausprobieren" },
    ],
  },
  input: {
    title: "Read Jonas's article",
    intro: "Read Jonas's article. Tap the dotted words for help.",
    introDe: "Lies Jonas' Artikel. Tippe auf die gepunkteten Wörter, wenn du Hilfe brauchst.",
    text: {
      ...PAPER,
      headline: "One week without phones",
      lines: [
        "Last month, Hillside School [tried|probierte aus] something new:",
        "one week without phones.",
        "",
        "On Monday morning, every student put their phone",
        "in a box. The boxes stayed in the school [office|Sekretariat]",
        "until Friday afternoon.",
        "",
        "Jonas is in Year 9. “On Monday I felt [strange|komisch],”",
        "he says. “I wanted to [check|nachsehen] my [messages|Nachrichten]",
        "all the time.”",
        "",
        "But on Tuesday, things changed. In the [breaks|Pausen],",
        "students talked more. Some played cards or football.",
        "Others read books in the library.",
        "",
        "On Wednesday, the teachers were happy. The classrooms",
        "were [quieter|ruhiger], and many students finished their",
        "work faster.",
        "",
        "Not everybody liked the week. Lena [missed|vermisste] her",
        "music on the bus. “And my mum could not call me",
        "after school,” she says.",
        "",
        "On Friday, the students got their phones back. Jonas",
        "had 64 new messages. “Most of them were not",
        "[important|wichtig],” he laughs.",
        "",
        "Now the school wants to do a phone-free week",
        "every year.",
      ],
    },
  },
  practice: [
    {
      id: "p-order", type: "order", title: "What happened first?",
      intro: "Tap the events in the right order.",
      introDe: "Tippe die Ereignisse in der richtigen Reihenfolge an.",
      items: [
        "Every student put their phone in a box.",
        "Jonas felt strange.",
        "Students talked more in the breaks.",
        "The students got their phones back.",
        "Jonas found 64 new messages.",
      ],
    },
    {
      id: "p-gaps", type: "gaps", box: true, title: "The week in short",
      intro: "Tap a word. It goes into the gap.",
      introDe: "Tippe ein Wort an. Es kommt in die Lücke.",
      text: "Hillside School had one week without {phones}.\nThe phones stayed in the school {office}.\nIn the {breaks}, students talked more.\nLena {missed} her music on the bus.\nJonas had 64 new {messages}.",
      extra: ["books"],
    },
    {
      id: "p-write", type: "write", min: 20, title: "Your phone and you",
      intro: "Could you live one week without your phone? Write two or three sentences.",
      introDe: "Könntest du eine Woche ohne dein Handy leben? Schreib zwei oder drei Sätze.",
      frames: ["I could / could not live without my phone, because …", "I would miss …", "In the breaks, I would …"],
    },
  ],
  test: [
    {
      id: "t-tf", type: "true-false", title: "True or false?",
      intro: "Read the sentences. Are they true or false?",
      introDe: "Lies die Sätze. Sind sie richtig (true) oder falsch (false)?",
      items: [
        { s: "The phones stayed in the office until Friday.", answer: true },
        { s: "Jonas felt great on Monday.", answer: false },
        { s: "On Tuesday, students talked more in the breaks.", answer: true },
        { s: "Lena liked the week very much.", answer: false },
        { s: "The school wants to do the week again.", answer: true },
      ],
    },
    {
      id: "t-choice", type: "choice", title: "Choose the right answer",
      intro: "Tap the right answer.",
      introDe: "Tippe die richtige Antwort an.",
      items: [
        { q: "Where were the phones during the week?", options: ["in the school office", "in the classrooms", "at home"] },
        { q: "What did some students do in the breaks?", options: ["They played cards or football.", "They watched films.", "They did homework."] },
        { q: "Why were the teachers happy?", options: ["The classrooms were quieter.", "There were no tests.", "The students went home early."] },
        { q: "How many new messages did Jonas have?", options: ["64", "46", "14"] },
      ],
    },
  ],
  yourTurn: {
    id: "w-turn", type: "write", min: 20, title: "A phone-free week at your school?",
    intro: "Is a phone-free week a good idea for your school? Write your opinion.",
    introDe: "Ist eine handyfreie Woche eine gute Idee für deine Schule? Schreib deine Meinung.",
    frames: ["I think a phone-free week is a good / bad idea, because …", "In the breaks, students could …", "But some students would …"],
  },
  selfCheck: [
    "Ich kann einem kurzen Zeitungsartikel wichtige Informationen entnehmen.",
    "Ich kann sagen, ob eine Aussage richtig oder falsch ist.",
    "Ich kann meine Meinung in zwei oder drei Sätzen aufschreiben.",
  ],
  challenge: {
    id: "c-ideas", type: "write", min: 0, counted: false, title: "Three ideas for a phone-free break",
    intro: "What can you do in a break without phones? Write three ideas.",
    introDe: "Was kann man in einer Pause ohne Handy machen? Schreib drei Ideen.",
    frames: ["We can …", "We can also …", "Or we can …"],
  },
};

/* ======================= G-KURS ======================= */

const G = {
  warmup: {
    title: "Hi, I'm Jonas",
    picture: "Jonas with the school newspaper",
    image: SCENE,
    note: "I write for our school newspaper. Our school tried a week without phones. Was it a good idea? Read my article and decide.",
    noteDe: "Ich schreibe für unsere Schülerzeitung. Unsere Schule hat eine Woche ohne Handys ausprobiert. War das eine gute Idee? Lies meinen Artikel und entscheide.",
    goalTitle: "Today you find the facts – and the line that proves them",
    goal: "You read Jonas's article about the phone-free week and show the line for each answer.",
    goalDe: "Du kannst die wichtigen Informationen in einem Zeitungsartikel finden und die Zeile zeigen, die es beweist.",
    wordsIntro: "Tap a word to hear it and see it in German.",
    words: [
      { en: "experiment", de: "Versuch, Experiment" },
      { en: "to hand in", de: "abgeben" },
      { en: "mood", de: "Stimmung" },
      { en: "worried", de: "besorgt" },
      { en: "to reach sb.", de: "jdn. erreichen" },
      { en: "to repeat", de: "wiederholen" },
    ],
  },
  input: {
    title: "Read Jonas's article",
    intro: "Read the article. Tap a dotted word if you need help.",
    introDe: "Lies den Artikel. Tippe auf ein gepunktetes Wort, wenn du Hilfe brauchst.",
    text: {
      ...PAPER,
      headline: "Seven days, no screens",
      lines: [
        "Last month, Hillside School in Leeds tried an experiment.",
        "For one week, nobody was allowed to use a phone at school.",
        "Every morning the students [handed in|gaben ab] their phones",
        "at the school office, and they got them back at the end",
        "of the day.",
        "",
        "“The first day was really hard,” says Jonas, 14, who",
        "writes for the school newspaper. “I kept reaching into",
        "my pocket. It felt like something was missing.” His",
        "friend Lena agreed: “I usually listen to music in the",
        "breaks. Without it, the breaks felt very long.”",
        "",
        "But by Wednesday, the [mood|Stimmung] had changed. Students",
        "played table tennis and board games in the hall, and the",
        "library was full at lunchtime. “People actually talked to",
        "each other,” says Mr Patel, the head teacher. “Some",
        "students told me they slept better, too, because they",
        "spent less time on screens.”",
        "",
        "Not everything was easy. Some parents were [worried|besorgt]",
        "because they could not [reach|erreichen] their children during",
        "the day. The school solved this problem quickly: parents",
        "could call the office, and the office passed the message on.",
        "",
        "At the end of the week, the school newspaper asked 120",
        "students about the experiment. 70 of them said it was a",
        "good idea, 35 did not like it, and 15 were not sure.",
        "Jonas belongs to the first group. “I won't give up my",
        "phone,” he says, “but now I know I can live without it",
        "for a few hours.”",
        "",
        "The school is planning to [repeat|wiederholen] the experiment",
        "next spring.",
      ],
    },
  },
  practice: [
    {
      id: "p-sort", type: "sort", title: "Good or hard?",
      intro: "What was good about the week, and what was hard? Tap a card, then tap a group.",
      introDe: "Was war gut an der Woche, was war schwer? Tippe eine Karte an, dann eine Gruppe.",
      groups: ["Good about the week", "Hard about the week"],
      items: [
        { t: "Students played table tennis and board games.", g: 0 },
        { t: "The library was full at lunchtime.", g: 0 },
        { t: "People talked to each other.", g: 0 },
        { t: "Some students slept better.", g: 0 },
        { t: "Jonas kept reaching into his pocket.", g: 1 },
        { t: "The breaks felt very long for Lena.", g: 1 },
        { t: "Parents could not reach their children.", g: 1 },
      ],
    },
    {
      id: "p-gaps", type: "gaps", box: true, title: "The week in short",
      intro: "Complete the summary with words from the box.",
      introDe: "Ergänze die Zusammenfassung mit Wörtern aus dem Kasten.",
      text: "Hillside School in Leeds tried an {experiment}.\nEvery morning the students {handed in} their phones at the office.\nBy Wednesday, the {mood} had changed.\nSome parents were {worried} because they could not reach their children.\nThe school wants to {repeat} the experiment next spring.",
      extra: ["forgot", "happy"],
    },
    {
      id: "p-write", type: "write", min: 50, title: "Jonas or Lena?",
      intro: "Who do you agree with more, Jonas or Lena? Explain why.",
      introDe: "Wem stimmst du eher zu, Jonas oder Lena? Erkläre, warum.",
      starters: ["I agree with … , because …", "For me, the breaks …", "On the other hand, …"],
    },
  ],
  test: [
    {
      id: "t-tf", type: "true-false", withLine: true, title: "True or false? Give the line",
      intro: "Decide true or false. Then write the line that proves it.",
      introDe: "Entscheide: true oder false. Schreib dann die Zeile auf, die es beweist.",
      items: [
        { s: "The students kept their phones in their bags.", answer: false, lines: [3, 4] },
        { s: "Jonas found the first day difficult.", answer: true, lines: [6] },
        { s: "Lena enjoyed the long breaks.", answer: false, lines: [9, 10] },
        { s: "Some students slept better during the week.", answer: true, lines: [15, 16] },
        { s: "Most of the students liked the experiment.", answer: true, lines: [22, 23] },
      ],
    },
    {
      id: "t-choice", type: "choice", title: "Choose the right answer",
      intro: "Tap the right answer.",
      introDe: "Tippe die richtige Antwort an.",
      items: [
        { q: "Where did students play board games?", options: ["in the hall", "in the library", "in the classrooms", "in the office"] },
        { q: "Why were some parents worried?", options: ["They could not reach their children.", "Their children had more homework.", "The phones were broken.", "The school closed early."] },
        { q: "How did the school solve the problem?", options: ["Parents could call the office.", "Students got their phones at lunch.", "Teachers sent emails home.", "Parents came to school."] },
        { q: "How many students were not sure?", options: ["15", "35", "70", "120"] },
      ],
    },
  ],
  yourTurn: {
    id: "w-turn", type: "write", min: 50, title: "Your comment for the school newspaper",
    intro: "Should your school have a phone-free week? Write a comment for the school newspaper.",
    introDe: "Sollte deine Schule eine handyfreie Woche machen? Schreib einen Kommentar für die Schülerzeitung.",
    starters: ["In my opinion, …", "Firstly, …", "Secondly, …", "To sum up, …"],
  },
  selfCheck: [
    "Ich kann einem Zeitungsartikel die wichtigsten Informationen entnehmen.",
    "Ich kann die Textzeile finden, die meine Antwort beweist.",
    "Ich kann meine Meinung zu einem Text begründen.",
  ],
  challenge: {
    id: "c-invite", type: "write", min: 0, counted: false, title: "Invite your class",
    intro: "Write a short invitation to a phone-free afternoon: when, where, and what you will do.",
    introDe: "Schreib eine kurze Einladung zu einem handyfreien Nachmittag: wann, wo und was ihr macht.",
    starters: ["Dear class, …", "We will meet …", "We are going to …"],
  },
};

/* ======================= E-KURS ======================= */

const E = {
  warmup: {
    title: "Hi, I'm Jonas",
    picture: "Jonas with the school newspaper",
    image: SCENE,
    note: "I wrote this article for our school paper. Some people loved our phone-free week, some hated it. Where do you stand?",
    goalTitle: "Today you find the details – and the line that proves them",
    goal: "You can read a longer newspaper article, find details and prove them with the right line.",
    wordsIntro: "Tap a word to hear it and see what it means.",
    words: [
      { en: "on average", de: "usually, as a normal amount" },
      { en: "exception", de: "a case where a rule does not apply" },
      { en: "anxious", de: "nervous and worried" },
      { en: "to complain", de: "to say you are unhappy about sth." },
      { en: "corridor", de: "a long passage inside a building" },
      { en: "compromise", de: "a solution where both sides get something" },
    ],
  },
  input: {
    title: "Read the article",
    intro: "Read the article. You will need the line numbers later.",
    text: {
      ...PAPER,
      headline: "Switched off: one week, no phones",
      standfirst: "What happened when a Leeds school locked away every phone for five days.",
      lines: [
        "When the student council at Hillside School asked 300",
        "pupils about their screen time, the answer shocked",
        "everyone: on average, they spent four and a half",
        "hours a day on their phones. So the council suggested",
        "an experiment – one week without phones at school. Not",
        "everyone on the council agreed, but after a long debate",
        "the head teacher said yes.",
        "",
        "The rules were strict. Every morning, phones went into",
        "lockable pouches, which were only opened again when the",
        "last bell rang. The only exceptions were students",
        "who needed their phones for medical reasons.",
        "",
        "Many found the first day difficult. “I kept feeling my",
        "phone vibrate, even though it was locked away,” says",
        "Jonas, 14. “It wasn't really the phone I missed. It was",
        "the feeling that something might be happening without me.”",
        "Others were openly angry. “It's treating us like little",
        "children,” Lena, 15, complained. “We are old enough to",
        "decide when we use our phones.”",
        "",
        "Teachers noticed the change first. “By Wednesday, the",
        "corridors sounded different,” says Mr Patel, the head",
        "teacher. “Students were playing table tennis, chatting in",
        "the library, even arguing about books.” He also reports",
        "fewer arguments that start online and continue at school.",
        "Not every teacher was happy, though: Ms Okafor, who",
        "usually uses a vocabulary app in her lessons, had to plan",
        "every lesson again on paper.",
        "",
        "Jonas used the free time for the school paper. “We",
        "interviewed twenty students in the canteen,” he says.",
        "“Without phones, nobody tried to escape the conversation.”",
        "Lena, however, spent her breaks alone in the music room.",
        "“I didn't feel more connected,” she says. “I just felt bored.”",
        "",
        "Some parents were anxious because they could not",
        "reach their children. The school offered a solution: in",
        "an emergency, parents could call the office. One mother",
        "admitted she checked the school website three times a",
        "day, “just in case”.",
        "",
        "In a survey at the end of the week, 70 of 120 students",
        "said the experiment was a good idea; 35 disagreed and 15",
        "were undecided. Now the council is suggesting a",
        "compromise: phone-free mornings every Monday. The",
        "school will decide in spring.",
      ],
    },
  },
  practice: [
    {
      id: "p-match", type: "match", title: "Who …?",
      intro: "Who did or said what? Tap a card on the left, then the person.",
      heads: ["Who …", "Person"],
      pairs: [
        ["… suggested the experiment?", "the student council"],
        ["… felt the phone vibrate although it was locked away?", "Jonas"],
        ["… felt treated like a child?", "Lena"],
        ["… heard the corridors sound different?", "Mr Patel"],
        ["… had to plan her lessons again?", "Ms Okafor"],
        ["… could not reach their children?", "some parents"],
      ],
    },
    {
      id: "p-sort", type: "sort", title: "For or against?",
      intro: "Sort the arguments from the article: for or against a phone ban?",
      groups: ["For a phone ban", "Against a phone ban"],
      items: [
        { t: "Students talked and played more.", g: 0 },
        { t: "Fewer online arguments continued at school.", g: 0 },
        { t: "Pupils spend hours on their phones every day.", g: 0 },
        { t: "Most students thought it was a good idea.", g: 0 },
        { t: "Students felt treated like children.", g: 1 },
        { t: "Teachers could not use learning apps.", g: 1 },
        { t: "Parents could not reach their children easily.", g: 1 },
        { t: "Teenagers want to decide for themselves.", g: 1 },
      ],
    },
    {
      id: "p-write", type: "write", min: 70, title: "What did Jonas really miss?",
      intro: "Read lines 14–15 again. Explain in your own words what Jonas really missed. Do you know this feeling? Give an example.",
    },
  ],
  test: [
    {
      id: "t-tf", type: "true-false", withLine: true, title: "True or false? Give the line",
      intro: "Decide true or false, then give the line that proves it.",
      items: [
        { s: "The council asked 120 pupils about their screen time.", answer: false, lines: [1, 2] },
        { s: "Students could open the pouches at lunchtime.", answer: false, lines: [9, 10] },
        { s: "Some students were allowed to keep their phones.", answer: true, lines: [10, 11] },
        { s: "Lena thought students should decide for themselves.", answer: true, lines: [17, 18] },
        { s: "All teachers liked the experiment.", answer: false, lines: [24, 25, 26] },
        { s: "The school has decided to have phone-free Mondays.", answer: false, lines: [39, 40, 41] },
      ],
    },
    {
      id: "t-choice", type: "choice", title: "Choose the right answer",
      intro: "Choose the answer that fits the article.",
      items: [
        { q: "How long did pupils spend on their phones?", options: ["four and a half hours a day on average", "four hours a day at most", "half an hour a day", "five and a half hours a day"] },
        { q: "What did Mr Patel notice?", options: ["Fewer online arguments continued at school.", "Students read fewer books.", "The corridors were quiet on Monday.", "More students came late."] },
        { q: "Why did Ms Okafor have extra work?", options: ["She had to plan her lessons on paper.", "She had to collect the phones.", "She had to call the parents.", "She had to open the pouches."] },
        { q: "What does the council suggest now?", options: ["phone-free mornings every Monday", "a phone-free week every month", "no phones at school at all", "phones only at lunchtime"] },
      ],
    },
    {
      id: "t-same", type: "match", title: "Which line says the same?",
      intro: "Match each sentence to the words in the article that mean the same.",
      heads: ["Sentence", "In the article"],
      pairs: [
        ["The result surprised everybody.", "“the answer shocked everyone” (l. 2–3)"],
        ["Some students were furious.", "“Others were openly angry.” (l. 16)"],
        ["You could hear a difference in the school.", "“the corridors sounded different” (l. 20)"],
        ["Not everyone liked the experiment.", "“35 disagreed” (l. 38)"],
        ["Nothing is decided yet.", "“The school will decide in spring.” (l. 40–41)"],
      ],
    },
  ],
  yourTurn: {
    id: "w-turn", type: "write", min: 70, title: "Phones at school — for good?",
    intro: "Should phones be banned at school for good? Write a comment for the school newspaper website. Weigh both sides, then give your opinion.",
  },
  selfCheck: [
    "Ich kann einem längeren Zeitungsartikel Details entnehmen und sie mit der Textzeile belegen.",
    "Ich kann Sätze finden, die dasselbe mit anderen Worten sagen.",
    "Ich kann Argumente abwägen und meine Meinung begründet aufschreiben.",
  ],
  challenge: {
    id: "c-proposal", type: "write", min: 0, counted: false, title: "The Monday compromise",
    intro: "Plan the council's phone-free Monday mornings: write a short proposal with three rules and a reason for each.",
  },
};

export default {
  unit: "demo",
  id: "reading",
  competence: "Reading",
  title: "No phones week",
  // Arc text of the postmark that lands on a finished task (§26)
  stamp: "HILLSIDE · NO PHONES WEEK",
  labels: { input: "Read" },
  levels: { start: START, g: G, e: E },
  // The Lernzeitplan for the PDF's last page (§22). Only Reading exists in the demo.
  plan: {
    title: "Demo-Unit · A school without phones",
    rows: [
      { competence: "Reading", dates: "07.12. – 11.12.", section: "reading",
        task: {
          start: "Infos im Text finden – kurzer Artikel, Reihenfolge, True/False, Challenge.",
          g: "Infos finden und mit Textzeile belegen – Artikel, Sortieren, True/False, Challenge.",
          e: "Details finden und belegen – Artikel, Wer sagt was?, True/False, gleiche Aussage, Challenge.",
        } },
      { competence: "Vocabulary", dates: "14.12. – 18.12." },
      { competence: "Listening", dates: "04.01. – 08.01." },
      { competence: "Grammar", dates: "11.01. – 15.01." },
      { competence: "Writing", dates: "18.01. – 22.01." },
    ],
  },
};
