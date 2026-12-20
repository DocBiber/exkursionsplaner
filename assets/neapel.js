"use strict";

const stations = [
  {
    name: "Vesuv",
    coords: [40.8213, 14.4262],
    topic: "Vulkanismus und Risiko",
    questions: "Welcher Vulkantyp ist der Vesuv? Wie viele Menschen leben in der „roten Zone“ und wie ist der Katastrophenschutz organisiert?"
  },
  {
    name: "Herculaneum (Ercolano)",
    coords: [40.806, 14.348],
    topic: "Vulkanismus und Geschichte",
    questions: "Wie unterscheiden sich die Ablagerungen hier von Pompeji? Was zeigt das über pyroklastische Ströme?"
  },
  {
    name: "Pompeji",
    coords: [40.7511, 14.4869],
    topic: "Vulkanismus und Geschichte",
    questions: "Welche Ablagerungen des Ausbruchs von 79 n. Chr. lassen sich erkennen? Was verraten sie über den Ablauf der Eruption?"
  },
  {
    name: "Campi Flegrei (Bereich Solfatara)",
    coords: [40.8272, 14.1393],
    topic: "Caldera und Georisiko",
    questions: "Was ist eine Caldera? Woran erkennt man die vulkanische Aktivität und was bedeutet sie für die Region?"
  }
];

const dayPlan = [
  "20. April: Abfahrt mit dem Bus um 18 Uhr in Künzelsau; Fahrt über Nacht.",
  "21. April: Voraussichtliche Ankunft in Neapel; Unterkunft beziehen und Einführung in Vulkanismus und Georisiken.",
  "22. April: Vesuv und Herculaneum – Vulkantyp, Ausbruch und pyroklastische Ablagerungen.",
  "23. April: Pompeji – Ausbruch von 79 n. Chr. und seine Folgen.",
  "24. April: Campi Flegrei – Caldera, Bodenbewegungen und Risiko; gemeinsame Auswertung. Rückfahrt mit dem Bus ab Neapel gegen 19 Uhr.",
  "25. April: Voraussichtliche Ankunft in Künzelsau nach der Nachtfahrt."
];

const todos = [
  { when: "ca. 6 Monate vorher", task: "Reiseziel und Ablauf mit Schulleitung abstimmen und genehmigen lassen", contact: "Kursleitung, Schulleitung", cost: 0, hours: "2 Std." },
  { when: "ca. 6 Monate vorher", task: "Busfahrt mit Nachtfahrten und Unterkunft anfragen und buchen; Lenk- und Ruhezeiten klären", contact: "Kursleitung, Busunternehmen, Unterkunft", cost: null, hours: "6 Std." },
  { when: "ca. 4 Monate vorher", task: "Elternabend, Einverständniserklärungen und Anzahlung einsammeln", contact: "Kursleitung, Eltern", cost: 0, hours: "3 Std." },
  { when: "ca. 3 Monate vorher", task: "Ausweise und Krankenversicherungskarte prüfen", contact: "Schülerinnen und Schüler, Eltern", cost: 0, hours: "1 Std." },
  { when: "ca. 3 Monate vorher", task: "Eintritte und Führungen buchen (Pompeji, Vesuv, Herculaneum)", contact: "Kursleitung, Parco Archeologico", cost: 60, hours: "3 Std." },
  { when: "ca. 2 Monate vorher", task: "Referate zu den Stationen vergeben und vorbereiten", contact: "Kursleitung, Kurs", cost: 0, hours: "8 Std. pro Gruppe" },
  { when: "ca. 1 Monat vorher", task: "Fahrten vor Ort und mögliche Zugangsbeschränkungen abstimmen", contact: "Begleitlehrkräfte, Busunternehmen", cost: 70, hours: "3 Std." },
  { when: "ca. 1 Woche vorher", task: "Packliste, Notfallnummern und Treffpunkte besprechen", contact: "Kursleitung", cost: 0, hours: "1 Std." },
  { when: "Während der Exkursion", task: "Verpflegung und Taschengeld", contact: "Schülerinnen und Schüler", cost: 200, hours: "6 Tage" },
  { when: "Nach der Exkursion", task: "Auswertung, Präsentation und Abrechnung", contact: "Kursleitung, Sekretariat", cost: 0, hours: "4 Std." }
];

const checklist = [
  "Reisepass oder Personalausweis griffbereit",
  "Europäische Krankenversicherungskarte (EHIC) eingepackt",
  "Festes Schuhwerk für Vesuv und Pompeji",
  "Sonnenschutz, Kopfbedeckung und Trinkflasche",
  "Feldbuch oder Notizheft und Stift",
  "Aufgabenblatt zu deiner Station bearbeitet",
  "Handy mit Offline-Karte und Notfallnummern (112)",
  "Aktuelle Öffnungszeiten und Tickets geprüft"
];

const checkStorageKey = "geodaten-dashboard-neapel-checkliste";
const statusElement = document.getElementById("trip-status");

function showStatus(message, isError = false) {
  statusElement.textContent = message;
  statusElement.classList.toggle("status-error", isError);
}

function renderStations() {
  const container = document.getElementById("station-list");
  for (const station of stations) {
    const card = document.createElement("article");
    card.className = "module-card";
    const title = document.createElement("h3");
    title.textContent = station.name;
    const topic = document.createElement("p");
    const topicLabel = document.createElement("strong");
    topicLabel.textContent = "Thema: ";
    topic.append(topicLabel, station.topic);
    const questions = document.createElement("p");
    const questionLabel = document.createElement("strong");
    questionLabel.textContent = "Leitfragen: ";
    questions.append(questionLabel, station.questions);
    card.append(title, topic, questions);
    container.append(card);
  }
}

function renderTodos() {
  const body = document.getElementById("todo-body");
  const euro = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
  let sum = 0;
  for (const todo of todos) {
    const row = document.createElement("tr");
    const cost = todo.cost === null ? "noch offen" : todo.cost > 0 ? `ca. ${euro.format(todo.cost)}` : "–";
    for (const text of [todo.when, todo.task, todo.contact, cost, todo.hours]) {
      const cell = document.createElement("td");
      cell.textContent = text;
      row.append(cell);
    }
    body.append(row);
    sum += todo.cost ?? 0;
  }
  document.getElementById("todo-sum").textContent = `ca. ${euro.format(sum)} zzgl. Bus und Unterkunft`;
}

function renderPlan() {
  const list = document.getElementById("day-plan");
  for (const entry of dayPlan) {
    const item = document.createElement("li");
    item.textContent = entry;
    list.append(item);
  }
}

function loadChecked() {
  try {
    const saved = JSON.parse(localStorage.getItem(checkStorageKey));
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    console.warn("Die Checkliste kann nicht aus dem Browser geladen werden.", error);
    return [];
  }
}

function renderChecklist() {
  const container = document.getElementById("checklist");
  const checked = new Set(loadChecked());
  checklist.forEach((text, index) => {
    const label = document.createElement("label");
    const input = document.createElement("input");
    input.type = "checkbox";
    input.checked = checked.has(index);
    input.addEventListener("change", () => {
      if (input.checked) {
        checked.add(index);
      } else {
        checked.delete(index);
      }
      try {
        localStorage.setItem(checkStorageKey, JSON.stringify([...checked]));
      } catch (error) {
        console.warn("Die Checkliste kann nicht gespeichert werden.", error);
      }
    });
    label.append(input, document.createTextNode(` ${text}`));
    container.append(label);
  });
}

function initMap() {
  if (typeof L === "undefined" || typeof addBasemapControl !== "function") {
    showStatus("Die Karte konnte nicht geladen werden. Die Liste der Stationen unten ist trotzdem nutzbar.", true);
    return;
  }
  const map = L.map("trip-map", { keyboard: true }).setView([40.78, 14.3], 9);
  addBasemapControl(map, {}, [], document.getElementById("trip-layers"));
  const bounds = [];
  for (const station of stations) {
    L.marker(station.coords, { title: station.name, alt: station.name })
      .bindPopup(`<strong>${station.name}</strong><br>${station.topic}`)
      .addTo(map);
    bounds.push(station.coords);
  }
  map.fitBounds(bounds, { padding: [20, 20] });
  showStatus(`${stations.length} Stationen auf der Karte.`);
}

renderStations();
renderTodos();
renderPlan();
renderChecklist();
initMap();
document.getElementById("print-button").addEventListener("click", () => window.print());
