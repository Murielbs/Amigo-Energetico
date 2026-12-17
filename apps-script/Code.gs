// O pareamento fica no PropertiesService, e cada chamada devolve apenas
// o resultado da pessoa solicitante. Nunca envie o mapa completo ao navegador.
const PARTICIPANTS = [
  "Muriel Bezerra",
  "Nicolly",
  "Daniela Branco",
  "Aline Nanes",
  "Júlia Alencar",
  "Camila MELO",
  "Russane",
  "Larissa Lima",
  "Tati",
  "Anne",
  "Ivson",
  "Katia",
  "Marcela",
  "Rebeca",
];
const ASSIGNMENTS_KEY = "secret_draw_assignments_v1";

function doPost(event) {
  const action = String(event && event.parameter ? event.parameter.action : "");
  if (action !== "draw") {
    return jsonResponse({ ok: false, code: "invalid_action" });
  }

  const submittedName = normalizeName(event.parameter.name);
  const participant = PARTICIPANTS.find(
    (name) => normalizeName(name).toLocaleLowerCase("pt-BR") === submittedName.toLocaleLowerCase("pt-BR"),
  );
  if (!participant) {
    return jsonResponse({ ok: false, code: "unknown_participant" });
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const properties = PropertiesService.getScriptProperties();
    let assignments = readAssignments_(properties);
    if (!assignments) {
      assignments = createAssignments_();
      properties.setProperty(ASSIGNMENTS_KEY, JSON.stringify(assignments));
    }

    // Repeated requests for the same participant return the original result.
    return jsonResponse({ ok: true, recipient: assignments[participant] });
  } catch (error) {
    console.error(error);
    return jsonResponse({ ok: false, code: "server_error" });
  } finally {
    lock.releaseLock();
  }
}

function createAssignments_() {
  if (PARTICIPANTS.length < 2) throw new Error("At least two participants are required.");
  const recipients = PARTICIPANTS.slice();

  // Fisher-Yates with rejection guarantees a one-to-one derangement.
  for (let attempt = 0; attempt < 10000; attempt += 1) {
    for (let index = recipients.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [recipients[index], recipients[swapIndex]] = [recipients[swapIndex], recipients[index]];
    }
    if (recipients.every((recipient, index) => recipient !== PARTICIPANTS[index])) {
      return Object.fromEntries(PARTICIPANTS.map((person, index) => [person, recipients[index]]));
    }
  }
  throw new Error("Could not create a valid draw.");
}

function readAssignments_(properties) {
  const saved = properties.getProperty(ASSIGNMENTS_KEY);
  if (!saved) return null;
  const assignments = JSON.parse(saved);
  const recipients = Object.values(assignments);
  const valid = PARTICIPANTS.every((person) => assignments[person] && assignments[person] !== person)
    && recipients.length === PARTICIPANTS.length
    && new Set(recipients).size === PARTICIPANTS.length
    && recipients.every((name) => PARTICIPANTS.includes(name));
  if (!valid) throw new Error("Saved draw is invalid.");
  return assignments;
}

function normalizeName(value) {
  return String(value || "").trim().replace(/\s+/g, " ");
}

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
