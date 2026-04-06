const rokersLikert4 = [
  { id: "v5", t: "Stoppen met roken verkleint mijn kans op longkanker", opts: [[3, "Sterk"], [2, "Ja"], [1, "Beetje"], [0, "Nee"], [0, "Ik weet het niet"]] },
  { id: "v6", t: "Stoppen met roken verkleint de kans op hart- en vaatziekten", opts: [[3, "Sterk"], [2, "Ja"], [1, "Beetje"], [0, "Nee"], [0, "Ik weet het niet"]] },
  { id: "v8", t: "Stoppen met roken verbetert mijn gezondheid", opts: [[3, "Sterk"], [2, "Ja"], [1, "Beetje"], [0, "Nee"], [0, "Ik weet het niet"]] },
  { id: "v9", t: "Stoppen met roken verbetert mijn conditie", opts: [[3, "Sterk"], [2, "Ja"], [1, "Beetje"], [0, "Nee"], [0, "Ik weet het niet"]] },
  { id: "v11", t: "Stoppen met roken is beter voor de gezondheid van mensen om mij heen", opts: [[3, "Sterk"], [2, "Ja"], [1, "Beetje"], [0, "Nee"], [0, "Ik weet het niet"]] },
  { id: "v15", t: "Ik ben ontevreden over mezelf dat ik rook", opts: [[3, "Heel erg"], [2, "Ja"], [1, "Beetje"], [0, "Nee"], [0, "Ik weet het niet"]] }
];

const rokersLikert5 = [
  { id: "v18", t: "Roken helpt ontspannen" },
  { id: "v19", t: "Roken helpt tegen somberheid" },
  { id: "v20", t: "Roken helpt om beter te concentreren" },
  { id: "v21", t: "Roken is gezellig" },
  { id: "v22", t: "Roken helpt om kalm te worden bij kwaadheid" },
  { id: "v23", t: "Roken helpt om met stress om te gaan" }
];

const rokersLikert7 = [
  { id: "v27", t: "Lukt het om niet te roken als u een sigaret krijgt aangeboden?" },
  { id: "v30", t: "Lukt het om niet te roken als u gestrest bent?" },
  { id: "v31", t: "Lukt het om niet te roken als u zich somber voelt?" },
  { id: "v32", t: "Lukt het om niet te roken als u kwaad bent?" },
  { id: "v33", t: "Lukt het om niet te roken als u 's ochtends opstaat?" },
  { id: "v35", t: "Lukt het om niet te roken als u een pauze neemt?" }
];

const exLikert0to4 = [
  { id: "v74", t: "Ik heb trek in een sigaret" },
  { id: "v75", t: "Ik heb zin om te roken" },
  { id: "v76", t: "Ik mis een sigaret" },
  { id: "v77", t: "Ik heb echt zin om te roken" },
  { id: "v47", t: "Ik merk dat ik er niet zo zeker meer van ben dat ik kan stoppen" },
  { id: "v48", t: "Ik merk dat ik het moeilijk vind om niet te roken" },
  { id: "v49", t: "Ik denk niet dat het me lukt om te stoppen" },
  { id: "v50", t: "Ik besef dat ik misschien niet in staat ben om te stoppen" }
];

const exLikert1to7 = [
  { id: "v51", t: "Leuke momenten nu vergeleken met toen u nog rookte" },
  { id: "v52", t: "Leven op orde nu vergeleken met toen u nog rookte" },
  { id: "v53", t: "Leven zinvol nu vergeleken met toen u nog rookte" },
  { id: "v54", t: "Geluk nu vergeleken met toen u nog rookte" }
];

const exLikert0to3 = [
  { id: "v55", t: "Ik mis steun van anderen om niet te roken", reversed: false },
  { id: "v56", t: "Anderen moeten meer rekening houden dat ik niet rook", reversed: false },
  { id: "v57", t: "Anderen maken het mij moeilijk om niet te roken", reversed: false }
];

const diag1Texts = {
  1: "is een lichte roker en wil op korte termijn stoppen.",
  2: "is een lichte roker en wil wel stoppen maar stelt dit nog uit.",
  3: "is een lichte roker en stelt stoppen uit tot later.",
  4: "is een lichte roker en wil blijven roken.",
  5: "is een matig zware roker en wil op korte termijn stoppen.",
  6: "is een matig zware roker en wil wel stoppen maar stelt dit nog uit.",
  7: "is een matig zware roker en stelt stoppen uit tot later.",
  8: "is een matig zware roker en wil blijven roken.",
  9: "is een zware roker en wil op korte termijn stoppen.",
  10: "is een zware roker en wil wel stoppen maar stelt dit nog uit.",
  11: "is een zware roker en stelt stoppen uit tot later.",
  12: "is een zware roker en wil blijven roken."
};

const exDiag1Texts = {
  1: "is zeer gemotiveerd maar heeft nog vaak zin in roken.",
  2: "is redelijk gemotiveerd maar heeft nog vaak zin in roken.",
  3: "is niet erg gemotiveerd en heeft nog vaak zin in roken.",
  4: "is nauwelijks gemotiveerd en heeft nog vaak zin in roken.",
  5: "is zeer gemotiveerd maar heeft nog regelmatig zin in roken.",
  6: "is redelijk gemotiveerd maar heeft nog regelmatig zin in roken.",
  7: "is niet erg gemotiveerd en heeft nog regelmatig zin in roken.",
  8: "is nauwelijks gemotiveerd en heeft nog regelmatig zin in roken.",
  9: "is zeer gemotiveerd en heeft zelden nog zin in roken.",
  10: "is redelijk gemotiveerd en heeft zelden nog zin in roken.",
  11: "is niet erg gemotiveerd maar heeft toch minder vaak zin in roken.",
  12: "is nauwelijks gemotiveerd maar heeft toch minder vaak zin in roken."
};

const form = document.getElementById("diagnose-form");
const rooktuSelect = document.getElementById("rooktu");
const rokerSection = document.getElementById("roker-section");
const exSection = document.getElementById("exroker-section");
const result = document.getElementById("result");
const resultContent = document.getElementById("result-content");

function mean(values) {
  return values.reduce((a, b) => a + b, 0) / values.length;
}

function renderSelect(id, text, min, max, target) {
  const label = document.createElement("label");
  label.textContent = text;
  const select = document.createElement("select");
  select.id = id;
  select.innerHTML = `<option value="">Kies...</option>`;
  for (let i = min; i <= max; i += 1) {
    select.innerHTML += `<option value="${i}">${i}</option>`;
  }
  label.appendChild(select);
  target.appendChild(label);
}

function render() {
  const rokersTarget = document.getElementById("rokers-questions");
  const exTarget = document.getElementById("exrokers-questions");
  rokersLikert4.forEach((q) => {
    const label = document.createElement("label");
    label.textContent = q.t;
    const select = document.createElement("select");
    select.id = q.id;
    select.innerHTML = `<option value="">Kies...</option>`;
    q.opts.forEach(([v, text]) => {
      select.innerHTML += `<option value="${v}">${text} (${v})</option>`;
    });
    label.appendChild(select);
    rokersTarget.appendChild(label);
  });

  rokersLikert5.forEach((q) => renderSelect(q.id, q.t, 1, 5, rokersTarget));
  rokersLikert7.forEach((q) => renderSelect(q.id, q.t, 1, 7, rokersTarget));
  exLikert0to4.forEach((q) => renderSelect(q.id, q.t, 0, 4, exTarget));
  exLikert1to7.forEach((q) => renderSelect(q.id, q.t, 1, 7, exTarget));
  exLikert0to3.forEach((q) => renderSelect(q.id, q.t, 0, 3, exTarget));
}

function value(id) {
  return Number(document.getElementById(id).value);
}

function meter(label, val, max) {
  const p = Math.max(0, Math.min(100, (val / max) * 100));
  return `
    <div class="meter">
      <div>${label}: <strong>${val.toFixed(2)}</strong></div>
      <div class="meter-bar"><div class="meter-fill" style="width:${p}%"></div></div>
    </div>
  `;
}

function prons(geslacht) {
  if (geslacht === 1) return { a: "mevrouw", b: "ze", c: "haar" };
  return { a: "meneer", b: "hij", c: "hem" };
}

function rookwoord(rookwaar) {
  return rookwaar === 3 ? "shagjes" : "sigaretten";
}

function classLMH(v, low, high, reverse = false) {
  if (!reverse) {
    if (v > high) return "H";
    if (v > low) return "M";
    return "L";
  }
  if (v > high) return "L";
  if (v > low) return "M";
  return "H";
}

function diag3Text(pros, self, cons) {
  const bits = [];
  if (pros !== "H") bits.push(pros === "L" ? "lage respons-effectiviteit" : "matige respons-effectiviteit");
  if (self !== "H") bits.push(self === "L" ? "lage eigen-effectiviteit" : "matige eigen-effectiviteit");
  if (cons !== "H") bits.push(cons === "L" ? "hoge functies van roken" : "verhoogde functies van roken");
  if (!bits.length) return "Psychologisch profiel is over de hele linie gunstig.";
  return `Psychologisch profiel wijst op: ${bits.join(", ")}.`;
}

function exDiag3Text(negi, resb, socst, p) {
  const bits = [];
  if (negi !== 3) bits.push(negi === 1 ? "hoge negatieve gedachten" : "verhoogde negatieve gedachten");
  if (resb !== 3) bits.push(resb === 1 ? "hoge temporale vergelijking (slechter voelen)" : "verhoogde temporale vergelijking");
  if (socst !== 3) bits.push(socst === 1 ? "lage sociale steun" : "matige sociale steun");
  if (!bits.length) return `${p.a} ${p.b} heeft een stabiel ex-roker profiel met gunstige risicofactoren.`;
  return `${p.a} ${p.b} heeft aandachtspunten op: ${bits.join(", ")}.`;
}

function calcRoker() {
  const geslacht = value("geslacht");
  const p = prons(geslacht);
  const hoeveel = value("hoeveel");
  const wakker = value("wakker");
  const openbaar = value("openbaar");
  const ziek = value("ziek");
  const intensiever = value("intensiever");
  const opgeven = value("opgeven");
  const plannen = value("plannen");
  const rookwaar = value("rookwaar");
  const naam = document.getElementById("naam").value.trim();

  const howm = hoeveel <= 10 ? 0 : hoeveel <= 20 ? 1 : hoeveel <= 30 ? 2 : 3;
  const ftnd = howm + wakker + openbaar + ziek + intensiever + opgeven;
  const roker = ftnd <= 3 ? 1 : ftnd <= 6 ? 2 : 3;
  const diag1 = (roker - 1) * 4 + (plannen === 5 ? 1 : plannen === 4 ? 2 : plannen === 3 ? 3 : 4);

  const prosAss = mean(["v5", "v6", "v8", "v9", "v11", "v15"].map(value));
  const consAss = mean(["v18", "v19", "v20", "v21", "v22", "v23"].map(value));
  const selfAss = mean(["v27", "v30", "v31", "v32", "v33", "v35"].map(value));

  const pros = classLMH(prosAss, 1, 2);
  const cons = classLMH(consAss, 2, 3);
  const self = classLMH(selfAss, 2, 5);

  const diag2 =
    plannen === 5
      ? pros === "H" && cons === "H" && self === "H"
        ? 4
        : 2
      : pros === "H" && cons === "H" && self === "H"
        ? 3
        : 1;

  const diag2Text =
    diag2 === 1 ? "Motivatie lijkt nog niet optimaal." :
    diag2 === 2 ? "U wilt snel stoppen, maar psychologisch profiel is nog niet optimaal." :
    diag2 === 3 ? "Psychologisch profiel verklaart beperkte motivatie niet direct." :
    "Hoge motivatie en gunstig psychologisch profiel.";

  resultContent.innerHTML = `
    <div class="result-block"><strong>Cliënt:</strong> ${naam} (${p.a})</div>
    <div class="result-block"><strong>DIAG1:</strong> ${diag1} - ${p.a} rookt gemiddeld ${hoeveel} ${rookwoord(rookwaar)} per dag, ${diag1Texts[diag1]}</div>
    <div class="result-block"><strong>DIAG2:</strong> ${diag2} - ${diag2Text}</div>
    <div class="result-block"><strong>DIAG3:</strong> ${diag3Text(pros, self, cons)}</div>
    ${meter("FTND", ftnd, 10)}
    ${meter("Prosass", prosAss, 3)}
    ${meter("Consass", consAss, 5)}
    ${meter("Selfass", selfAss, 7)}
  `;
}

function calcExRoker() {
  const geslacht = value("geslacht");
  const p = prons(geslacht);
  const naam = document.getElementById("naam").value.trim();
  const v41 = value("v41");
  const absttijd = document.getElementById("absttijd").value.trim() || "onbekende periode";

  const cravAss = mean(["v74", "v75", "v76", "v77"].map(value));
  const negiAss = mean(["v47", "v48", "v49", "v50"].map(value));
  const resbAss = mean(["v51", "v52", "v53", "v54"].map(value));
  const socAss = mean(["v55", "v56", "v57"].map(value));

  const crav = cravAss > 2 ? 3 : cravAss > 1 ? 2 : 1;
  const negi = negiAss > 2 ? 1 : negiAss > 1 ? 2 : 3;
  const resb = resbAss > 5 ? 3 : resbAss > 2 ? 2 : 1;
  const socst = socAss > 1 ? 3 : socAss > 0 ? 2 : 1;

  const exDiag1 = (v41 - 1) * 3 + (crav === 3 ? 1 : crav === 2 ? 2 : 3);
  const exDiag2 =
    (v41 === 1 || v41 === 2) && crav === 1
      ? negi === 3 && resb === 3 && socst === 1
        ? 3
        : 1
      : negi === 3 && resb === 3 && socst === 1
        ? 4
        : 2;

  const exDiag2Text =
    exDiag2 === 1 ? "Niet alles is optimaal; er zijn aandachtspunten." :
    exDiag2 === 2 ? "Toestand is nog niet geheel optimaal; oorzaken lijken psychologisch/sociaal." :
    exDiag2 === 3 ? "Positief beeld met weinig negatieve gedachten en gunstig herstelprofiel." :
    "Minder motivatie, maar profiel bevat ook beschermende factoren.";

  resultContent.innerHTML = `
    <div class="result-block"><strong>Cliënt:</strong> ${naam} (${p.a})</div>
    <div class="result-block"><strong>EXDIAG1:</strong> ${exDiag1} - ${p.a} rookt al ${absttijd} niet meer en ${exDiag1Texts[exDiag1]}</div>
    <div class="result-block"><strong>EXDIAG2:</strong> ${exDiag2} - ${exDiag2Text}</div>
    <div class="result-block"><strong>EXDIAG3:</strong> ${exDiag3Text(negi, resb, socst, p)}</div>
    ${meter("CRAVass", cravAss, 4)}
    ${meter("Negiass", negiAss, 4)}
    ${meter("Resbass", resbAss, 7)}
    ${meter("Socstass", socAss, 3)}
  `;
}

rooktuSelect.addEventListener("change", () => {
  const v = Number(rooktuSelect.value);
  rokerSection.classList.toggle("hidden", v !== 1);
  exSection.classList.toggle("hidden", v !== 2);
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const rooktu = value("rooktu");
  try {
    if (rooktu === 1) calcRoker();
    if (rooktu === 2) calcExRoker();
    result.classList.remove("hidden");
    result.scrollIntoView({ behavior: "smooth" });
  } catch (err) {
    result.classList.remove("hidden");
    resultContent.innerHTML = `Fout bij berekening: ${err.message}`;
  }
});

render();
