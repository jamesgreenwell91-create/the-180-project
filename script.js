const dailyItems = [
  "Shake #1",
  "Shake #2",
  "Shake #3",
  "Protein meal",
  "100 oz water",
  "Workout or long walk",
  "No cheat meals",
  "7+ hours sleep"
];

const victories = [
  "Under 220",
  "Under 210",
  "Under 200",
  "Under 190",
  "Under 180",
  "Complete 90 days",
  "Finish a 5-mile hike",
  "Finish a 10-mile hike",
  "One full week consistent",
  "One full month consistent"
];

function todayKey(name) {
  return `${new Date().toISOString().slice(0,10)}-${name}`;
}

function showTab(tabName, button) {
  document.querySelectorAll(".tab-content").forEach(t => t.classList.remove("active"));
  document.querySelectorAll(".tabs button").forEach(b => b.classList.remove("active"));
  document.getElementById(tabName).classList.add("active");
  button.classList.add("active");
}

function renderDaily() {
  const area = document.getElementById("dailyChecklist");
  area.innerHTML = "";
  dailyItems.forEach((item, i) => {
    const id = `daily-${i}`;
    const checked = localStorage.getItem(todayKey(id)) === "true";
    area.innerHTML += `
      <label class="check">
        <input type="checkbox" ${checked ? "checked" : ""} onchange="localStorage.setItem(todayKey('${id}'), this.checked)">
        <span>${item}</span>
      </label>`;
  });
}

function renderVictories() {
  const area = document.getElementById("victoryBoard");
  area.innerHTML = "";
  victories.forEach((item, i) => {
    const id = `victory-${i}`;
    const checked = localStorage.getItem(id) === "true";
    area.innerHTML += `
      <label class="check">
        <input type="checkbox" ${checked ? "checked" : ""} onchange="localStorage.setItem('${id}', this.checked)">
        <span>${item}</span>
      </label>`;
  });
}

function resetToday() {
  dailyItems.forEach((_, i) => localStorage.removeItem(todayKey(`daily-${i}`)));
  renderDaily();
}

function saveWeight() {
  const weight = document.getElementById("weightInput").value;
  if (!weight) return;
  const date = new Date().toISOString().slice(0,10);
  localStorage.setItem("currentWeight", weight);
  localStorage.setItem(`weight-${date}`, weight);
  document.getElementById("weightStatus").textContent = `Saved ${weight} lbs for today.`;
}

function saveGoals() {
  ["fitnessGoal","moneyGoal","schoolGoal","businessGoal"].forEach(id => {
    localStorage.setItem(id, document.getElementById(id).value);
  });
  alert("Goals saved.");
}

function saveJournal() {
  const date = new Date().toISOString().slice(0,10);
  const text = document.getElementById("journalEntry").value;
  localStorage.setItem(`journal-${date}`, text);
  document.getElementById("recentEntry").textContent = text;
  alert("Journal saved.");
}

document.addEventListener("DOMContentLoaded", () => {
  renderDaily();
  renderVictories();

  document.getElementById("weightInput").value = localStorage.getItem("currentWeight") || "";
  if (localStorage.getItem("currentWeight")) {
    document.getElementById("weightStatus").textContent = `Last saved: ${localStorage.getItem("currentWeight")} lbs.`;
  }

  ["fitnessGoal","moneyGoal","schoolGoal","businessGoal"].forEach(id => {
    document.getElementById(id).value = localStorage.getItem(id) || "";
  });

  const date = new Date().toISOString().slice(0,10);
  const entry = localStorage.getItem(`journal-${date}`) || "";
  document.getElementById("journalEntry").value = entry;
  document.getElementById("recentEntry").textContent = entry || "No journal entry saved yet today.";
});
