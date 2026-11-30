/* IELTS Academic preparation plan, exam 2026-12-31.
   Classic script: exposes the global const PLAN. */
const PLAN = [
  {
    date: "2026-11-24",
    phase: "Baseline",
    title: "Baseline diagnostics: Listening and Reading",
    minutes: 110,
    tasks: [
      "Take one timed official IELTS Listening test (about 30 minutes, using the timing for your booked test format); score it out of 40 and list the question types you missed.",
      "Take one timed Academic Reading set of three passages in 60 minutes; score it out of 40 and mark repeated error patterns.",
      "Log both raw scores and identify one recurring error per skill. Compare all four skills after tomorrow’s baseline."
    ]
  },
  {
    date: "2026-11-25",
    phase: "Baseline",
    title: "Baseline diagnostics: Writing and Speaking",
    minutes: 90,
    tasks: [
      "Write Task 1 in 20 minutes (150+ words with an overview) and Task 2 in 40 minutes (250+ words answering every part); Task 2 counts twice when ranking the writing gap.",
      "Record a full Speaking test: Part 1, Part 2 for 2 minutes and Part 3; self-rate fluency, vocabulary, grammar and pronunciation out of 9.",
      "Arrange rubric-based Writing and Speaking feedback. Set aside fresh official or Cambridge Academic papers for 6, 13, 20 and 27 December."
    ]
  },
  {
    date: "2026-11-26",
    phase: "Technique",
    title: "Technique: Listening form, table and note completion",
    minutes: 90,
    tasks: [
      "Drill 20 form, table and note completion gaps from an official Listening test; predict the answer type and word limit before each gap.",
      "Review every miss: name the distractor, then redo the same question type on a fresh section.",
      "Weakest-skill block (from baseline): 25 minutes on your lowest skill; log the mistake pattern you repeat."
    ]
  },
  {
    date: "2026-11-27",
    phase: "Technique",
    title: "Technique: Reading True/False/Not Given",
    minutes: 90,
    tasks: [
      "Drill 20 True/False/Not Given questions; write the exact passage evidence beside each answer.",
      "Classify every error as contradiction, not given or paraphrase miss, then redo 10 fresh items.",
      "Weakest-skill block: 25 minutes on your lowest skill; add new repeated mistakes to the log."
    ]
  },
  {
    date: "2026-11-28",
    phase: "Technique",
    title: "Technique: Writing Task 1 overview and trends",
    minutes: 90,
    tasks: [
      "Write one Task 1 line-graph response in 20 minutes, 150+ words, with a one-sentence overview before the detail.",
      "Compare with a model answer: check overview, key data, comparisons and linking; rewrite the overview two different ways.",
      "Weakest-skill block: 20 minutes; redo one weak exercise on fresh material and log the error."
    ]
  },
  {
    date: "2026-11-29",
    phase: "Technique",
    title: "Technique: Writing Task 2 introductions and planning",
    minutes: 90,
    tasks: [
      "Write three Task 2 introductions for official prompts; each must state a clear position and address every part of the question.",
      "Plan one full Task 2 essay in 10 minutes: two body paragraphs, examples, a counterpoint and a conclusion.",
      "Weakest-skill block: 20 minutes on your lowest skill; log repeated grammar or task-response errors."
    ]
  },
  {
    date: "2026-11-30",
    phase: "Technique",
    title: "Technique: Speaking Part 2 long turn",
    minutes: 90,
    tasks: [
      "Deliver three Part 2 talks with 1 minute preparation and 2 minutes speaking; record and time each one.",
      "Review the recordings for fillers, tense control and topic vocabulary; re-record the weakest talk with fixes.",
      "Weakest-skill block: 20 minutes; log repeated speaking errors."
    ]
  },
  {
    date: "2026-12-01",
    phase: "Technique",
    title: "Technique: Listening multiple choice and maps",
    minutes: 90,
    tasks: [
      "Drill 15 multiple-choice and map-labelling questions; underline likely paraphrases before the audio starts.",
      "Read the transcript after marking, redo missed items on a fresh section, and record recurring distractors.",
      "Weakest-skill block: 20 minutes; update your gap ranking."
    ]
  },
  {
    date: "2026-12-02",
    phase: "Technique",
    title: "Technique: Reading matching headings and summaries",
    minutes: 90,
    tasks: [
      "Drill 20 matching-heading and summary-completion questions in 25 minutes; skim topic sentences before matching.",
      "Check every answer against the passage, redo 10 fresh items, and log the pattern behind each miss.",
      "Weakest-skill block: 20 minutes on your lowest skill."
    ]
  },
  {
    date: "2026-12-03",
    phase: "Technique",
    title: "Technique: Writing Task 1 charts and processes",
    minutes: 90,
    tasks: [
      "Write one Task 1 bar-chart or process response in 20 minutes, 150+ words, with a clear overview and grouped detail.",
      "Self-check against band descriptors: overview, key features, accurate data and 150+ words; rewrite the weakest paragraph.",
      "Weakest-skill block: 20 minutes; log repeated cohesion or grammar errors."
    ]
  },
  {
    date: "2026-12-04",
    phase: "Technique",
    title: "Technique: Writing Task 2 body paragraphs",
    minutes: 90,
    tasks: [
      "Write a full Task 2 essay in 40 minutes, 250+ words, answering all parts; Task 2 counts twice toward the writing gap.",
      "Check each body paragraph for one idea, explanation, example and a link back to the question.",
      "Weakest-skill block: 20 minutes on your lowest skill; redo one exercise on fresh material."
    ]
  },
  {
    date: "2026-12-05",
    phase: "Technique",
    title: "Technique: Speaking Part 3 discussion",
    minutes: 90,
    tasks: [
      "Practise Part 3 on three topics; answer each question in 45 to 60 seconds with reason, example and concession.",
      "Record and review for grammar range, precise vocabulary and natural linking; repeat one set with improvements.",
      "Weakest-skill block: 20 minutes; log repeated errors before tomorrow's mock."
    ]
  },
  {
    date: "2026-12-06",
    phase: "Technique",
    title: "Mock 1: fresh full test (Listening, Reading, Writing, Speaking)",
    minutes: 180,
    tasks: [
      "Sit a timed fresh mock with official IELTS or British Council material (or a fresh Cambridge Academic paper): full Listening, then Academic Reading in 60 minutes, no pauses.",
      "Write Task 1 in 20 minutes (150+ words with overview) and Task 2 in 40 minutes (250+ words, all parts); Task 2 counts twice.",
      "Record the full three-part Speaking test in one sitting; if that is impossible today, do it first thing on Dec 7.",
      "Score every section, log the fresh results and repeated mistakes, then name the highest-gap skill for Dec 7."
    ]
  },
  {
    date: "2026-12-07",
    phase: "Timed practice",
    title: "Mock 1 review and weakest-skill repair",
    minutes: 90,
    tasks: [
      "Review every mock 1 error, classify Listening and Reading misses, and rewrite the two weakest Writing paragraphs.",
      "Weakest-skill block: 40 minutes on the lowest mock score using fresh questions from the same official source.",
      "Reattempt the missed question types on fresh material and record whether the repeated mistake returned."
    ]
  },
  {
    date: "2026-12-08",
    phase: "Timed practice",
    title: "Timed Listening: sections 3 and 4",
    minutes: 90,
    tasks: [
      "Time Listening sections 3 and 4 in 20 minutes with no replay; predict answers from the stems first.",
      "Check spelling and word limits on every answer, then redo missed items on a fresh section.",
      "Weakest-skill block: 25 minutes; log repeated errors."
    ]
  },
  {
    date: "2026-12-09",
    phase: "Timed practice",
    title: "Timed Reading: Passage 3 speed",
    minutes: 90,
    tasks: [
      "Do Passage 3 in 20 minutes, then review; practise skimming and locating evidence quickly.",
      "Redo the two most-missed question types on a fresh passage and record accuracy.",
      "Weakest-skill block: 25 minutes on your lowest skill."
    ]
  },
  {
    date: "2026-12-10",
    phase: "Timed practice",
    title: "Timed Writing: Task 1 plus Task 2 planning",
    minutes: 90,
    tasks: [
      "Write Task 1 in 20 minutes, 150+ words, with an overview and grouped comparisons; count the words.",
      "Plan two Task 2 essays in 15 minutes each; confirm every part of each prompt is covered.",
      "Weakest-skill block: 20 minutes; log repeated writing errors."
    ]
  },
  {
    date: "2026-12-11",
    phase: "Timed practice",
    title: "Timed Speaking: full three-part interview",
    minutes: 90,
    tasks: [
      "Record a full three-part Speaking interview in one 14-minute sitting with no restarts.",
      "Review against band descriptors; re-record Part 3 answers with stronger reasons and examples.",
      "Weakest-skill block: 25 minutes; log repeated errors."
    ]
  },
  {
    date: "2026-12-12",
    phase: "Timed practice",
    title: "Timed mixed Reading and Listening",
    minutes: 90,
    tasks: [
      "Do two Reading passages in 35 minutes, then Listening sections 2 and 3 in 20 minutes, all fresh.",
      "Mark and classify errors, then redo the weakest question type on fresh material.",
      "Book a human reviewer for mock 2 writing and speaking and confirm feedback will arrive by Dec 28."
    ]
  },
  {
    date: "2026-12-13",
    phase: "Timed practice",
    title: "Mock 2: fresh full test (Listening, Reading, Writing, Speaking)",
    minutes: 180,
    tasks: [
      "Sit a timed fresh mock 2 with official or fresh Cambridge material: full Listening, then Academic Reading in 60 minutes, no pauses.",
      "Write Task 1 in 20 minutes (150+ words with overview) and Task 2 in 40 minutes (250+ words, all parts); Task 2 counts twice.",
      "Record the three-part Speaking test today or first thing on Dec 14; score Listening and Reading with the answer keys and send Writing and Speaking for review.",
      "Log scores, compare them with mock 1, and name the highest-gap skill for the coming week."
    ]
  },
  {
    date: "2026-12-14",
    phase: "Timed practice",
    title: "Mock 2 review and weakest-skill repair",
    minutes: 90,
    tasks: [
      "Review mock 2 errors and redo the missed Listening and Reading question types on fresh questions.",
      "Weakest-skill block: 45 minutes on the highest-gap skill using official or fresh Cambridge material.",
      "Log repeated mistakes and whether each fix held under time."
    ]
  },
  {
    date: "2026-12-15",
    phase: "Timed practice",
    title: "Timed Writing: full Task 2 essay",
    minutes: 90,
    tasks: [
      "Write Task 2 in 40 minutes, 250+ words, answering every part; Task 2 counts twice.",
      "Self-mark task response, cohesion, vocabulary and grammar, then rewrite the weakest paragraph.",
      "Weakest-skill block: 20 minutes; log the repeated error."
    ]
  },
  {
    date: "2026-12-16",
    phase: "Timed practice",
    title: "Timed Listening: maps and matching",
    minutes: 90,
    tasks: [
      "Do 20 map and matching questions from a fresh Listening test; predict paraphrases before each section.",
      "Review with the transcript, redo missed items on fresh audio, and log recurring distractors.",
      "Weakest-skill block: 25 minutes."
    ]
  },
  {
    date: "2026-12-17",
    phase: "Timed practice",
    title: "Timed Reading: full set in 60 minutes",
    minutes: 90,
    tasks: [
      "Complete a full Academic Reading set in 60 minutes; record time per passage and aim for 32+ out of 40.",
      "Review errors and redo the slowest question types on fresh material.",
      "Weakest-skill block: 20 minutes; log repeated errors."
    ]
  },
  {
    date: "2026-12-18",
    phase: "Timed practice",
    title: "Timed Writing Task 1 and Speaking Part 2",
    minutes: 90,
    tasks: [
      "Write Task 1 in 20 minutes, 150+ words with an overview and comparisons; check the word count.",
      "Deliver three Part 2 talks with 1 minute preparation; record, review and redo the weakest one.",
      "Send one Task 1 and one Task 2 to a human reviewer and apply the feedback on Dec 19."
    ]
  },
  {
    date: "2026-12-19",
    phase: "Timed practice",
    title: "Timed Speaking Part 3 and Listening review",
    minutes: 90,
    tasks: [
      "Answer six Part 3 questions with reason, example and concession; record and review the answers.",
      "Redo 15 missed Listening questions from this week on fresh audio and record the repeat rate.",
      "Weakest-skill block: 25 minutes; update the mistake log."
    ]
  },
  {
    date: "2026-12-20",
    phase: "Timed practice",
    title: "Mock 3: fresh full test (Listening, Reading, Writing, Speaking)",
    minutes: 180,
    tasks: [
      "Sit a timed fresh mock 3 with official or fresh Cambridge material: full Listening, then Academic Reading in 60 minutes, no pauses.",
      "Write Task 1 in 20 minutes (150+ words with overview) and Task 2 in 40 minutes (250+ words, all parts); Task 2 counts twice.",
      "Record the three-part Speaking test today or first thing on Dec 21; score Listening and Reading, then request Writing and Speaking feedback.",
      "Log fresh scores, compare the trend, and choose the weakest skill for final rehearsal."
    ]
  },
  {
    date: "2026-12-21",
    phase: "Final rehearsal",
    title: "Mock 3 review and final weak-skill plan",
    minutes: 90,
    tasks: [
      "Review mock 3 errors and redo the missed question types on fresh material.",
      "Weakest-skill block: 45 minutes on the highest-gap skill.",
      "Write down the three repeated mistakes to fix before Dec 27 and confirm the Dec 28 reviewer slot."
    ]
  },
  {
    date: "2026-12-22",
    phase: "Final rehearsal",
    title: "Final rehearsal: Writing Task 1 and Task 2",
    minutes: 90,
    tasks: [
      "Write Task 1 in 20 minutes (150+ words with overview) and Task 2 in 40 minutes (250+ words, all parts); Task 2 counts twice.",
      "Self-mark both against the descriptors and list two fixes for the reviewer.",
      "Weakest-skill block: 20 minutes; log repeated errors."
    ]
  },
  {
    date: "2026-12-23",
    phase: "Final rehearsal",
    title: "Final rehearsal: Listening and Reading accuracy",
    minutes: 90,
    tasks: [
      "Do a timed full Listening test in one sitting and aim for 32+ out of 40 with clean spelling.",
      "Do a full Academic Reading set in 60 minutes and aim for 32+ out of 40; note time per passage.",
      "Redo missed items on fresh material and log any repeated mistake."
    ]
  },
  {
    date: "2026-12-24",
    phase: "Final rehearsal",
    title: "Final rehearsal: Speaking with review",
    minutes: 90,
    tasks: [
      "Record a full three-part Speaking interview and review fluency, vocabulary, grammar and pronunciation.",
      "Re-record Part 2 and two Part 3 answers with stronger structure and vocabulary.",
      "Weakest-skill block: 20 minutes; log repeated errors."
    ]
  },
  {
    date: "2026-12-25",
    phase: "Final rehearsal",
    title: "Final rehearsal: weak-skill repair on fresh material",
    minutes: 90,
    tasks: [
      "Drill the highest-gap skill for 45 minutes using fresh official or Cambridge questions.",
      "Redo every mistake still in the log; tick it off only after two correct attempts on fresh material.",
      "Check Task 1 overviews and Task 2 all-parts coverage in your latest writing."
    ]
  },
  {
    date: "2026-12-26",
    phase: "Final rehearsal",
    title: "Final rehearsal: light mixed drill and error-log audit",
    minutes: 60,
    tasks: [
      "Do 20 fresh Listening questions and one fresh Reading passage under strict timing.",
      "Audit the mistake log: mark each pattern fixed, recurring or new, and set the Dec 27 focus.",
      "Prepare mock 4 materials, timer and a quiet room for tomorrow."
    ]
  },
  {
    date: "2026-12-27",
    phase: "Final rehearsal",
    title: "Mock 4: fresh full test (Listening, Reading, Writing, Speaking)",
    minutes: 180,
    tasks: [
      "Sit a timed fresh mock 4 in exam conditions with official or fresh Cambridge material: full Listening, then Academic Reading in 60 minutes.",
      "Write Task 1 in 20 minutes (150+ words with overview) and Task 2 in 40 minutes (250+ words, all parts); Task 2 counts twice.",
      "Record the three-part Speaking test today or first thing on Dec 28; score Listening and Reading, then send Writing and Speaking to your reviewer.",
      "Log final mock scores and the mistakes still repeating for the reviewer."
    ]
  },
  {
    date: "2026-12-28",
    phase: "Final rehearsal",
    title: "Reviewer feedback and final fixes",
    minutes: 60,
    tasks: [
      "Review the feedback arranged for Mock 4. Record the criterion, one example from your work and the next drill.",
      "Apply the reviewer's top three fixes in one short rewrite and one re-recorded Part 3 answer.",
      "Confirm the practice targets: two fresh scores of 32/40 or higher in each of Listening and Academic Reading, plus two reviewer estimates of 7.0 or higher in each of Writing and Speaking."
    ]
  },
  {
    date: "2026-12-29",
    phase: "Taper",
    title: "Taper: light review of the personal error list",
    minutes: 45,
    tasks: [
      "Read the repeated-mistake log and redo five easy items per skill; no new material.",
      "Review Task 1 overview and Task 2 paragraph structure; do not write a full essay.",
      "Check exam logistics: ID, venue, arrival time and Speaking slot."
    ]
  },
  {
    date: "2026-12-30",
    phase: "Taper",
    title: "Taper: short confidence session",
    minutes: 45,
    tasks: [
      "Do 15 minutes of Listening warm-up and one Reading passage untimed, focusing on process.",
      "Speak aloud for 10 minutes on two familiar Part 2 topics and keep it relaxed.",
      "Pack the required ID and check the venue rules. Set an alarm and finish your preparation early."
    ]
  },
  {
    date: "2026-12-31",
    phase: "Exam",
    title: "Exam day: IELTS Academic test",
    minutes: 180,
    tasks: [
      "Arrive early with ID and confirmation; the Speaking test may be today or another date, so keep Part 2 and Part 3 structures ready.",
      "Listening: read ahead, predict answers and check spelling and word limits.",
      "Reading: spend about 20 minutes per passage, answer every question and leave no blanks.",
      "Writing: Task 1 in 20 minutes with 150+ words and an overview; Task 2 in 40 minutes with 250+ words answering all parts."
    ]
  }
];
