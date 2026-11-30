"use strict";

(() => {
  const workspace = document.getElementById("material-workspace");
  const tabs = [...document.querySelectorAll("[data-material]")];
  const timerPreset = document.getElementById("timer-preset");
  const timerStart = document.getElementById("timer-start");
  const tabData = {
    listening: {
      title: "Listening",
      sections: IELTS_LISTENING,
      guidance: [
        "Preview the questions. For a gap, predict whether you need a name, number or noun.",
        "Play each track once on your first attempt. Listen for corrections and changes of plan.",
        "After marking, read the transcript and replay the sentence that contains the clue. Check spelling and plurals."
      ],
      note: "40 questions in four parts. The audio uses synthetic voices and is shorter than an official test."
    },
    reading: {
      title: "Academic Reading",
      sections: IELTS_READING,
      guidance: [
        "Skim each passage for its structure, then scan for the idea in the question. Expect paraphrases.",
        "For True, False or Not Given, look for support or contradiction in the text. Use Not Given when the text leaves the claim open.",
        "When checking a wrong answer, underline the evidence and explain why your first choice fails."
      ],
      note: "40 questions across three passages. Use 60 minutes for the set, or time each passage separately."
    }
  };
  const attempts = Object.fromEntries(Object.entries(tabData).map(([skill, { sections }]) => [
    skill, sections.map(({ questions }) => ({ answers: questions.map(() => ""), checked: false }))
  ]));
  const selections = { listening: 0, reading: 0, writing: 0, speaking: 0 };
  const volatileDrafts = new Map();
  let cleanup = () => {};

  function node(tag, text, className) {
    const element = document.createElement(tag);
    if (text) element.textContent = text;
    if (className) element.className = className;
    return element;
  }

  function button(text, action, primary = false) {
    const element = node("button", text, primary ? "primary" : "");
    element.type = "button";
    element.addEventListener("click", action);
    return element;
  }

  function list(items, ordered = false) {
    const element = node(ordered ? "ol" : "ul");
    element.append(...items.map((item) => node("li", item)));
    return element;
  }

  function review(title, content, className = "") {
    const details = node("details", "", className);
    details.append(node("summary", title), content);
    return details;
  }

  function card(title) {
    const section = node("article", "", "panel");
    if (title) section.append(node("h3", title));
    return section;
  }

  function lesson(title, items) {
    return review(title, list(items), "material-lesson");
  }

  function prepareTimer(seconds) {
    timerPreset.value = String(seconds);
    timerPreset.dispatchEvent(new Event("change"));
    timerStart.focus({ preventScroll: true });
    timerPreset.scrollIntoView({ block: "nearest" });
  }

  function picker(label, options, selected, onChange) {
    const field = node("label", label, "material-picker");
    const select = node("select");
    options.forEach((option, index) => select.add(new Option(option, String(index))));
    select.value = String(selected);
    select.addEventListener("change", () => onChange(Number(select.value)));
    field.append(select);
    return field;
  }

  function normalize(response) {
    return response.trim().toLowerCase().replace(/\s+/g, " ");
  }

  function matches(response, expected) {
    return [expected].flat().some((answer) => normalize(answer) === normalize(response));
  }

  function score(section, attempt) {
    return section.questions.reduce((total, [, expected], position) =>
      total + Number(matches(attempt.answers[position], expected)), 0);
  }

  function renderQuestions(part, attempt, offset, refresh) {
    const questionCard = card("Questions");
    const results = node("p", "", "status");
    results.setAttribute("role", "status");
    questionCard.append(node("p", part.instruction));
    const questions = node("ol", "", "question-list");
    questions.start = offset + 1;
    const outputs = [];
    const editors = [];
    part.questions.forEach(([prompt, expected, explanation, options], index) => {
      const row = node("li");
      const label = node("label", prompt);
      const choices = options || [part.judgments, part.paragraphChoices].find((group) => group?.includes(expected));
      const input = node(choices ? "select" : "input");
      if (choices) {
        input.add(new Option("Choose an answer", ""));
        choices.forEach((choice) => input.add(new Option(choice, choice)));
      } else {
        input.type = "text";
        input.autocomplete = "off";
        input.spellcheck = false;
        input.maxLength = 100;
      }
      input.value = attempt.answers[index];
      input.addEventListener("input", () => { attempt.answers[index] = input.value; });
      label.append(input);
      const feedback = node("p", "", "answer-note");
      feedback.hidden = true;
      row.append(label, feedback);
      questions.append(row);
      editors.push(input);
      outputs.push(() => {
        const correct = matches(attempt.answers[index], expected);
        input.disabled = attempt.checked;
        feedback.hidden = !attempt.checked;
        feedback.dataset.correct = String(correct);
        feedback.textContent = (correct ? "Correct. " : "Answer: " + [expected].flat().join(" or ") + ". ") + explanation;
      });
    });
    function update() {
      outputs.forEach((showAnswer) => showAnswer());
      results.textContent = attempt.checked ? score(part, attempt) + "/" + part.questions.length + " correct." : "";
      check.hidden = attempt.checked;
      retry.hidden = !attempt.checked;
      refresh();
    }
    const check = button("Check answers", () => { attempt.checked = true; update(); }, true);
    const retry = button("Retry this part", () => {
      attempt.checked = false;
      attempt.answers.fill("");
      editors.forEach((input) => { input.value = ""; });
      update();
      editors[0].focus();
    });
    const actions = node("div", "", "button-row");
    actions.append(check, retry, results);
    questionCard.append(questions, actions);
    update();
    return questionCard;
  }

  function receptive(skill) {
    const { title, sections, guidance, note } = tabData[skill];
    const skillAttempts = attempts[skill];
    const split = node("div", "", "material-split");
    const summary = node("p", "", "material-result");
    summary.setAttribute("role", "status");

    function updateScore() {
      const completed = skillAttempts.filter((attempt) => attempt.checked).length;
      const earned = sections.reduce((total, section, index) =>
        total + (skillAttempts[index].checked ? score(section, skillAttempts[index]) : 0), 0);
      summary.textContent = completed === sections.length
        ? "Practice result: " + earned + "/40. Review your misses before trying fresh material."
        : completed + " of " + sections.length + " parts marked" + (completed ? " · " + earned + " correct so far" : "");
    }

    function renderPart(index) {
      selections[skill] = index;
      const part = sections[index];
      const offset = sections.slice(0, index).reduce((total, { questions }) => total + questions.length, 0);
      const source = card(part.title);
      if (part.audio) {
        source.append(node("p", "Read this part's questions before you press Play."));
        const audio = node("audio");
        audio.controls = true;
        audio.preload = "metadata";
        audio.src = part.audio;
        audio.setAttribute("aria-label", part.title + " audio");
        const lines = node("div");
        lines.append(...part.source.map(([speaker, text]) => node("p", speaker + ": " + text)));
        source.append(audio, review("Transcript for review", lines, "material-lesson"));
      } else {
        source.classList.add("reading-passage");
        source.tabIndex = 0;
        source.setAttribute("aria-label", part.title + " passage");
        source.append(...part.source.map((paragraph) => node("p", paragraph)));
        source.append(button("Set passage timer · " + part.minutes + " min", () => prepareTimer(part.minutes * 60)));
      }
      split.replaceChildren(source, renderQuestions(part, skillAttempts[index], offset, updateScore));
    }

    workspace.append(node("h3", title), node("p", note), lesson("How to approach this set", guidance),
      picker(skill === "listening" ? "Listening part" : "Reading passage", sections.map(({ title }) => title), selections[skill], renderPart),
      summary, split);
    renderPart(selections[skill]);
  }

  function dataTable(data) {
    const figure = node("div", "", "material-table");
    const table = node("table");
    table.append(node("caption", data.caption));
    const header = table.createTHead().insertRow();
    data.headers.forEach((column) => {
      const cell = node("th", String(column));
      cell.scope = "col";
      header.append(cell);
    });
    const body = table.createTBody();
    data.rows.forEach((entry) => {
      const row = body.insertRow();
      entry.forEach((value, index) => {
        const cell = node(index === 0 ? "th" : "td", String(value));
        if (index === 0) cell.scope = "row";
        row.append(cell);
      });
    });
    figure.append(table);
    return figure;
  }

  function writing() {
    const taskArea = node("div", "", "material-split");

    function selectTask(index) {
      selections.writing = index;
      const task = IELTS_WRITING[index];
      const taskCard = card(task.title);
      taskCard.append(...task.prompt.split("\n").filter(Boolean).map((line) => node("p", line)));
      if (task.table) taskCard.append(dataTable(task.table));
      taskCard.append(button("Set task timer · " + task.minutes + " min", () => prepareTimer(task.minutes * 60)));
      const draft = card("Your response");
      const label = node("label", "Write at least " + task.minWords + " words.");
      const editor = node("textarea");
      editor.rows = 12;
      editor.spellcheck = false;
      const count = node("p", "", "hint");
      const storageState = node("p", "Drafts stay in this browser.", "hint");
      label.append(editor);
      const key = "naquuuu-ielts-writing-v1-" + index;
      try {
        editor.value = volatileDrafts.get(index) ?? localStorage.getItem(key) ?? "";
      } catch {
        editor.value = volatileDrafts.get(index) ?? "";
        storageState.textContent = "Browser storage is unavailable. Drafts last until you leave this page.";
      }
      function countWords() {
        const words = editor.value.match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu);
        count.textContent = (words?.length ?? 0) + " words · minimum " + task.minWords;
      }
      editor.addEventListener("input", () => {
        volatileDrafts.set(index, editor.value);
        try {
          localStorage.setItem(key, editor.value);
        } catch {
          storageState.textContent = "Browser storage is unavailable. Drafts last until you leave this page.";
        }
        countWords();
      });
      countWords();
      const sample = node("div", "", "model-text");
      sample.append(...task.model.map((paragraph) => node("p", paragraph)), node("h4", "What to check in your own response"), list(task.review));
      draft.append(label, count, storageState, review("Worked answer and self-review", sample, "material-lesson"));
      taskArea.replaceChildren(taskCard, draft);
    }

    workspace.append(node("h3", "Academic Writing"), lesson("Task 1 and Task 2 technique", [
      "Task 1: spend about 20 minutes on at least 150 words. Identify scope and units, write a clear overview, then group meaningful comparisons. Keep to the information shown.",
      "Task 2: spend about 40 minutes on at least 250 words. Identify every part of the question, state a position, and explain how each example supports your reasoning. Task 2 counts twice.",
      "Read your draft for task achievement or response, coherence and cohesion, vocabulary, and grammatical range and accuracy. Use the worked answer to compare decisions about content and structure."
    ]), picker("Writing task", IELTS_WRITING.map(({ title }) => title), selections.writing, selectTask), taskArea);
    selectTask(selections.writing);
  }

  function recorderPanel() {
    const panel = card("Record your answer");
    const status = node("p", "Record and replay here. The audio stays in this tab.", "status");
    status.setAttribute("role", "status");
    const actions = node("div", "", "button-row");
    const audio = node("audio");
    audio.controls = true;
    audio.preload = "metadata";
    audio.hidden = true;
    audio.setAttribute("aria-label", "Speaking practice recording");
    let recorder;
    let recordingUrl;
    let active = true;

    function clearRecording() {
      audio.pause();
      audio.removeAttribute("src");
      audio.hidden = true;
      if (recordingUrl) URL.revokeObjectURL(recordingUrl);
      recordingUrl = undefined;
      discard.hidden = true;
    }

    const record = button("Record", async () => {
      record.disabled = true;
      let stream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (!active) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }
        recorder = new MediaRecorder(stream);
        const chunks = [];
        recorder.addEventListener("dataavailable", (event) => { if (event.data.size) chunks.push(event.data); });
        recorder.addEventListener("stop", () => {
          stream.getTracks().forEach((track) => track.stop());
          if (!active) return;
          stop.disabled = true;
          record.disabled = false;
          if (!chunks.length) {
            status.textContent = "No audio was captured. Try another recording.";
            return;
          }
          clearRecording();
          recordingUrl = URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType }));
          audio.src = recordingUrl;
          audio.hidden = false;
          discard.hidden = false;
          status.textContent = "Recording ready. Play it back for your self-review.";
        }, { once: true });
        recorder.start();
        stop.disabled = false;
        status.textContent = "Recording…";
      } catch {
        stream?.getTracks().forEach((track) => track.stop());
        record.disabled = false;
        status.textContent = "Microphone unavailable. Allow access or record with your device.";
      }
    }, true);
    const stop = button("Stop", () => {
      if (recorder?.state === "recording") recorder.stop();
      stop.disabled = true;
    });
    const discard = button("Discard recording", () => {
      clearRecording();
      status.textContent = "Recording discarded.";
    });
    stop.disabled = true;
    discard.hidden = true;
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      record.disabled = true;
      status.textContent = "This browser needs an HTTPS page and microphone access to record. You can also use your device recorder.";
    }
    actions.append(record, stop, discard);
    panel.append(actions, status, audio, lesson("What to listen for", [
      "Fluency and coherence: find a pause that interrupted your idea. Repeat the answer with one clearer transition.",
      "Vocabulary: notice one vague or repeated word. Paraphrase it naturally.",
      "Grammar: choose one repeated error, such as tense or agreement, and say the corrected sentence aloud.",
      "Pronunciation: check whether word stress and pauses made the sentence easy to understand."
    ]));
    cleanup = () => {
      active = false;
      if (recorder?.state === "recording") recorder.stop();
      clearRecording();
    };
    return panel;
  }

  function speaking() {
    const topicArea = node("div");
    const split = node("div", "", "material-split");
    split.append(topicArea, recorderPanel());

    function selectTopic(index) {
      selections.speaking = index;
      const topic = IELTS_SPEAKING[index];
      const prompt = card(topic.title);
      const timing = node("div", "", "button-row");
      timing.append(button("Set 1 min prep", () => prepareTimer(60)), button("Set 2 min answer", () => prepareTimer(120)));
      const example = node("div");
      example.append(node("p", topic.outline), node("p", topic.example));
      prompt.append(node("h4", "Part 1 · Interview"), list(topic.part1, true), node("h4", "Part 2 · Long turn"),
        node("p", topic.part2), timing, review("Example opening and planning notes", example, "material-lesson"),
        node("h4", "Part 3 · Discussion"), list(topic.part3, true));
      topicArea.replaceChildren(prompt);
    }

    workspace.append(node("h3", "Speaking"), lesson("How to run a mock", [
      "Work through all three parts in about 11–14 minutes. Have a partner ask the questions, or read them aloud before answering.",
      "In Part 1, give a direct answer plus a brief reason. In Part 2, prepare for one minute, then speak for up to two minutes.",
      "In Part 3, explain a position, add an example, and qualify it where appropriate."
    ]), picker("Speaking topic", IELTS_SPEAKING.map(({ title }) => title), selections.speaking, selectTopic), split);
    selectTopic(selections.speaking);
  }

  function open(skill) {
    cleanup();
    cleanup = () => {};
    workspace.replaceChildren();
    tabs.forEach((tab) => tab.setAttribute("aria-pressed", String(tab.dataset.material === skill)));
    if (skill === "writing") writing();
    else if (skill === "speaking") speaking();
    else receptive(skill);
  }

  tabs.forEach((tab) => tab.addEventListener("click", () => {
    if (tab.getAttribute("aria-pressed") !== "true") open(tab.dataset.material);
  }));
  document.getElementById("day-material-link").addEventListener("click", () => {
    const title = document.getElementById("day-title").textContent;
    const skill = title.match(/\b(listening|reading|writing|speaking)\b/i)?.[1].toLowerCase() || "listening";
    if (tabs.find((tab) => tab.dataset.material === skill).getAttribute("aria-pressed") !== "true") open(skill);
  });
  open("listening");
})();
