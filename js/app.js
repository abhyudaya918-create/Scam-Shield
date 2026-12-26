const box = document.getElementById("message");
const result = document.getElementById("result");

const colours = { Low: "#4ade80", Medium: "#fbbf24", High: "#f87171" };
const advice = {
  Low: "Few warning signs were found. Still check with the sender if you are unsure.",
  Medium: "Be careful. Check with the company or person using a number you already trust.",
  High: "Do not click links, pay or share any code. If you lost money, call 1930 (India cyber fraud helpline)."
};
const examples = [
  "Your account will be blocked today. Update your KYC at [link]",
  "Your order is out for delivery today.",
  "Please confirm your contact details at [link]"
];
let next = 0;

function showResult() {
  if (box.value.trim() === "") {
    box.placeholder = "Paste or type a message here first.";
    box.focus();
    return;
  }
  const { score, level, reasons } = analyse(box.value);
  document.getElementById("score").textContent = score;
  document.getElementById("level").textContent = level + " risk";
  document.getElementById("advice").textContent = advice[level];
  result.style.setProperty("--score", score);
  result.style.setProperty("--level", colours[level]);

  const list = document.getElementById("reasons");
  list.replaceChildren();  // remove the old reasons
  for (const reason of reasons) {
    const item = document.createElement("li");
    item.textContent = reason;
    list.append(item);
  }
  result.hidden = false;
  result.scrollIntoView({ block: "nearest" });
}

document.getElementById("analyse").addEventListener("click", showResult);
document.getElementById("example").addEventListener("click", () => {
  box.value = examples[next];
  next = (next + 1) % examples.length;  // go round the three examples
  result.hidden = true;  // wait for the Analyse button
});
// Hide an old result when the message changes
box.addEventListener("input", () => result.hidden = true);
