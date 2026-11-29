// Every on-screen line and presenter note for the show, in storyboard order.
// Change wording here, never inside scene files.
//
// Rules (see CLAUDE.md): plain English for Class 9 to 12, no em dashes.
// Wrap a key word in *stars* to show it in marigold (the point). One marigold idea per scene.
// notes[i] is what the presenter says or does at build i, so notes.length = builds + 1.

import { laborDemand as d } from "./research";

export const show = {
  title: "Careers in AI with a Human Touch",
  brand: "ThinkHumanly",
};

export const acts: { n: number; title: string; time: string }[] = [
  { n: 0, title: "Pre-show", time: "Before the start" },
  { n: 1, title: "Will AI take my job?", time: "0 to 3 min" },
  { n: 2, title: "The story of innovators", time: "3 to 10 min" },
  { n: 3, title: "Meet your intern", time: "10 to 16 min" },
  { n: 4, title: "Would you trust AI with your future?", time: "16 to 23 min" },
  { n: 5, title: "The rearview mirror", time: "23 to 35 min" },
  { n: 6, title: "The missing ingredient", time: "35 to 52 min" },
  { n: 7, title: "Close", time: "52 to 60 min" },
];

/** Kicker line shown above a scene headline, for example "Act 4 · Would you trust AI with your future? · Activity 1". */
export const actKicker = (n: number, activity?: number) =>
  (n === 0 ? show.brand + " workshop" : `Act ${n} · ${acts[n].title}`) + (activity ? ` · Activity ${activity}` : "");

/** The contents menu (key M). */
export const contents = {
  title: "Contents",
  hint: "Up and Down to move, Enter to go, M to close",
};

/** Words drawn inside the signature graphics. */
export const graphics = {
  internBadge: "INTERN",
  internWrongAnswer: "2 + 2 = 5",
  mirrorBehind: "Behind you: everything AI learned from",
  trustExample: "Example only. No hand votes were recorded in this session yet.",
  cvPast: "Past CVs",
  cvNew: "Sorted by the AI",
};

/** The activity timer on stage. */
export const timerText = {
  paused: "Paused",
  done: "Time's up!",
};

/** Words used by the typed AI replies and the next-word bars. */
export const aiText = {
  replyLabel: "The intern",
  guessLabel: "The AI's guess",
  spinAgain: "Spin again",
};

/** The presenter's Notes window (notes.html). Shown on the laptop only, not the projector. */
export const notesUi = {
  sceneOf: (n: number, total: number) => `Scene ${n} of ${total}`,
  buildOf: (b: number, total: number) => (total ? `Click ${b} of ${total}` : "No clicks in this scene"),
  sayNow: "Say now",
  allNotes: "All notes for this scene",
  nextUp: "Next up",
  nextClick: "Next click",
  nextScene: "Next scene",
  end: "End of the show",
  back: "Back",
  next: "Next",
  blackout: "Blackout",
  blackoutOn: "Screen is black",
  timer: "Activity timer",
  start: "Start",
  pause: "Pause",
  reset: "Reset",
  trust: "Hand-raise majority",
  trustHint: "Count the hands, then tap the biggest group. A marker drops onto the staircase.",
  trustWait: "Click once on the stage to show the first step, then record each majority here.",
  clearVotes: "Clear all votes",
  steps: "Steps so far",
  connected: "Stage connected",
  waiting: "Waiting for the Stage. Open the show in another window, or press N there.",
  pins: "Pin ideas from the room",
  pinHint: "Type a student's idea and press Enter. It appears on the stage under Pinned ideas.",
  pinPlaceholder: "Type an idea, then press Enter",
  pinFull: (max: number) => `The board holds ${max} ideas. Remove one to add another.`,
  pinNone: "No ideas pinned yet.",
  pinRemove: "Remove",
  pinClear: "Clear all ideas",
  video: "Video",
  videoHint: "Plays a video file from the laptop. A Google Drive video has its own play button on the stage.",
  videoToggle: "Play or pause (V)",
  keys: "Keys work here too: arrows, Space, PageUp and PageDown, B, T, V, R.",
};

/** Rehearsal mode (key R). Only the presenter sees this, while practising. */
export const rehearsalText = {
  title: "Rehearsal",
  act: "Act",
  planned: "Plan",
  actual: "So far",
  thisScene: "This scene",
  total: "Whole show",
  hint: "R hides this. Shift+R starts the count again.",
};

/** Video scenes. */
export const videoText = {
  unavailable: "Video unavailable, carry on",
  playHint: "Press V to play",
};

/** Small labels reused across scenes. */
export const labels = {
  jobProfile: "Job profile",
  stop: "Stop",
  step: "Step",
  askRoom: "Ask the room",
  intern: "The intern",
  recipeCard: "Recipe card",
};

export const script = {
  // ---------- Act 0 ----------
  preShow: {
    title: "Pre-show loop",
    kicker: "ThinkHumanly workshop",
    headline: "Careers in AI with a Human Touch",
    soon: "Starting soon",
    waiting: "Find a seat. We begin in a few minutes.",
    notes: ["Let this play while students settle. Press Right to begin."],
  },

  // ---------- Act 1 ----------
  coldOpen: {
    title: "Cold open",
    notes: ["Play V1. Let it end on the question, then move on."],
  },
  theQuestion: {
    title: "The question",
    headline: "Will AI take my *job*?",
    loud: { label: "The loud answer", text: "Yes. Robots will do every job, and there will be nothing left for us." },
    honest: { label: "The honest answer", text: "AI will change many jobs. People who learn to lead it will do well." },
    notes: [
      "Let the question sit for a moment.",
      "This is what you hear online. Hands up: who has heard this at home or online?",
      "This is what the research says. Let's find out why.",
    ],
  },

  // ---------- Act 2 ----------
  road: {
    title: "The road of work",
    headline: "Work has changed *before*",
    milestones: [
      { name: "Machines", when: "About 200 years ago" },
      { name: "Computers and internet", when: "About 40 years ago" },
      { name: "AI", when: "Now" },
    ],
    notes: [
      "This is the road of work. It has changed many times.",
      "First, machines.",
      "Then computers and the internet.",
      "And now, AI. Let's start at the beginning.",
    ],
  },
  waveMachines: {
    title: "Wave 1: Machines",
    headline: "Wave 1: *Machines*",
    fellLabel: "Tasks that fell away",
    fell: ["Spinning thread by hand", "Weaving cloth by hand"],
    grewLabel: "New jobs that grew",
    grew: ["Railways", "Factories", "Shops", "Advertising"],
    grewNote: "Each one started as someone's idea.",
    ask: "What new jobs did machines create?",
    notes: [
      "Two hundred years ago, machines arrived. Weavers who worked by hand lost their work.",
      "These tasks fell away. Machines did them faster.",
      "But then people had ideas. Railways, factories, shops, advertising. Millions of new jobs.",
      "Ask the room: what other new jobs did machines create?",
    ],
  },
  innovatorsMontage: {
    title: "Innovators' montage",
    notes: ["Play V2."],
  },
  waveInternet: {
    title: "Wave 2: Computers and internet",
    headline: "Wave 2: *Computers and internet*",
    fellLabel: "Tasks that fell away",
    fell: ["Typing letters in a typing pool", "Selling tickets at a counter"],
    grewLabel: "New jobs that grew",
    grew: ["Online shopping", "Apps", "Delivery", "Creators", "Digital payments"],
    grewNote: "Each one started as someone's idea.",
    ask: "Does anyone in your family do a job that did not exist 30 years ago?",
    notes: [
      "Forty years ago, computers arrived, and then the internet.",
      "Typists and ticket counters lost tasks.",
      "Then someone asked: what if anyone could sell online, or publish a video?",
      "Ask for examples from their own families.",
    ],
  },
  spreadsheet: {
    title: "The spreadsheet",
    headline: "The *spreadsheet*",
    before: { label: "A clerk adds up the accounts by hand", value: "8 hours" },
    after: { label: "A spreadsheet does the same sums", value: "3 seconds" },
    button: "Run spreadsheet",
    clockLabel: "9 am to 5 pm, adding by hand",
    sheetLabel: "Every sum, done at once",
    /** A kirana shop's accounts, drawn in the mini spreadsheet. */
    sheet: [
      ["Item", "Qty", "Price", "Total"],
      ["Rice", "12", "40", "480"],
      ["Dal", "8", "90", "720"],
      ["Oil", "3", "150", "450"],
      ["Tea", "5", "60", "300"],
      ["", "", "Sum", "1950"],
    ],
    fewer: { label: "Clerk", text: "Fewer jobs adding up numbers" },
    more: { label: "Accountant", text: "More jobs explaining what the numbers mean" },
    notes: [
      "Meet a clerk. A whole working day, adding numbers by hand.",
      "Click Run spreadsheet. Eight hours become three seconds.",
      "Did the work disappear? No. The adding-up job shrank. The thinking job grew.",
      "Read the source line. This really happened.",
    ],
  },
  waveAI: {
    title: "Wave 3: AI, now",
    headline: "Wave 3: *AI*, now",
    line: "Machines don't invent new work. *People with ideas do.*",
    ask: "Who will have the ideas this time?",
    notes: [
      "Now the road runs into fog. Nobody knows exactly what is ahead.",
      "Read the line slowly.",
      "Ask: who will have the ideas this time? Let them answer: us.",
    ],
  },

  // ---------- Act 3 ----------
  meetTheIntern: {
    title: "Meet the Intern",
    notes: ["Play V3. Let them laugh."],
  },
  internProfile: {
    title: "The Intern's profile",
    headline: "Meet your *intern*",
    name: "The Intern",
    role: "AI. Helps with almost anything.",
    strengthsLabel: "Strengths",
    strengths: ["Very fast", "Never gets tired", "Has read almost everything"],
    watchLabel: "Watch out",
    watch: [
      "Knows nothing about your world unless you tell it",
      "Does what you say, not what you mean",
      "Is sometimes wrong, with total confidence",
      "Can't take responsibility",
      "Learned only from the past",
    ],
    ask: "Would you hire this intern?",
    notes: [
      "This is how to think about AI: a new intern.",
      "Its strengths are real. Fast, tireless, well read.",
      "But watch out. Ask: would you hire this intern? What would you need to do as its boss?",
    ],
  },
  managersLoop: {
    title: "The Manager's Loop",
    headline: "The *Manager's* Loop",
    sub: "You are the manager. The intern is the AI.",
    stops: [
      { word: "Decide", line: "You choose what needs doing." },
      { word: "Brief", line: "You tell the intern clearly." },
      { word: "Review", line: "You check what comes back." },
      { word: "Own", line: "You answer for the result." },
    ],
    notes: [
      "Working with AI is a loop, and you are the manager.",
      "Decide: you pick the goal.",
      "Brief: you explain it clearly.",
      "Review: you check the work.",
      "Own: you answer for it. The intern can't.",
    ],
  },
  vagueClear: {
    title: "Vague boss, clear boss",
    headline: "Vague boss, *clear boss*",
    vague: {
      label: "Vague boss",
      brief: "Write something about my school.",
      answer:
        "Schools are important places of learning. They help students grow. Teachers guide students. Schools also have sports and activities. Overall, schools play a key role in society.",
    },
    clear: {
      label: "Clear boss",
      brief:
        "Goal: welcome new Class 6 students. Audience: 11 year olds. Context: our Pune school has a big banyan tree, comics in the library and famous vada pav. Format: 4 short, friendly lines.",
      answer:
        "Welcome to Class 6! You're going to love it here.\nMeet your friends under the big banyan tree.\nThe library has a whole shelf of comics.\nAnd try the vada pav. It sells out by 11!",
    },
    briefLabel: "The brief",
    answerLabel: "The intern's answer",
    notes: [
      "Same intern, two bosses.",
      "The vague boss gives a vague brief.",
      "And gets a boring, generic answer.",
      "The clear boss gives a goal, an audience, context and a format.",
      "Much better. Ask the class: which boss would you rather be?",
    ],
  },

  // ---------- Act 4 ----------
  trustStaircase: {
    title: "The trust staircase",
    headline: "Climb the trust *staircase*",
    intro: "Seven decisions. Each one matters more than the last. Raise your hand for one choice.",
    stepLabel: "Step",
    notes: [
      "Hands only, no phones. For each step, read the question, then ask for hands on each choice. Tap the biggest group on the Notes screen (or click it on the stage).",
      "Playlist. Usually an easy one.",
      "Study timetable.",
      "Maths homework.",
      "Board exam marks. Watch the hands change.",
      "A patient's X-ray.",
      "Who gets a job.",
      "Who gets a scholarship. The highest step.",
    ],
  },
  roomSaid: {
    title: "What the room said",
    headline: "What the *room* said",
    line: "As the stakes rise, we want a *human* to decide.",
    notes: [
      "Here is the line our hands drew.",
      "Ask a few students to explain why they changed their vote.",
      "Read the line. This is true almost everywhere we run this.",
    ],
  },
  hiringTool: {
    title: "The hiring tool",
    headline: "The hiring *tool*",
    steps: [
      "A big company gave an AI ten years of past CVs. Most came from men.",
      "The AI learned that a good CV looked like a man's CV.",
      "So it started pushing CVs from women down the list.",
    ],
    stamp: "Scrapped",
    notes: [
      "A true story.",
      "The AI learned from the past.",
      "It copied the pattern it saw.",
      "Nobody told it to be unfair. It just learned from an unfair past.",
      "The company scrapped it. Ask: did the AI mean to be unfair? Who should have caught it?",
    ],
  },
  lineAdvise: {
    title: "The line: humans decide",
    line: "AI can advise. *Humans decide*, and humans answer for it.",
    care: "Worried about your future? Talk to a teacher, a parent or a counsellor you trust.",
    helpline: "Tele MANAS helpline: 14416. Free, any time.",
    notes: ["Read the line. Pause.", "Point to the note gently. Nobody has to work out their future alone."],
  },

  // ---------- Act 5 ----------
  rearviewMirror: {
    title: "The rearview mirror",
    notes: ["Play V4."],
  },
  finishPattern: {
    title: "Finish the pattern",
    headline: "Finish the *pattern*",
    caption: "The AI's guesses are shown in blue. These numbers are a made-up example to show the idea.",
    notes: [
      "Read the first half out loud. Let the class shout the ending.",
      "This is how AI works: it guesses the most likely next word.",
      "Next one. Let them shout.",
      "Again, the most common answer wins.",
      "Last one. Let them shout. Expect many different answers.",
      "The AI guessed what is common, not what is true here. It drives looking in the rearview mirror.",
    ],
  },
  cantKnow: {
    title: "Things AI can't know",
    headline: "Things AI *can't* know",
    questions: [
      { place: "School", q: "Who is the best bowler in our school?" },
      { place: "Canteen", q: "What sells out first in our canteen?" },
      { place: "Our street", q: "Which lane near our school floods first when it rains?" },
    ],
    internReply: "Sorry, I don't have any information about your school.",
    notes: [
      "The intern has read almost everything. Let's test it.",
      "Ask the room first. Then show the intern's answer.",
      "Same again.",
      "You know things no AI knows. That is your advantage.",
    ],
  },
  mashup: {
    title: "The mash-up machine",
    headline: "The *mash-up* machine",
    task: "With a partner, mix the two worlds into one new idea: a job, a product or a service.",
    pinnedLabel: "Pinned ideas",
    pinnedEmpty: "Your best ideas go up here.",
    aiLabel: "The intern's ideas",
    notes: [
      "New jobs come from mixing two worlds. Let's spin.",
      "Here are your two worlds.",
      "Six minutes. Talk in pairs. Get ready to say your idea out loud.",
      "Ask pairs to share. Type the best ideas in the Notes box and press Enter to pin them.",
      "Now the intern's ideas. Ask: whose are better, and why? Ours know our world.",
    ],
  },
  lineFuture: {
    title: "The line: invent the future",
    line: "AI remembers the past brilliantly. *You get to invent the future.*",
    notes: ["Read the line. Let it land."],
  },

  // ---------- Act 6 ----------
  research: {
    title: "What the research says",
    headline: "AI will remove some work. It will also create more.",
    reducedLabel: "jobs reduced by automation",
    createdLabel: "jobs of new demand",
    sameLabel: `${d.sameOccupation}M: same kind of job, but the job changes`,
    sameCaption: "Most losses are offset by growth within the same occupations.",
    switchLabel: `${d.switchOccupation}M switch to a new occupation`,
    /** Two lines on the chart. */
    entrantsLabel: [`${d.newEntrants}M for new entrants:`, "students like you"],
    chartLabel: "Change in US labour demand, 2025 to 2035, full-time jobs (millions)",
    timeline: {
      lost: "Jobs lost",
      created: "New jobs created",
      gap: "The gap: automation can move faster than new demand.",
    },
    reinvent: {
      label: "of workers may need to reinvent part of their job",
      detail: `New tasks could take up more than ${d.newTaskShare}% of their time.`,
      keyLine: "The question isn't ‘Will my job disappear?’ It's ‘Will I be ready when my job changes?’",
    },
    notes: [
      `These are US numbers. AI could reduce demand by about ${d.reduced} million jobs in ten years, but growth adds about ${d.created} million.`,
      `Most of the loss, ${d.sameOccupation} million, is balanced inside the same occupations. The job title stays, but the work inside it changes.`,
      `${d.switchOccupation} million people may need to move to a different occupation. And ${d.newEntrants} million new openings go to new entrants, which includes students like you.`,
      "The catch is timing. Jobs can disappear before the new ones arrive, which is why preparing early matters.",
      `The big point: more than ${d.reinventShare}% of workers may need to reinvent part of their job. So the real skill is being ready to change.`,
    ],
  },
  thali: {
    title: "The thali",
    headline: "The career *thali*",
    katoris: [
      { id: "ai", name: "AI skill", desc: "Knowing how to lead your intern" },
      { id: "subject", name: "Subject expertise", desc: "Going deep in something you love" },
      { id: "human", name: "Human touch", desc: "Care, judgment, trust and ideas" },
    ],
    formula: "AI skill × Subject × Human touch",
    empty: "If one katori is *empty*, the whole plate is empty.",
    notes: [
      "A good career is like a thali.",
      "First katori: AI skill.",
      "Second: subject expertise.",
      "Third: the human touch.",
      "They multiply, not add.",
      "Ask: what happens if one is empty? Zero times anything is zero.",
    ],
  },
  guessMissing: {
    title: "Guess what's missing",
    headline: "Guess what's *missing*",
    revealLabel: "Missing",
    notes: [
      "Five people. Each one has a katori missing. Shout out which one.",
      "Read Rohan's story.",
      "Reveal.",
      "Read Dr. Meera's story.",
      "Reveal.",
      "Read Arjun's story.",
      "Reveal.",
      "Read Sana's story.",
      "Reveal.",
      "Read Mr. Iyer's story.",
      "Reveal. Every career needs all three.",
    ],
  },
  jobsSplit: {
    title: "How jobs will split",
    headline: "How jobs will *split*",
    hint: "Pick a job. See which parts go to AI and which stay with people.",
    columns: { ai: "AI handles", subject: "Subject expertise", human: "Human skills" },
    notes: ["Let students call out which job to open. Click the tile. Click it again to close."],
  },
  myRecipe: {
    title: "My recipe",
    headline: "My career *recipe*",
    card: [
      "Something I love:",
      "An AI skill I will learn:",
      "A subject I will go deep in:",
      "A human skill I will grow:",
    ],
    paperHint: "Copy the card and fill it in on paper.",
    tips: {
      junior: {
        label: "Class 9 and 10",
        items: [
          "Try many subjects and clubs. Notice what you enjoy.",
          "Use AI to explain things, not to do your homework.",
          "Practise speaking, listening and teamwork.",
        ],
      },
      senior: {
        label: "Class 11 and 12",
        items: [
          "Pick a stream you are curious about, not just a safe one.",
          "Learn one AI tool well for your subject.",
          "Build something real: a project, a club or a small business.",
        ],
      },
    },
    notes: [
      "Your turn. Hand out the paper cards. Everyone fills in their own recipe.",
      "Three minutes. Start the timer.",
      "Some tips for where you are right now. Ask two students to read theirs out.",
    ],
  },

  // ---------- Act 7 ----------
  threeQuestions: {
    title: "Three questions",
    headline: "Three questions before you *use AI*",
    questions: ["Who is this for?", "Who could it hurt?", "Would I be fine if it were my family?"],
    notes: ["Read each card together, out loud.", "One.", "Two.", "Three. Keep these with you."],
  },
  promiseWall: {
    title: "The promise wall",
    headline: "My *promise*",
    template: "I will use AI to ___, but I will never use it to ___.",
    samples: [
      "I will use AI to explain physics, but never to cheat in exams.",
      "I will use AI to practise English, but never to say sorry for me.",
      "I will use AI to help Papa's chai stall, but never to fool a customer.",
      "I will use AI to learn coding, but never to copy someone's work.",
      "I will use AI to check my maths, but never to stop thinking.",
      "I will use AI to plan our farm's water, but never to ignore Dadi's advice.",
      "I will use AI to make posters, but never to make fake photos of anyone.",
      "I will use AI to study cricket stats, but never to spread a rumour.",
      "I will use AI to find ideas, but never to make my big decisions.",
    ],
    samplesLabel: "Example promises",
    notes: [
      "Everyone writes a promise on a paper card. Read the sentence out loud together.",
      "Here are some example promises. Invite a few students to read theirs. Then group photo in front of the screen, holding the cards.",
    ],
  },
  closingFilm: {
    title: "Closing film",
    notes: ["Play V5."],
  },
  thankYou: {
    title: "Thank you",
    line: "The future belongs to people with good ideas, *who know how to lead them.*",
    thanks: "Thank you!",
    notes: ["Thank the room. Take questions."],
  },
};
