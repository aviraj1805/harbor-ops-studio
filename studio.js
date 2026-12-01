const pages = {
  patrol: [
    "Patrol rehearsal",
    "Plan a perimeter exercise, verify readiness and watch the simulated patrol.",
  ],
  incident: [
    "Incident review",
    "Practice the handoff from an operator’s first observation to a supervisor’s case record.",
  ],
  health: [
    "Customer health",
    "Explore how reliability and operator adoption change the renewal conversation.",
  ],
  integration: [
    "Integration lab",
    "Follow a synthetic case through VMS ingest and SOC reconciliation.",
  ],
  adoption: [
    "Adoption recovery",
    "Choose the obstacle your shift encountered and run a two-week recovery experiment.",
  ],
  growth: [
    "Growth pilot",
    "Decide whether the inspection pilot has earned a second validation cycle.",
  ],
  meeting: [
    "Interview rehearsal",
    "Facilitate a 20-minute onboarding meeting. Select a segment to see its speaking notes.",
  ],
  library: [
    "Field playbooks",
    "Read or print the six deliverables. All figures and operational scenarios are illustrative.",
  ],
};
const state = {
  route: 0,
  checks: [false, false, false],
  running: false,
  progress: 0,
  phase: "Ready to plan",
  log: [],
  incident: 0,
  note: "",
  caseNo: 0,
  metrics: [18, 990, 4],
  feed: true,
  cases: [],
  sent: 0,
  segment: 0,
  obstacle: 0,
  growth: [9, 20, 0],
};
const circuits = [
  [
    [0.22, 0.65],
    [0.29, 0.39],
    [0.49, 0.38],
    [0.63, 0.56],
    [0.54, 0.72],
    [0.22, 0.65],
  ],
  [
    [0.22, 0.65],
    [0.32, 0.51],
    [0.51, 0.53],
    [0.7, 0.68],
    [0.58, 0.81],
    [0.22, 0.65],
  ],
];
const routeNames = ["Quayside circuit", "Basin circuit"];
const $ = (id) => document.getElementById(id);
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const card = (title, body) =>
  '<section class="card"><h2>' + title + "</h2>" + body + "</section>";
const btn = (id, label, disabled = false) =>
  '<button class="primary" id="' +
  id +
  '" ' +
  (disabled ? "disabled" : "") +
  ">" +
  label +
  "</button>";
const bind = (id, event, fn) => $(id)?.addEventListener(event, fn);
const page = () =>
  Object.hasOwn(pages, location.hash.slice(1))
    ? location.hash.slice(1)
    : "patrol";
function addLog(msg) {
  state.log.unshift(
    new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) +
      " · " +
      msg,
  );
}
function journal() {
  return card(
    "Exercise log",
    state.log.length
      ? '<ol class="log">' +
          state.log.map((x) => "<li>" + esc(x) + "</li>").join("") +
          "</ol>"
      : "<p>Completed actions will appear here.</p>",
  );
}
function book(n) {
  return (
    "<details><summary>" +
    playbooks[n].title +
    "</summary><article>" +
    playbooks[n].html +
    '</article><button onclick="printBook(this)">Print document</button></details>'
  );
}
function printBook(button) {
  const win = window.open("", "_blank");
  if (!win) return;
  const doc = win.document;
  doc.title = button.parentElement.querySelector("summary").textContent;
  const heading = doc.createElement("h1");
  heading.textContent = doc.title;
  doc.body.append(heading, button.previousElementSibling.cloneNode(true));
  doc.body.style.cssText =
    "font:12pt/1.45 Georgia;max-width:72ch;margin:2em auto";
  win.print();
}
function render() {
  const key = page();
  $("title").textContent = pages[key][0];
  $("intro").textContent = pages[key][1];
  $("nav").innerHTML = Object.entries(pages)
    .map(
      ([id, [label]]) =>
        '<a href="#' +
        id +
        '" ' +
        (id === key ? 'aria-current="page"' : "") +
        ">" +
        label +
        "</a>",
    )
    .join("");
  ({
    patrol,
    incident,
    health,
    integration,
    adoption,
    growth,
    meeting,
    library,
  })[key]();
}
function patrol() {
  $("view").innerHTML =
    '<div class="grid"><section class="card chart"><div class="chartTitle"><strong>Training basin</strong><span class="tag">Simulation</span></div><canvas id="map" aria-label="Schematic of the selected route in a fictional harbor"></canvas><div class="chartFoot"><span>' +
    routeNames[state.route] +
    '</span><span id="progress">' +
    state.phase +
    "</span></div></section>" +
    card(
      "Mission setup",
      '<label>Training route<select id="route" ' +
        (state.running ? "disabled" : "") +
        ">" +
        routeNames
          .map(
            (n, i) =>
              "<option " +
              (i === state.route ? "selected" : "") +
              ">" +
              n +
              "</option>",
          )
          .join("") +
        "</select></label><fieldset><legend>Readiness checks</legend>" +
        [
          "Training area reviewed",
          "Shift lead briefed",
          "Pilot decision confirmed",
        ]
          .map(
            (x, i) =>
              '<label><input type="checkbox" data-check="' +
              i +
              '" ' +
              (state.checks[i] ? "checked " : "") +
              (state.running ? "disabled" : "") +
              ">" +
              x +
              "</label>",
          )
          .join("") +
        "</fieldset>" +
        btn(
          "run",
          state.running ? "Hold exercise" : "Run simulation",
          !state.running && !state.checks.every(Boolean),
        ) +
        '<p id="gate">' +
        (state.running
          ? "Simulated patrol in progress."
          : state.checks.every(Boolean)
            ? "Ready for a supervised rehearsal."
            : "Complete all three checks to start.") +
        "</p>",
    ) +
    "</div>" +
    journal() +
    book("01");
  draw();
  bind("route", "change", (e) => {
    state.route = e.target.selectedIndex;
    state.checks.fill(false);
    state.phase = "Ready to plan";
    state.progress = 0;
    patrol();
  });
  document.querySelectorAll("[data-check]").forEach(
    (el) =>
      (el.onchange = () => {
        state.checks[+el.dataset.check] = el.checked;
        patrol();
        document
          .querySelector('[data-check="' + el.dataset.check + '"]')
          .focus();
      }),
  );
  bind("run", "click", () => {
    if (state.running) {
      state.running = false;
      state.phase = "Held by operator";
      state.checks.fill(false);
      addLog("Operator held the rehearsal. Review checks before restart.");
    } else {
      state.progress = 0;
      state.running = true;
      state.phase = "In rehearsal";
      addLog("Started " + routeNames[state.route]);
    }
    patrol();
  });
}
function draw() {
  const canvas = $("map");
  if (!canvas) return;
  const w = canvas.clientWidth,
    h = canvas.clientHeight,
    r = devicePixelRatio || 1;
  canvas.width = w * r;
  canvas.height = h * r;
  const c = canvas.getContext("2d");
  c.scale(r, r);
  c.fillStyle = "#16484e";
  c.fillRect(0, 0, w, h);
  c.strokeStyle = "#28585b";
  for (let i = 0; i < w; i += 25) {
    c.beginPath();
    c.moveTo(i, 0);
    c.lineTo(i, h);
    c.stroke();
  }
  for (let i = 0; i < h; i += 25) {
    c.beginPath();
    c.moveTo(0, i);
    c.lineTo(w, i);
    c.stroke();
  }
  c.save();
  c.translate(w * 0.12, h * 0.08);
  c.rotate(0.18);
  c.fillStyle = "#5d8077";
  c.fillRect(-w * 0.25, -h * 0.45, w * 1.5, h * 0.56);
  for (let i = 0; i < 7; i++) {
    c.fillStyle = "#577c72";
    c.fillRect(i * w * 0.15, h * 0.06, w * 0.068, h * (i % 2 ? 0.16 : 0.24));
    c.fillStyle = "#a6b89b";
    for (let j = 0; j < 3; j++)
      c.fillRect(i * w * 0.15 + 4, h * 0.08 + j * 10, w * 0.045, 5);
  }
  c.restore();
  const pts = circuits[state.route];
  c.beginPath();
  pts.forEach(([x, y], i) =>
    i ? c.lineTo(x * w, y * h) : c.moveTo(x * w, y * h),
  );
  c.strokeStyle = "#d2f982";
  c.lineWidth = 2;
  c.setLineDash([6, 5]);
  c.stroke();
  c.setLineDash([]);
  pts.slice(0, -1).forEach(([x, y], i) => {
    c.beginPath();
    c.arc(w * x, h * y, 4, 0, 7);
    c.fillStyle = "#c7e8a5";
    c.fill();
    c.font = "12px monospace";
    c.fillText(i ? "P" + i : "DOCK", w * x + 8, h * y - 8);
  });
  const t = state.progress * (pts.length - 1),
    i = Math.min(Math.floor(t), pts.length - 2),
    f = t - i,
    x = (pts[i][0] * (1 - f) + pts[i + 1][0] * f) * w,
    y = (pts[i][1] * (1 - f) + pts[i + 1][1] * f) * h;
  c.beginPath();
  c.arc(x, y, 9, 0, 7);
  c.strokeStyle = "white";
  c.stroke();
  c.fillStyle = "white";
  c.fillRect(x - 2, y - 2, 4, 4);
  c.font = "12px monospace";
  c.fillText("SCHEMATIC  /  FICTIONAL WATERFRONT", 15, h - 15);
}
setInterval(() => {
  if (!state.running) return;
  state.progress = Math.min(1, state.progress + 0.025);
  if (state.progress >= 1) {
    state.running = false;
    state.phase = "Completed";
    state.checks.fill(false);
    addLog("Completed " + routeNames[state.route]);
    if (page() === "patrol") patrol();
  } else if (page() === "patrol") {
    draw();
    $("progress").textContent = Math.round(state.progress * 100) + "% complete";
  }
}, 250);
function incident() {
  const n = state.incident,
    id = "TRN-" + String(state.caseNo).padStart(3, "0");
  const panel = [
    "Create an exercise to open a new case.",
    "A duty operator requested a visual check of a marked training cone.",
    "Synthetic camera observation: an orange cone lies on its side beside the painted bay marker. The image does not identify a cause.",
    "The supervisor can retrieve the observation from the exercise log.",
  ][n];
  $("view").innerHTML =
    '<div class="grid">' +
    card(
      "Training observation",
      '<div class="cap">SYNTHETIC FEED · ' +
        (n ? id : "STANDBY") +
        '</div><div class="notice">' +
        panel +
        "</div>" +
        (n === 2
          ? '<label>Observation for the supervisor<textarea id="note" maxlength="400" rows="4">' +
            esc(state.note) +
            "</textarea></label>"
          : ""),
    ) +
    card(
      "Case handoff",
      '<p class="stage">' +
        ["Standby", "Awaiting acknowledgement", "Under review", "Handed off"][
          n
        ] +
        "</p>" +
        btn(
          "next",
          [
            "Generate training alert",
            "Acknowledge alert",
            "Hand off case",
            "Start another case",
          ][n],
          n === 2 && !state.note.trim(),
        ),
    ) +
    "</div>" +
    journal();
  if (n === 2) {
    const feed = document.createElement("canvas");
    feed.id = "camera";
    feed.width = 540;
    feed.height = 230;
    feed.style.width = "100%";
    feed.setAttribute(
      "aria-label",
      "Simulated camera view of a fallen orange cone beside a bay marking",
    );
    document.querySelector(".notice").before(feed);
    drawCamera();
  }
  bind("note", "input", (e) => {
    state.note = e.target.value;
    $("next").disabled = !state.note.trim();
  });
  bind("next", "click", () => {
    if (n === 0 || n === 3) {
      state.caseNo++;
      state.incident = 1;
      state.note = "";
      addLog(
        "Opened training case TRN-" + String(state.caseNo).padStart(3, "0"),
      );
    } else {
      state.incident++;
      addLog(
        n === 1
          ? id + " acknowledged"
          : id + " handed to supervisor · " + state.note.trim(),
      );
    }
    incident();
  });
}
function drawCamera() {
  const canvas = $("camera");
  if (!canvas) return;
  const c = canvas.getContext("2d");
  c.fillStyle = "#455954";
  c.fillRect(0, 0, 540, 230);
  c.save();
  c.rotate(-0.15);
  c.strokeStyle = "#a3ab88";
  c.lineWidth = 5;
  for (let x = -20; x < 650; x += 115) {
    c.beginPath();
    c.moveTo(x, 40);
    c.lineTo(x, 190);
    c.stroke();
  }
  c.beginPath();
  c.moveTo(0, 190);
  c.lineTo(590, 190);
  c.stroke();
  c.restore();
  c.save();
  c.translate(310, 110);
  c.rotate(0.35);
  c.fillStyle = "#243a35";
  c.fillRect(-3, 0, 45, 17);
  c.fillStyle = "#ec9254";
  c.beginPath();
  c.moveTo(-5, -14);
  c.lineTo(36, 1);
  c.lineTo(-5, 13);
  c.fill();
  c.fillRect(-9, -16, 6, 32);
  c.fillStyle = "#efdfc2";
  c.fillRect(7, -7, 7, 13);
  c.restore();
  c.fillStyle = "#102b28";
  c.fillRect(0, 0, 540, 28);
  c.fillStyle = "#deeddd";
  c.font = "14px monospace";
  c.fillText(
    "TRAINING CAMERA   /   " + new Date().toISOString().slice(11, 19) + " UTC",
    12,
    19,
  );
}
setInterval(drawCamera, 1000);
function slider(id, label, value, max, min = 0) {
  return (
    "<label>" +
    label +
    ' <strong id="' +
    id +
    'Val">' +
    value +
    '</strong><input id="' +
    id +
    '" type="range" min="' +
    min +
    '" max="' +
    max +
    '" value="' +
    value +
    '"></label>'
  );
}
function health() {
  const a = state.metrics;
  $("view").innerHTML =
    '<div class="grid">' +
    card(
      "28-day scorecard",
      slider("m0", "Accepted missions / 20", a[0], 20) +
        slider("m1", "Available minutes / 1,000", a[1], 1000) +
        slider("m2", "Active operators / 10", a[2], 10),
    ) +
    card("Renewal signal", '<div id="score"></div>') +
    "</div>" +
    book("02");
  function update() {
    const s = (a[0] / 20) * 35 + (a[1] / 1000) * 25 + (a[2] / 10) * 40;
    const band = a[2] < 5 || s < 70 ? "At risk" : s < 85 ? "Watch" : "Healthy";
    $("score").innerHTML =
      '<div class="big">' +
      s.toFixed(2) +
      '</div><span class="tag">' +
      band +
      '</span><p class="notice">' +
      (a[2] < 5
        ? "Adoption override. Fewer than half of rostered operators used the workflow."
        : band === "Healthy"
          ? "Review value with the sponsor and validate the next use case."
          : "Review the lowest metric with its owner this week.") +
      "</p><p>Mission outcome 35% · Availability 25% · Adoption 40%</p>";
  }
  a.forEach((_, i) =>
    bind("m" + i, "input", (e) => {
      a[i] = +e.target.value;
      $("m" + i + "Val").textContent = a[i];
      update();
    }),
  );
  update();
}
function integration() {
  const count = state.cases.length;
  $("view").innerHTML =
    '<div class="grid">' +
    card(
      "Test an event",
      '<label><input id="feed" type="checkbox" ' +
        (state.feed ? "checked" : "") +
        '>VMS feed available</label><div class="actions">' +
        btn("send", "Send test event") +
        btn("retry", "Replay latest event", !state.sent) +
        "</div>",
    ) +
    card(
      "Reconciliation",
      '<div class="row">Unique SOC cases<strong>' +
        count +
        '</strong></div><div class="row">Awaiting recording<strong>' +
        state.cases.filter((x) => !x.ok).length +
        '</strong></div><div class="row">Linked recordings<strong>' +
        state.cases.filter((x) => x.ok).length +
        "</strong></div>",
    ) +
    "</div>" +
    card(
      "Case ledger",
      count
        ? state.cases
            .slice()
            .reverse()
            .map(
              (x) =>
                '<div class="row">LAB-' +
                x.id +
                "<strong>" +
                (x.ok ? "Recording linked" : "Manual follow-up") +
                "</strong></div>",
            )
            .join("")
        : "Send the first event to populate the ledger.",
    ) +
    book("05");
  bind("feed", "change", (e) => (state.feed = e.target.checked));
  bind("send", "click", () => {
    state.cases.push({ id: ++state.sent, ok: state.feed });
    integration();
  });
  bind("retry", "click", () => {
    state.cases.at(-1).ok ||= state.feed;
    integration();
  });
}
function adoption() {
  const options = [
    "Access or permissions",
    "Confidence on shift",
    "Value of the handoff",
  ];
  const answers = [
    "IT compares the assigned role with the training channel. The operator reopens the test case before training resumes.",
    "A shift champion demonstrates once. The operator then repeats the handoff while their partner retrieves the note.",
    "Operations times the current handoff and the pilot workflow on the same case. Ask the supervisor which evidence changes a decision.",
  ];
  $("view").innerHTML =
    '<div class="grid">' +
    card(
      "Observed obstacle",
      '<label>Discovery finding<select id="obstacle">' +
        options
          .map(
            (v, i) =>
              "<option " +
              (i === state.obstacle ? "selected" : "") +
              ">" +
              v +
              "</option>",
          )
          .join("") +
        "</select></label>",
    ) +
    card(
      "Next intervention",
      "<p>" +
        answers[state.obstacle] +
        '</p><p class="notice">Day 14 target: 7 of 10 participants and one independent repeat per participating shift.</p>',
    ) +
    "</div>" +
    book("03");
  bind("obstacle", "change", (e) => {
    state.obstacle = e.target.selectedIndex;
    adoption();
  });
}
function growth() {
  const a = state.growth;
  $("view").innerHTML =
    '<div class="grid">' +
    card(
      "Week 6 pilot results",
      slider("g0", "Accepted image sets / 10", a[0], 10) +
        slider("g1", "Median labor saved (%)", a[1], 60, -20) +
        slider("g2", "Missed security windows", a[2], 5),
    ) +
    card("Funding decision", '<p id="fund" class="notice"></p>') +
    "</div>" +
    book("06");
  function update() {
    $("fund").textContent =
      a[2] > 0
        ? "Pause expansion. Operations must resolve the security capacity conflict."
        : a[0] < 9
          ? "Revise the capture specification and repeat three paired inspections."
          : a[1] < 20
            ? "Hold funding. Review preparation and image-review labor with Engineering."
            : "Advance one asset class to a second validation cycle.";
  }
  a.forEach((_, i) =>
    bind("g" + i, "input", (e) => {
      a[i] = +e.target.value;
      $("g" + i + "Val").textContent = a[i];
      update();
    }),
  );
  update();
}
function meeting() {
  const parsed = new DOMParser().parseFromString(
    playbooks["04"].html,
    "text/html",
  );
  const heads = [...parsed.querySelectorAll("h2")].slice(0, 6),
    i = state.segment;
  $("view").innerHTML =
    '<div class="grid">' +
    card(
      "Presenter notes",
      '<div class="cap">SEGMENT ' +
        (i + 1) +
        " OF 6</div><h3>" +
        heads[i].textContent +
        "</h3>" +
        heads[i].nextElementSibling.outerHTML +
        '<div class="actions">' +
        btn("prev", "Previous", i === 0) +
        btn("ahead", "Next segment", i === 5) +
        "</div>",
    ) +
    card(
      "Meeting agenda",
      heads
        .map(
          (h, j) =>
            '<button data-segment="' +
            j +
            '" ' +
            (i === j ? "disabled" : "") +
            ">" +
            h.textContent +
            "</button>",
        )
        .join(""),
    ) +
    '</div><p><a href="#patrol">Open patrol rehearsal</a> · <a href="#incident">Open incident review</a></p><button id="reset">Reset patrol and incident rehearsal</button>' +
    book("04");
  function change(n) {
    state.segment = n;
    meeting();
  }
  bind("prev", "click", () => change(i - 1));
  bind("ahead", "click", () => change(i + 1));
  document
    .querySelectorAll("[data-segment]")
    .forEach((b) => (b.onclick = () => change(+b.dataset.segment)));
  bind("reset", "click", () => {
    Object.assign(state, {
      running: false,
      progress: 0,
      route: 0,
      checks: [false, false, false],
      phase: "Ready to plan",
      log: [],
      incident: 0,
      note: "",
      caseNo: 0,
    });
    $("reset").textContent = "Rehearsal reset";
  });
}
function library() {
  $("view").innerHTML = Object.keys(playbooks).sort().map(book).join("");
}
window.addEventListener("hashchange", () => {
  render();
  window.scrollTo(0, 0);
});
window.addEventListener("resize", draw);
render();
