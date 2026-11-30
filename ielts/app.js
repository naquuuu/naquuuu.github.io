"use strict";

const byId = (id) => document.getElementById(id);
const storageKey = "naquuuu-ielts-v2";
const legacyStorageKey = "naquuuu-ielts-2026-v1";
const dayInMilliseconds = 86400000;
let storageAvailable = true;
let state = { completed: [], attempts: [], examDate: "" };

function isPlanDay(day) {
  return Number.isInteger(day) && day >= 1 && day <= PLAN.length;
}

function legacyDay(date) {
  // Dates in v1 were anchored to a fixed calendar. Preserve their session positions.
  return 1 + (Date.parse(date) - Date.UTC(2026, 10, 24)) / dayInMilliseconds;
}

try {
  const current = localStorage.getItem(storageKey);
  const stored = JSON.parse(current ?? localStorage.getItem(legacyStorageKey));
  if (Array.isArray(stored?.completed) && Array.isArray(stored?.attempts)) {
    const completed = current ? stored.completed : stored.completed.map(legacyDay);
    state = { completed: [...new Set(completed.filter(isPlanDay))], attempts: stored.attempts,
      examDate: typeof stored.examDate === "string" ? stored.examDate : "" };
    if (!current) save();
  }
} catch {
  storageAvailable = false;
}

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
    storageAvailable = true;
  } catch {
    storageAvailable = false;
  }
  return storageAvailable;
}

function today() {
  const date = new Date();
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map((part) => String(part).padStart(2, "0")).join("-");
}

function listItem(message) {
  const item = document.createElement("li");
  item.textContent = message;
  return item;
}

const daySelect = byId("study-date");
const previous = byId("prev-day");
const next = byId("next-day");
const complete = byId("complete-day");
const examDate = byId("exam-date");
const pacing = byId("plan-pacing");
PLAN.forEach((_, index) => {
  const day = index + 1;
  const label = day === PLAN.length ? "Exam-day checklist" : "Day " + day;
  daySelect.add(new Option(label, String(day)));
});
examDate.value = state.examDate;

function renderPacing() {
  const sessionsLeft = PLAN.length - 1 - state.completed.filter((day) => day < PLAN.length).length;
  if (!examDate.value) {
    pacing.textContent = sessionsLeft + " study sessions remaining.";
    return;
  }
  const daysLeft = (Date.parse(examDate.value) - Date.parse(today())) / dayInMilliseconds;
  if (daysLeft < 0) {
    pacing.textContent = "Your exam date has passed. You can set a new date.";
  } else if (daysLeft === 0) {
    pacing.textContent = "Your exam is today. Open the exam-day checklist.";
  } else {
    const days = daysLeft === 1 ? "1 day" : daysLeft + " days";
    const sessions = sessionsLeft === 1 ? "1 study session" : sessionsLeft + " study sessions";
    const advice = daysLeft < sessionsLeft ? " Prioritise your weakest skills and combine sessions when you have time." : "";
    pacing.textContent = days + " until your exam · " + sessions + " remaining." + advice;
  }
}

function renderDay() {
  const number = Number(daySelect.value);
  const day = PLAN[number - 1];
  byId("day-phase").textContent = day.phase;
  byId("day-duration").textContent = day.minutes + " min";
  byId("day-title").textContent = day.title;
  byId("day-tasks").replaceChildren(...day.tasks.map(listItem));
  complete.checked = state.completed.includes(number);
  byId("day-progress").textContent = state.completed.length + " of " + PLAN.length + " complete" +
    (storageAvailable ? "" : " · browser storage unavailable");
  previous.disabled = number === 1;
  next.disabled = number === PLAN.length;
  renderPacing();
}

function chooseDay(number) {
  daySelect.value = String(number);
  renderDay();
}

function nextUnfinishedDay() {
  const index = PLAN.findIndex((_, index) => !state.completed.includes(index + 1));
  return index === -1 ? PLAN.length : index + 1;
}

daySelect.addEventListener("change", renderDay);
byId("today-button").addEventListener("click", () => chooseDay(nextUnfinishedDay()));
previous.addEventListener("click", () => chooseDay(Number(daySelect.value) - 1));
next.addEventListener("click", () => chooseDay(Number(daySelect.value) + 1));
complete.addEventListener("change", () => {
  const days = new Set(state.completed);
  const number = Number(daySelect.value);
  if (complete.checked) days.add(number);
  else days.delete(number);
  state.completed = [...days];
  save();
  renderDay();
});
examDate.addEventListener("change", () => {
  if (!examDate.validity.valid) return;
  state.examDate = examDate.value;
  save();
  renderDay();
});
chooseDay(nextUnfinishedDay());

const preset = byId("timer-preset");
const timerDisplay = byId("timer-display");
const timerStatus = byId("timer-status");
const timerStart = byId("timer-start");
let remaining = 0;
let deadline = null;
let tick = null;

function paintTimer() {
  const seconds = Math.ceil(remaining / 1000);
  timerDisplay.textContent = String(Math.floor(seconds / 60)).padStart(2, "0") + ":" +
    String(seconds % 60).padStart(2, "0");
}

function stopTimer() {
  clearInterval(tick);
  deadline = null;
}

function resetTimer() {
  stopTimer();
  remaining = Number(preset.value) * 1000;
  timerStart.textContent = "Start";
  timerStatus.textContent = "";
  paintTimer();
}

function updateTimer() {
  remaining = Math.max(0, deadline - Date.now());
  paintTimer();
  if (remaining === 0) {
    stopTimer();
    timerStart.textContent = "Start";
    timerStatus.textContent = "Time is up.";
  }
}

timerStart.addEventListener("click", () => {
  if (deadline !== null) {
    updateTimer();
    if (remaining > 0) {
      stopTimer();
      timerStart.textContent = "Resume";
      timerStatus.textContent = "Timer paused.";
    }
    return;
  }
  if (remaining === 0) resetTimer();
  deadline = Date.now() + remaining;
  tick = setInterval(updateTimer, 150);
  timerStart.textContent = "Pause";
  timerStatus.textContent = "";
});

preset.addEventListener("change", resetTimer);
byId("timer-reset").addEventListener("click", resetTimer);
resetTimer();

const assessments = {
  Listening: { target: 32, max: 40, step: 1, eligible: "fresh", sources: ["fresh", "repeat", "practice"], title: "Listening" },
  Reading: { target: 32, max: 40, step: 1, eligible: "fresh", sources: ["fresh", "repeat", "practice"], title: "Academic Reading" },
  Writing: { target: 7, max: 9, step: 0.5, eligible: "reviewer", sources: ["reviewer", "self"], title: "Writing" },
  Speaking: { target: 7, max: 9, step: 0.5, eligible: "reviewer", sources: ["reviewer", "self"], title: "Speaking" },
};
const sourceLabels = { fresh: "Fresh timed paper", repeat: "Repeated paper", practice: "On-site practice", reviewer: "Reviewer estimate", self: "Self estimate" };
const form = byId("log-form");
const fields = form.elements;
const scoreField = fields.namedItem("score");
const dateField = fields.namedItem("date");
const sourceField = fields.namedItem("source");
const skillField = fields.namedItem("skill");
const logStatus = byId("log-status");

function setScoreRules() {
  const { max, step, sources } = assessments[skillField.value];
  const previousSource = sourceField.value;
  scoreField.max = max;
  scoreField.step = step;
  scoreField.value = "";
  sourceField.replaceChildren(...sources.map((source) => new Option(sourceLabels[source], source)));
  if (sources.includes(previousSource)) sourceField.value = previousSource;
}

function renderLog() {
  const sorted = [...state.attempts].sort((a, b) => b.date.localeCompare(a.date));
  const history = sorted.map((attempt) => {
    const { date, skill, score, source, note } = attempt;
    const scoreText = score + (assessments[skill].max === 40 ? "/40" : " band");
    const entry = listItem([date, assessments[skill].title, scoreText, sourceLabels[source], note].filter(Boolean).join(" · "));
    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "Delete";
    remove.setAttribute("aria-label", "Delete " + skill + " attempt for " + date + " with score " + score);
    remove.addEventListener("click", () => {
      state.attempts = state.attempts.filter((item) => item !== attempt);
      logStatus.textContent = save() ? "Attempt deleted." : "Attempt removed for this session. Browser storage is unavailable.";
      renderLog();
      renderDay();
      logStatus.scrollIntoView({ block: "nearest" });
    });
    entry.append(remove);
    return entry;
  });
  byId("log-entries").replaceChildren(...(history.length ? history : [listItem("No attempts yet.")]));

  byId("readiness").replaceChildren(...Object.entries(assessments).map(([skill, rule]) => {
    const eligible = sorted.filter((attempt) => attempt.skill === skill && attempt.source === rule.eligible);
    const recent = eligible.slice(0, 2);
    const inRange = recent.filter(({ score }) => score >= rule.target).length;
    const scoreList = recent.map(({ score }) => score + (rule.max === 40 ? "/40" : "")).join(", ");
    const scoreSource = rule.eligible === "fresh" ? "fresh timed scores" : "reviewer estimates";
    const summary = recent.length ? inRange + " of 2 at target · latest " + scoreSource + " " + scoreList : "Awaiting " + scoreSource;
    return listItem(rule.title + " · " + summary);
  }));
}

skillField.addEventListener("change", setScoreRules);
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const date = dateField.value;
  const skill = skillField.value;
  const score = scoreField.valueAsNumber;
  const source = sourceField.value;
  const rule = assessments[skill];
  if (!date || !dateField.validity.valid || !rule?.sources.includes(source) ||
      !Number.isFinite(score) || score < 0 || score > rule.max || !Number.isInteger(score / rule.step)) {
    logStatus.textContent = "Enter a valid study date, score and source.";
    return;
  }
  state.attempts.unshift({ date, skill, score, source, note: fields.namedItem("note").value.trim() });
  logStatus.textContent = save() ? "Attempt saved." : "Attempt saved for this session. Browser storage is unavailable.";
  scoreField.value = "";
  fields.namedItem("note").value = "";
  renderLog();
  renderDay();
});

dateField.value = today();
setScoreRules();
if (!storageAvailable) logStatus.textContent = "Browser storage is unavailable. This session’s entries may be lost when you leave.";
renderLog();
