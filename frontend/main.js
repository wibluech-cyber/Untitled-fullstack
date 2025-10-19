import { Actor, HttpAgent } from "@dfinity/agent";
import { idlFactory, canisterId } from "./declarations/reminder_app";

const agent = new HttpAgent();
const reminderApp = Actor.createActor(idlFactory, {
  agent,
  canisterId,
});

const form = document.getElementById("activityForm");
const nameInput = document.getElementById("name");
const typeSelect = document.getElementById("type");
const timeInput = document.getElementById("time");
const otherTextInput = document.getElementById("otherText");
const activityList = document.getElementById("activityList");

// Tampilkan input "Other"
typeSelect.addEventListener("change", () => {
  if (typeSelect.value === "Other") {
    otherTextInput.style.display = "inline";
  } else {
    otherTextInput.style.display = "none";
  }
});

// Tambah kegiatan
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = nameInput.value;
  const kind = getActivityType(typeSelect.value);
  const datetime = new Date(timeInput.value);
  const timeNano = BigInt(datetime.getTime()) * 1_000_000n;

  const id = await reminderApp.addActivity(name, kind, timeNano);
  alert(`Activity added with ID: ${id}`);
  form.reset();
  fetchActivities();
});

function getActivityType(type) {
  switch (type) {
    case "Meeting":
      return { Meeting: null };
    case "Exercise":
      return { Exercise: null };
    case "Study":
      return { Study: null };
    case "Other":
      return { Other: otherTextInput.value || "Other" };
  }
}

// Tampilkan semua kegiatan
async function fetchActivities() {
  const activities = await reminderApp.getActivities();
  activityList.innerHTML = "";

  activities.forEach((activity) => {
    const li = document.createElement("li");
    const kind = Object.keys(activity.kind)[0];
    const date = new Date(Number(activity.time) / 1_000_000);

    li.textContent = `${activity.name} [${kind}] - ${date.toLocaleString()} ${
      activity.notified ? "🔔 (Notified)" : ""
    }`;

    activityList.appendChild(li);
  });
}

// Refresh otomatis
setInterval(fetchActivities, 5000);
fetchActivities();
