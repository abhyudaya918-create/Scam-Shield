// Turn CSV text into a list of rows. Commas inside "quotes" do not split a cell.
function readCSV(text) {
  const rows = [];
  let row = [], cell = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }  // "" means one quote
      else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n") { row.push(cell); rows.push(row); row = []; cell = ""; }
    else if (c !== "\r") cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows;
}

function runTests(text) {
  const [header, ...rows] = readCSV(text);
  const column = name => header.indexOf(name);
  let scams = 0, normals = 0, caught = 0, falseAlarms = 0;
  const mistakes = [];

  for (const row of rows) {
    const label = row[column("label")];
    const message = row[column("text")];
    const result = analyse(message);
    const flagged = result.level !== "Low";
    let mistake = "";

    if (label === "scam") {
      scams++;
      if (flagged) caught++;
      else mistake = "MISSED";
    } else if (label === "normal") {
      normals++;
      if (flagged) { falseAlarms++; mistake = "FALSE ALARM"; }
    }  // "unsure" rows are not counted

    if (mistake) mistakes.push(`${row[column("id")]} ${mistake} (${result.score}): ${message}`);
  }

  return [
    `Scams caught: ${caught} of ${scams}`,
    `False alarms: ${falseAlarms} of ${normals}`,
    `Precision: ${caught} of ${caught + falseAlarms} flagged messages were scams`,
    "",
    ...mistakes
  ].join("\n");
}

const output = document.getElementById("output");
fetch("../data/dev.csv")
  .then(response => {
    if (!response.ok) throw new Error("data/dev.csv was not found");
    return response.text();
  })
  .then(text => output.textContent = runTests(text))
  .catch(error => output.textContent = "Error: " + error.message);
