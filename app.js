const $ = id => document.getElementById(id);
let mySkills = [], needed = ["JavaScript", "UI/UX Design", "SQL"];

function toast(msg, err) {
  const t = $("toast");
  t.textContent = msg; t.className = "toast show" + (err ? " err" : "");
  clearTimeout(t._h); t._h = setTimeout(() => (t.className = "toast"), 2600);
}
const options = (list, first) => (first ? `<option value="">${first}</option>` : "") + list.map(x => `<option>${x}</option>`).join("");
function chips(el, selected, onToggle) {
  el.innerHTML = SKILLS.map(s => `<button class="chip ${selected.includes(s) ? "on" : ""}" data-s="${s}">${s}</button>`).join("");
  el.querySelectorAll(".chip").forEach(c => (c.onclick = () => onToggle(c.dataset.s)));
}
const toggle = (arr, s) => (arr.includes(s) ? arr.filter(x => x !== s) : [...arr, s]);

function renderProfile() {
  chips($("pSkills"), mySkills, s => { mySkills = toggle(mySkills, s); renderProfile(); });
}
function saveProfile() {
  const p = { id: $("pId").value.trim(), name: $("pName").value.trim(), major: $("pMajor").value, role: $("pRole").value, skills: mySkills };
  if (!/^\d{9}$/.test(p.id)) return toast("Student ID must be 9 digits", true);
  if (p.name.length < 3) return toast("Please write your full name", true);
  if (p.skills.length < 2) return toast("Choose at least 2 skills", true);
  db.set("profile", p);
  $("pState").textContent = `Saved · ${p.skills.length} skills · looking to work as ${p.role}`;
  toast("Profile saved – now find your teammates");
}

function renderFind() {
  chips($("need"), needed, s => { needed = toggle(needed, s); renderFind(); });
  const sent = db.invites().filter(i => i.from === "me");
  $("people").innerHTML = rankStudents(needed, $("fMajor").value).map(s => {
    const invited = sent.some(i => i.to === s.id && i.status !== "cancelled");
    return `<div class="person">
      <h4>${s.name}</h4><div class="meta">${s.major} · wants to be ${s.role}</div>
      <div class="tags">${s.skills.map(k => `<span class="tag ${needed.includes(k) ? "hit" : ""}">${k}</span>`).join("")}</div>
      <div class="score"><span>${s.score}% match</span><span class="bar"><i style="width:${s.score}%"></i></span></div>
      <button class="primary" data-id="${s.id}" data-score="${s.score}" ${invited ? "disabled" : ""}>${invited ? "Invited" : "Invite to my team"}</button>
    </div>`;
  }).join("");
  $("people").querySelectorAll("button[data-id]").forEach(b => (b.onclick = () => {
    b.disabled = true;
    invite(b.dataset.id, +b.dataset.score);
    renderFind(); renderTeam();
  }));
}

function setStatus(ref, status) {
  db.saveInvites(db.invites().map(i => (i.ref === ref ? { ...i, status } : i)));
  renderTeam(); renderFind();
}
function renderTeam() {
  const me = db.profile();
  const members = teamMembers();
  $("count").textContent = members.length + 1;
  $("size").textContent = `(${members.length + 1} of ${MAX_TEAM})`;
  const card = (s, isMe) => `<div class="person ${isMe ? "me" : ""}"><h4>${s.name}${isMe ? " (me)" : ""}</h4>
    <div class="meta">${s.major} · ${s.role}</div><div class="tags">${s.skills.map(k => `<span class="tag hit">${k}</span>`).join("")}</div></div>`;
  $("members").innerHTML = (me ? card(me, true) : `<div class="person me"><h4>You</h4><div class="meta">Save your profile first</div></div>`)
    + members.map(s => card(s)).join("");

  const inv = db.invites();
  const incoming = inv.filter(i => i.to === "me" && i.status === "pending");
  $("inRows").innerHTML = incoming.length ? incoming.map(i => {
    const s = byId(i.from);
    return `<tr><td><b>${s.name}</b></td><td>${s.major}</td><td>${s.skills.join(", ")}</td>
      <td><button class="ok" data-a="${i.ref}">Accept</button><button class="danger" data-d="${i.ref}">Decline</button></td></tr>`;
  }).join("") : `<tr><td colspan="4" class="muted">No new invitations.</td></tr>`;

  const outgoing = inv.filter(i => i.from === "me");
  $("emptyOut").style.display = outgoing.length ? "none" : "block";
  $("outRows").innerHTML = outgoing.map(i => `<tr><td>${i.ref}</td><td>${byId(i.to).name}</td><td>${i.score}%</td>
    <td><span class="st ${i.status}">${i.status}</span></td>
    <td>${i.status === "pending" ? `<button class="danger" data-c="${i.ref}">Cancel</button>` : ""}</td></tr>`).join("");

  document.querySelectorAll("[data-a]").forEach(b => (b.onclick = () => {
    if (members.length + 1 >= MAX_TEAM) return toast(`Your team is full (${MAX_TEAM} members)`, true);
    setStatus(b.dataset.a, "accepted"); toast("Welcome to the team!");
  }));
  document.querySelectorAll("[data-d]").forEach(b => (b.onclick = () => setStatus(b.dataset.d, "declined")));
  document.querySelectorAll("[data-c]").forEach(b => (b.onclick = () => setStatus(b.dataset.c, "cancelled")));
}

$("pMajor").innerHTML = options(MAJORS);
$("pRole").innerHTML = options(ROLES);
$("fMajor").innerHTML = options(MAJORS, "All majors");
const saved = db.profile();
if (saved) {
  $("pId").value = saved.id; $("pName").value = saved.name; $("pMajor").value = saved.major; $("pRole").value = saved.role;
  mySkills = saved.skills; $("pState").textContent = `Saved · ${saved.skills.length} skills · looking to work as ${saved.role}`;
}
$("saveProfile").onclick = saveProfile;
$("fMajor").onchange = renderFind;
document.querySelectorAll(".tab").forEach(t => (t.onclick = () => {
  document.querySelectorAll(".tab").forEach(x => x.classList.toggle("active", x === t));
  document.querySelectorAll(".view").forEach(v => v.classList.toggle("active", v.id === t.dataset.view));
  if (t.dataset.view === "find") renderFind();
  if (t.dataset.view === "team") renderTeam();
}));
renderProfile(); renderFind(); renderTeam();
// Feature 1 (profile), Feature 3 (my team) and start-up
const $ = id => document.getElementById(id);
let mySkills = [], needed = ["JavaScript", "UI/UX Design", "SQL"];

function toast(msg, err) {
  const t = $("toast");
  t.textContent = msg; t.className = "toast show" + (err ? " err" : "");
  clearTimeout(t._h); t._h = setTimeout(() => (t.className = "toast"), 2600);
}
const options = (list, first) => (first ? `<option value="">${first}</option>` : "") + list.map(x => `<option>${x}</option>`).join("");
function chips(el, selected, onToggle) {
  el.innerHTML = SKILLS.map(s => `<button class="chip ${selected.includes(s) ? "on" : ""}" data-s="${s}">${s}</button>`).join("");
  el.querySelectorAll(".chip").forEach(c => (c.onclick = () => onToggle(c.dataset.s)));
}
const toggle = (arr, s) => (arr.includes(s) ? arr.filter(x => x !== s) : [...arr, s]);

// ---------- Feature 1: my profile ----------
function renderProfile() {
  chips($("pSkills"), mySkills, s => { mySkills = toggle(mySkills, s); renderProfile(); });
}
function saveProfile() {
  const p = { id: $("pId").value.trim(), name: $("pName").value.trim(), major: $("pMajor").value, role: $("pRole").value, skills: mySkills };
  if (!/^\d{9}$/.test(p.id)) return toast("Student ID must be 9 digits", true);
  if (p.name.length < 3) return toast("Please write your full name", true);
  if (p.skills.length < 2) return toast("Choose at least 2 skills", true);
  db.set("profile", p);
  $("pState").textContent = `Saved · ${p.skills.length} skills · looking to work as ${p.role}`;
  toast("Profile saved – now find your teammates");
}

// ---------- Feature 2: find teammates (uses match.js) ----------
function renderFind() {
  chips($("need"), needed, s => { needed = toggle(needed, s); renderFind(); });
  const sent = db.invites().filter(i => i.from === "me");
  $("people").innerHTML = rankStudents(needed, $("fMajor").value).map(s => {
    const invited = sent.some(i => i.to === s.id && i.status !== "cancelled");
    return `<div class="person">
      <h4>${s.name}</h4><div class="meta">${s.major} · wants to be ${s.role}</div>
      <div class="tags">${s.skills.map(k => `<span class="tag ${needed.includes(k) ? "hit" : ""}">${k}</span>`).join("")}</div>
      <div class="score"><span>${s.score}% match</span><span class="bar"><i style="width:${s.score}%"></i></span></div>
      <button class="primary" data-id="${s.id}" data-score="${s.score}" ${invited ? "disabled" : ""}>${invited ? "Invited" : "Invite to my team"}</button>
    </div>`;
  }).join("");
  $("people").querySelectorAll("button[data-id]").forEach(b => (b.onclick = () => {
    b.disabled = true;                      // stops a double click from sending two invitations
    invite(b.dataset.id, +b.dataset.score);
    renderFind(); renderTeam();
  }));
}

// ---------- Feature 3: my team & invitations ----------
function setStatus(ref, status) {
  db.saveInvites(db.invites().map(i => (i.ref === ref ? { ...i, status } : i)));
  renderTeam(); renderFind();
}
function renderTeam() {
  const me = db.profile();
  const members = teamMembers();
  $("count").textContent = members.length + 1;
  $("size").textContent = `(${members.length + 1} of ${MAX_TEAM})`;
  const card = (s, isMe) => `<div class="person ${isMe ? "me" : ""}"><h4>${s.name}${isMe ? " (me)" : ""}</h4>
    <div class="meta">${s.major} · ${s.role}</div><div class="tags">${s.skills.map(k => `<span class="tag hit">${k}</span>`).join("")}</div></div>`;
  $("members").innerHTML = (me ? card(me, true) : `<div class="person me"><h4>You</h4><div class="meta">Save your profile first</div></div>`)
    + members.map(s => card(s)).join("");

  const inv = db.invites();
  const incoming = inv.filter(i => i.to === "me" && i.status === "pending");
  $("inRows").innerHTML = incoming.length ? incoming.map(i => {
    const s = byId(i.from);
    return `<tr><td><b>${s.name}</b></td><td>${s.major}</td><td>${s.skills.join(", ")}</td>
      <td><button class="ok" data-a="${i.ref}">Accept</button><button class="danger" data-d="${i.ref}">Decline</button></td></tr>`;
  }).join("") : `<tr><td colspan="4" class="muted">No new invitations.</td></tr>`;

  const outgoing = inv.filter(i => i.from === "me");
  $("emptyOut").style.display = outgoing.length ? "none" : "block";
  $("outRows").innerHTML = outgoing.map(i => `<tr><td>${i.ref}</td><td>${byId(i.to).name}</td><td>${i.score}%</td>
    <td><span class="st ${i.status}">${i.status}</span></td>
    <td>${i.status === "pending" ? `<button class="danger" data-c="${i.ref}">Cancel</button>` : ""}</td></tr>`).join("");

  document.querySelectorAll("[data-a]").forEach(b => (b.onclick = () => {
    if (members.length + 1 >= MAX_TEAM) return toast(`Your team is full (${MAX_TEAM} members)`, true);
    setStatus(b.dataset.a, "accepted"); toast("Welcome to the team!");
  }));
  document.querySelectorAll("[data-d]").forEach(b => (b.onclick = () => setStatus(b.dataset.d, "declined")));
  document.querySelectorAll("[data-c]").forEach(b => (b.onclick = () => setStatus(b.dataset.c, "cancelled")));
}

// ---------- start-up ----------
$("pMajor").innerHTML = options(MAJORS);
$("pRole").innerHTML = options(ROLES);
$("fMajor").innerHTML = options(MAJORS, "All majors");
const saved = db.profile();
if (saved) {
  $("pId").value = saved.id; $("pName").value = saved.name; $("pMajor").value = saved.major; $("pRole").value = saved.role;
  mySkills = saved.skills; $("pState").textContent = `Saved · ${saved.skills.length} skills · looking to work as ${saved.role}`;
}
$("saveProfile").onclick = saveProfile;
$("fMajor").onchange = renderFind;
document.querySelectorAll(".tab").forEach(t => (t.onclick = () => {
  document.querySelectorAll(".tab").forEach(x => x.classList.toggle("active", x === t));
  document.querySelectorAll(".view").forEach(v => v.classList.toggle("active", v.id === t.dataset.view));
  if (t.dataset.view === "find") renderFind();
  if (t.dataset.view === "team") renderTeam();
}));
renderProfile(); renderFind(); renderTeam();
