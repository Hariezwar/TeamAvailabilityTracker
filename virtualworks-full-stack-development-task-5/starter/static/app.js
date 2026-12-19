async function api(method, url, body) {
  const options = { method, headers: {} };
  if (body !== undefined) {
    options.headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(body);
  }
  try {
    const res = await fetch(url, options);
    const data = await res.json().catch(() => null);
    return { ok: res.ok, status: res.status, data };
  } catch (err) {
    return { ok: false, status: 0, data: { error: "Cannot reach the server. Is it running?" } };
  }
}

function errorText(data) {
  if (data && typeof data.error === "string") return data.error;
  if (data && data.errors && typeof data.errors === "object") return Object.values(data.errors).join(" ");
  return "Something went wrong. Please try again.";
}

const grid = document.getElementById("members");
const message = document.getElementById("message");
const availableCountEl = document.getElementById("available-count");
const unavailableCountEl = document.getElementById("unavailable-count");
const totalCountEl = document.getElementById("total-count");

let members = [];

function showMessage(text, isError = false) {
  message.textContent = text;
  message.classList.toggle("error", Boolean(text && isError));
}

function getInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

function updateCount() {
  const total = members.length;
  const available = members.filter((m) => m.available).length;
  availableCountEl.textContent = String(available);
  unavailableCountEl.textContent = String(total - available);
  totalCountEl.textContent = String(total);
}

function makeCard(member) {
  const card = document.createElement("article");
  card.className = "card " + (member.available ? "on" : "off");

  const cardTop = document.createElement("div");
  cardTop.className = "card-top";

  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.setAttribute("aria-hidden", "true");
  avatar.textContent = getInitials(member.name);

  const info = document.createElement("div");
  info.className = "member-info";

  const nameEl = document.createElement("h2");
  nameEl.textContent = member.name;

  const roleEl = document.createElement("p");
  roleEl.className = "role";
  roleEl.textContent = member.role;

  info.append(nameEl, roleEl);
  cardTop.append(avatar, info);

  const statusRow = document.createElement("div");
  statusRow.className = "status-row";

  const badge = document.createElement("span");
  badge.className = "status-badge";
  badge.textContent = member.available ? "Available" : "Unavailable";

  const savingText = document.createElement("span");
  savingText.className = "saving-text";
  savingText.textContent = "Saving...";

  statusRow.append(badge, savingText);

  const toggleLabel = document.createElement("label");
  toggleLabel.className = "toggle-label";

  const labelText = document.createElement("span");
  labelText.textContent = "Availability";

  const switchWrap = document.createElement("span");
  switchWrap.className = "toggle-switch";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.setAttribute("role", "switch");
  checkbox.setAttribute("aria-label", `Toggle availability for ${member.name}`);
  checkbox.checked = member.available;

  const slider = document.createElement("span");
  slider.className = "slider";

  switchWrap.append(checkbox, slider);
  toggleLabel.append(labelText, switchWrap);

  checkbox.addEventListener("change", () => toggle(member.id, checkbox, card, badge));

  card.append(cardTop, statusRow, toggleLabel);
  return card;
}

function render() {
  grid.replaceChildren(...members.map(makeCard));
  updateCount();
}

async function toggle(id, checkbox, card, badge) {
  if (checkbox.disabled) return;

  const wanted = checkbox.checked;
  checkbox.disabled = true;
  card.classList.add("pending");
  showMessage("");

  const result = await api("PATCH", `/members/${id}`, { available: wanted });

  if (result.ok && result.data && typeof result.data.available === "boolean") {
    const saved = result.data;
    members = members.map((m) => (m.id === id ? saved : m));
    card.classList.toggle("on", saved.available);
    card.classList.toggle("off", !saved.available);
    badge.textContent = saved.available ? "Available" : "Unavailable";
    checkbox.checked = saved.available;
    updateCount();
  } else {
    checkbox.checked = !wanted;
    showMessage(errorText(result.data), true);
  }

  card.classList.remove("pending");
  checkbox.disabled = false;
}

async function loadMembers() {
  const result = await api("GET", "/members");
  if (result.ok && Array.isArray(result.data)) {
    members = result.data;
    render();
  } else {
    showMessage(errorText(result.data), true);
  }
}

loadMembers();
