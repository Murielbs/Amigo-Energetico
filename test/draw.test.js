import assert from "node:assert/strict";
import test from "node:test";
import { createAssignments } from "../src/draw.js";
import participants from "../src/participants.js";

function checkDraw(names, assignments) {
  const recipients = Object.values(assignments);
  assert.equal(recipients.length, names.length);
  assert.equal(new Set(recipients).size, names.length);
  assert.ok(recipients.every((name) => names.includes(name)));
  assert.ok(names.every((name) => Object.hasOwn(assignments, name) && assignments[name] !== name));
}

test("a lista confirmada mantém os mesmos resultados em acessos independentes", () => {
  const first = createAssignments([...participants]);
  const second = createAssignments([...participants]);
  checkDraw(participants, first);
  assert.ok(participants.every((name) => first[name] === second[name]));
});

for (const size of [2, 3, 14, 51]) {
  test(`grupo de ${size} pessoas não tem repetições nem auto-sorteio`, () => {
    const names = Array.from({ length: size }, (_, index) => `Pessoa ${index}`);
    checkDraw(names, createAssignments(names));
  });
}

test("remove espaços nas pontas e ignora entradas vazias", () => {
  checkDraw(["Ana", "Bia", "Caio"], createAssignments([" Ana ", "Bia", "", "  ", "Caio "]));
});

test("rejeita listas com menos de duas pessoas ou nomes repetidos", () => {
  assert.throws(() => createAssignments([]), /pelo menos duas pessoas/);
  assert.throws(() => createAssignments(["Ana", "  "]), /pelo menos duas pessoas/);
  assert.throws(() => createAssignments(["João", "Bia", " JOÃO "]), /nomes repetidos/);
});
