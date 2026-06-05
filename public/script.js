const QUESTIONS = [
  {q:"Ich ___ Student.",opts:["bin","bist","ist","sind"],ans:0},
  {q:"Das ___ ein Buch.",opts:["ist","bist","bin","seid"],ans:0},
  {q:"Wie ___ du?",opts:["heißt","heißen","heiße","heißen Sie"],ans:0},
  {q:"Er ___ aus Deutschland.",opts:["kommt","kommen","kommst","komme"],ans:0},
  {q:"Das ist ___ Haus.",opts:["ein","eine","einen","einem"],ans:0},
  {q:"Ich trinke ___ Kaffee.",opts:["keinen","keine","nicht","kein"],ans:0},
  {q:"Wir ___ drei Kinder.",opts:["haben","hat","hast","habt"],ans:0},
  {q:"Sie ___ jeden Tag Sport.",opts:["macht","machen","machst","mache"],ans:0},
  {q:"Gestern ___ ich ins Kino gegangen.",opts:["bin","habe","war","hatte"],ans:0},
  {q:"Ich möchte ___ Tee, bitte.",opts:["einen","ein","eine","einem"],ans:0},
  {q:"Er kommt ___ München.",opts:["aus","von","nach","bei"],ans:0},
  {q:"Das ist ___ Buch. (mein, Neutrum)",opts:["mein","meine","meinen","meinem"],ans:0},
  {q:"___ fährst du in den Urlaub?",opts:["Wohin","Warum","Wann","Wer"],ans:0},
  {q:"Er ___ nicht schwimmen.",opts:["kann","darf","muss","soll"],ans:0},
  {q:"Ich wohne ___ meiner Schwester.",opts:["bei","mit","von","für"],ans:0},
  {q:"Berlin ist ___ als meine Stadt.",opts:["größer","groß","am größten","große"],ans:0},
  {q:"Du ___ das nicht vergessen.",opts:["solltest","sollst","musst","darfst"],ans:0},
  {q:"Er hilft ___ alten Frau.",opts:["der","die","den","das"],ans:0},
  {q:"___ er krank war, ging er trotzdem zur Arbeit.",opts:["Obwohl","Weil","Damit","Sodass"],ans:0},
  {q:"Er ___ sich sehr über das Geschenk gefreut.",opts:["hat","ist","war","hatte"],ans:0},
  {q:"Das ist der Mann, ___ ich gestern getroffen habe.",opts:["den","der","dem","dessen"],ans:0},
  {q:"Er hofft, ___ die Prüfung zu bestehen.",opts:["bald","leider","trotzdem","nie"],ans:0},
  {q:"Sie hängt das Bild ___ die Wand.",opts:["an","auf","in","über"],ans:0},
  {q:"Ich ___ lieber zu Hause geblieben, aber ich musste arbeiten.",opts:["wäre","würde","hätte","werde"],ans:0},
  {q:"Wenn ich mehr Zeit hätte, ___ ich öfter reisen.",opts:["würde","werde","wäre","hätte"],ans:0},
  {q:"Der Bericht ___ gestern von der Abteilung fertiggestellt.",opts:["wurde","hat","ist","hatte"],ans:0},
  {q:"Trotz ___ schlechten Wetters gingen wir spazieren.",opts:["des","dem","die","das"],ans:0},
  {q:"Sie interessiert sich sehr ___ moderne Kunst.",opts:["für","an","auf","über"],ans:0},
  {q:"___ er sehr müde war, arbeitete er bis Mitternacht weiter.",opts:["Obwohl","Da","Weil","Sodass"],ans:0},
  {q:"Das Projekt ist ___ mangelnder Kommunikation gescheitert.",opts:["an","wegen","durch","aufgrund"],ans:0},
  {q:"Die Ware wird ___ drei Werktagen geliefert.",opts:["innerhalb von","außerhalb","anstatt","mithilfe"],ans:0},
  {q:"Je mehr er arbeitete, ___ müder wurde er.",opts:["desto","umso mehr","je","so"],ans:0},
  {q:"Er sagte, er ___ seit einer Woche krank.",opts:["sei","ist","wäre","sein"],ans:0},
  {q:"Welcher Satz enthält eine korrekte erweiterte Partizipialkonstruktion?",opts:["Das von ihm verfasste Gutachten wurde angenommen.","Das Gutachten, das von ihm verfasst wurde, wurde angenommen.","Er hat das Gutachten verfasst und es wurde angenommen.","Das Gutachten wurde von ihm verfasst worden."],ans:0},
  {q:"Die Kosten sind ___ gestiegen. (außerordentlich hoch)",opts:["exorbitant","erheblich","gelegentlich","ausdrücklich"],ans:0},
  {q:"Welcher Konnektor drückt eine Einräumung im formellen Deutsch am präzisesten aus?",opts:["wenngleich","aber","jedoch","trotzdem"],ans:0},
  {q:"'Das ___ des Problems erwies sich als äußerst komplex.'",opts:["Lösen","Lösung","Gelöst","Lösend"],ans:0},
  {q:"Welcher Satz entspricht dem höchsten formellen Schreibstil?",opts:["Im Zuge der Untersuchung wurden gravierende Mängel festgestellt.","Wir haben beim Nachschauen schlimme Fehler gefunden.","Es wurden Fehler gefunden, die sehr schlimm waren.","Die Fehler, die wir gefunden haben, sind gravierend."],ans:0},
  {q:"Der Zeuge berichtete, die Situation ___ sich rasch verschlechtert.",opts:["habe","hat","hätte","haben"],ans:0},
  {q:"Welche Formulierung ist stilistisch am kohärentesten für einen akademischen Text?",opts:["Die Ergebnisse legen nahe, dass ein Zusammenhang besteht.","Die Ergebnisse zeigen, dass es einen Zusammenhang gibt.","Man sieht, dass die Ergebnisse zusammenhängen.","Die Ergebnisse hängen irgendwie zusammen."],ans:0}
];

const LEVELS = [
  {min:0,max:8,cefr:"A1",name:"Grundkurs A1",desc:"Anfänger — Grundlagen der deutschen Sprache"},
  {min:9,max:16,cefr:"A2",name:"Grundkurs A2",desc:"Grundkenntnisse — Alltagskommunikation"},
  {min:17,max:24,cefr:"B1",name:"Mittelstufe B1",desc:"Selbstständige Sprachverwendung"},
  {min:25,max:32,cefr:"B2",name:"Mittelstufe B2",desc:"Gehobene selbstständige Sprachverwendung"},
  {min:33,max:40,cefr:"C1",name:"Oberstufe C1",desc:"Kompetente Sprachverwendung"}
];

const OL = ["A","B","C","D"];
let cur = 0, score = 0, answers = [], student = {}, currentEvalCode = null;

// ── Navigation ──
function goTo(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  window.scrollTo(0, 0);
}

function resetIntro() {
  document.getElementById("f-first").value = "";
  document.getElementById("f-last").value = "";
  document.getElementById("f-email").value = "";
  document.getElementById("f-phone").value = "";
  document.getElementById("f-prior").value = "";
  document.getElementById("field-error").style.display = "none";
}

// ── Start test ──
function startTest() {
  const fn = document.getElementById("f-first").value.trim();
  const ln = document.getElementById("f-last").value.trim();
  const em = document.getElementById("f-email").value.trim();
  document.getElementById("field-error").style.display = "none";
  if (!fn || !ln || !em) {
    document.getElementById("form-error-msg").textContent = "Bitte füllen Sie Vorname, Nachname und E-Mail aus.";
    document.getElementById("field-error").style.display = "block";
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) {
    document.getElementById("form-error-msg").textContent = "Bitte geben Sie eine gültige E-Mail-Adresse ein.";
    document.getElementById("field-error").style.display = "block";
    return;
  }
  student = {
    firstName: fn,
    lastName: ln,
    email: em,
    phone: document.getElementById("f-phone").value.trim(),
    prior: document.getElementById("f-prior").value
  };
  cur = 0; score = 0; answers = [];
  document.getElementById("q-student-name").textContent = fn + " " + ln;
  goTo("s-quiz");
  renderQ();
}

// ── Quiz ──
function renderQ() {
  const q = QUESTIONS[cur], total = QUESTIONS.length;
  document.getElementById("pbar").style.width = Math.round((cur / total) * 100) + "%";
  document.getElementById("q-counter").textContent = (cur + 1) + " / " + total;
  document.getElementById("q-num").textContent = "Aufgabe " + (cur + 1) + " von " + total;
  document.getElementById("q-text").textContent = q.q;
  document.getElementById("btn-next").style.display = "none";
  const opts = document.getElementById("options");
  opts.innerHTML = "";
  q.opts.forEach((o, i) => {
    const btn = document.createElement("button");
    btn.className = "opt";
    btn.innerHTML = `<span class="opt-key">${OL[i]}</span><span class="opt-text">${o}</span>`;
    btn.onclick = () => selectOpt(i);
    opts.appendChild(btn);
  });
}

function selectOpt(idx) {
  document.querySelectorAll(".opt").forEach(o => o.classList.remove("selected"));
  document.querySelectorAll(".opt")[idx].classList.add("selected");
  answers[cur] = idx;
  document.getElementById("btn-next").style.display = "block";
}

function nextQ() {
  if (answers[cur] === undefined) return;
  if (answers[cur] === QUESTIONS[cur].ans) score++;
  cur++;
  if (cur >= QUESTIONS.length) finishTest();
  else renderQ();
}

async function finishTest() {
  const pct = Math.round((score / QUESTIONS.length) * 100);
  const lvl = LEVELS.find(l => score >= l.min && score <= l.max) || LEVELS[0];
  const payload = {
    ...student,
    first_name: student.firstName,
    last_name: student.lastName,
    email: student.email,
    phone: student.phone,
    prior_knowledge: student.prior,
    score,
    total: QUESTIONS.length,
    percentage: pct,
    level_cefr: lvl.cefr,
    level_name: lvl.name,
    level_desc: lvl.desc
  };
  document.getElementById("pbar").style.width = "100%";
  goTo("s-done");

  const msgEl = document.getElementById("done-msg");
  const codeEl = document.getElementById("done-code");
  const codeBox = document.getElementById("done-code-box");

  msgEl.textContent = `Sie haben ${score} von ${QUESTIONS.length} Punkten erreicht (${pct}%). Ihr geschätztes Niveau: ${lvl.cefr}.`;
  codeEl.textContent = "Wird gespeichert…";
  codeBox.style.opacity = "0.5";

  try {
    const res = await fetch("/api/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!res.ok) { const e = await res.json(); throw new Error(e.error || "Serverfehler"); }
    const data = await res.json();
    codeEl.textContent = data.code;
    codeBox.style.opacity = "1";
  } catch (err) {
    codeEl.textContent = "FEHLER";
    codeBox.style.opacity = "1";
    msgEl.textContent += " Beim Speichern ist ein Fehler aufgetreten. Bitte wenden Sie sich an die Lehrkraft.";
  }
}

// ── Teacher lookup ──
async function lookupCode() {
  const input = document.getElementById("lookup-code");
  const errEl = document.getElementById("lookup-error");
  const code = input.value.trim().toUpperCase();
  errEl.style.display = "none";
  if (!code) { errEl.textContent = "Bitte geben Sie einen Code ein."; errEl.style.display = "block"; return; }
  try {
    const res = await fetch("/api/result/" + encodeURIComponent(code));
    if (!res.ok) { const e = await res.json(); throw new Error(e.error || "Nicht gefunden"); }
    const r = await res.json();
    currentEvalCode = r.code;
    document.getElementById("eval-code-display").textContent = "Code: " + r.code;
    renderEvaluation(r);
    goTo("s-eval");
  } catch (err) {
    errEl.textContent = err.message === "Nicht gefunden" ? "Code nicht gefunden." : "Fehler beim Abrufen.";
    errEl.style.display = "block";
  }
}

// ── Teacher evaluation screen ──
function renderEvaluation(r) {
  document.getElementById("eval-student-card").innerHTML = `
    <div class="erow"><span class="elbl">Name</span><span class="eval">${r.first_name} ${r.last_name}</span></div>
    <div class="erow"><span class="elbl">E-Mail</span><span class="eval">${r.email}</span></div>
    <div class="erow"><span class="elbl">Telefon</span><span class="eval">${r.phone || "—"}</span></div>
    <div class="erow"><span class="elbl">Vorkenntnisse</span><span class="eval">${r.prior_knowledge || "—"}</span></div>
  `;
  document.getElementById("eval-score-card").innerHTML = `
    <div class="erow"><span class="elbl">Punkte</span><span class="eval">${r.score} / ${r.total}</span></div>
    <div class="erow"><span class="elbl">Genauigkeit</span><span class="eval">${r.percentage}%</span></div>
    <div class="erow"><span class="elbl">Niveau</span><span class="e-level">${r.level_cefr} — ${r.level_name}</span></div>
    <div class="erow"><span class="elbl">Beschreibung</span><span class="eval" style="font-size:13px;font-weight:300">${r.level_desc}</span></div>
  `;
  document.getElementById("ev-speaking").value = r.speaking_grade || "";
  document.getElementById("ev-final").value = r.final_level || "";
  document.getElementById("ev-notes").value = r.speaking_notes || "";

  if (r.status === "emailed") {
    document.getElementById("eval-status").innerHTML = '<span class="success-banner">✓ E-Mail wurde bereits gesendet.</span>';
    document.getElementById("btn-save").style.display = "none";
    document.getElementById("btn-send").style.display = "none";
  } else {
    document.getElementById("eval-status").innerHTML = "";
    document.getElementById("btn-save").style.display = "block";
    document.getElementById("btn-send").style.display = "block";
  }
}

async function saveEvaluation() {
  if (!currentEvalCode) return;
  const statusEl = document.getElementById("eval-status");
  const btn = document.getElementById("btn-save");
  btn.disabled = true;
  btn.innerHTML = '<span class="spinner"></span> Speichern…';
  try {
    const res = await fetch("/api/result/" + encodeURIComponent(currentEvalCode), {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        speaking_grade: document.getElementById("ev-speaking").value.trim(),
        final_level: document.getElementById("ev-final").value.trim(),
        speaking_notes: document.getElementById("ev-notes").value.trim()
      })
    });
    if (!res.ok) { const e = await res.json(); throw new Error(e.error); }
    statusEl.innerHTML = '<span class="success-banner">✓ Gespeichert.</span>';
    setTimeout(() => { statusEl.innerHTML = ""; }, 3000);
  } catch (err) {
    statusEl.innerHTML = '<span class="error-banner">Fehler: ' + err.message + '</span>';
  }
  btn.disabled = false;
  btn.textContent = "Speichern";
}

async function sendEmail() {
  if (!currentEvalCode) return;
  const statusEl = document.getElementById("eval-status");
  const btn = document.getElementById("btn-send");
  btn.disabled = true;
  btn.innerHTML = '<span class="spinner"></span> Sende E-Mail…';
  try {
    const res = await fetch("/api/result/" + encodeURIComponent(currentEvalCode) + "/send", { method: "POST" });
    if (!res.ok) { const e = await res.json(); throw new Error(e.error); }
    statusEl.innerHTML = '<span class="success-banner">✓ E-Mail wurde an ' + (await fetch("/api/result/" + encodeURIComponent(currentEvalCode)).then(r=>r.json())).email + ' und contact@sprachconnect.com gesendet.</span>';
    document.getElementById("btn-save").style.display = "none";
    document.getElementById("btn-send").style.display = "none";
  } catch (err) {
    statusEl.innerHTML = '<span class="error-banner">Fehler: ' + err.message + '</span>';
  }
  btn.disabled = false;
  btn.textContent = "Abschicken & E-Mail senden";
}
