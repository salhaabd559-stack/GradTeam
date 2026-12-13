const SKILLS = ["HTML/CSS", "JavaScript", "Python", "Java", "SQL", "UI/UX Design", "Mobile Apps", "AI / ML", "Networking", "Cyber Security", "Testing", "Project Management"];
const MAJORS = ["Computer Science", "Information Systems", "Software Engineering", "Cyber Security", "Artificial Intelligence"];
const ROLES = ["Project Manager", "Developer", "Designer", "Data / AI", "Tester"];
const MAX_TEAM = 5;

const STUDENTS = [
  { id: "444101201", name: "Shahad Al-Harbi", major: "Computer Science", role: "Developer", skills: ["JavaScript", "HTML/CSS", "SQL"] },
  { id: "444101202", name: "Lama Al-Ghamdi", major: "Software Engineering", role: "Designer", skills: ["UI/UX Design", "HTML/CSS", "Mobile Apps"] },
  { id: "444101203", name: "Raghad Al-Otaibi", major: "Artificial Intelligence", role: "Data / AI", skills: ["Python", "AI / ML", "SQL"] },
  { id: "444101204", name: "Noura Al-Qahtani", major: "Information Systems", role: "Project Manager", skills: ["Project Management", "SQL", "Testing"] },
  { id: "444101205", name: "Maha Al-Zahrani", major: "Cyber Security", role: "Developer", skills: ["Networking", "Cyber Security", "Python"] },
  { id: "444101206", name: "Reem Al-Shehri", major: "Computer Science", role: "Developer", skills: ["Java", "Mobile Apps", "SQL"] },
  { id: "444101207", name: "Dana Al-Malki", major: "Software Engineering", role: "Tester", skills: ["Testing", "JavaScript", "Java"] },
  { id: "444101208", name: "Joud Al-Subaie", major: "Artificial Intelligence", role: "Data / AI", skills: ["Python", "AI / ML", "JavaScript"] },
  { id: "444101209", name: "Hessa Al-Dossari", major: "Information Systems", role: "Designer", skills: ["UI/UX Design", "Project Management"] },
  { id: "444101210", name: "Atheer Al-Juhani", major: "Computer Science", role: "Developer", skills: ["JavaScript", "Python", "HTML/CSS", "SQL"] },
  { id: "444101211", name: "Wejdan Al-Mutairi", major: "Cyber Security", role: "Tester", skills: ["Cyber Security", "Testing", "Networking"] },
  { id: "444101212", name: "Ghada Al-Anazi", major: "Software Engineering", role: "Developer", skills: ["Java", "SQL", "Testing"] },
];
const byId = id => STUDENTS.find(s => s.id === id);

const db = {
  get(key, def) { return JSON.parse(localStorage.getItem("gradteam." + key) || JSON.stringify(def)); },
  set(key, v) { localStorage.setItem("gradteam." + key, JSON.stringify(v)); },
  profile() { return this.get("profile", null); },
  invites() { return this.get("invites", []); },
  saveInvites(list) { this.set("invites", list); },
};

if (!localStorage.getItem("gradteam.invites")) {
  db.saveInvites([
    { ref: "GT-1001", from: "444101204", to: "me", status: "pending" },
    { ref: "GT-1002", from: "444101202", to: "me", status: "pending" },
  ]);
}
const newRef = () => "GT-" + Math.floor(1000 + Math.random() * 9000);
// Data layer: skills, majors, students and invitations (saved in LocalStorage)
const SKILLS = ["HTML/CSS", "JavaScript", "Python", "Java", "SQL", "UI/UX Design", "Mobile Apps", "AI / ML", "Networking", "Cyber Security", "Testing", "Project Management"];
const MAJORS = ["Computer Science", "Information Systems", "Software Engineering", "Cyber Security", "Artificial Intelligence"];
const ROLES = ["Project Manager", "Developer", "Designer", "Data / AI", "Tester"];
const MAX_TEAM = 5;

const STUDENTS = [
  { id: "444101201", name: "Shahad Al-Harbi", major: "Computer Science", role: "Developer", skills: ["JavaScript", "HTML/CSS", "SQL"] },
  { id: "444101202", name: "Lama Al-Ghamdi", major: "Software Engineering", role: "Designer", skills: ["UI/UX Design", "HTML/CSS", "Mobile Apps"] },
  { id: "444101203", name: "Raghad Al-Otaibi", major: "Artificial Intelligence", role: "Data / AI", skills: ["Python", "AI / ML", "SQL"] },
  { id: "444101204", name: "Noura Al-Qahtani", major: "Information Systems", role: "Project Manager", skills: ["Project Management", "SQL", "Testing"] },
  { id: "444101205", name: "Maha Al-Zahrani", major: "Cyber Security", role: "Developer", skills: ["Networking", "Cyber Security", "Python"] },
  { id: "444101206", name: "Reem Al-Shehri", major: "Computer Science", role: "Developer", skills: ["Java", "Mobile Apps", "SQL"] },
  { id: "444101207", name: "Dana Al-Malki", major: "Software Engineering", role: "Tester", skills: ["Testing", "JavaScript", "Java"] },
  { id: "444101208", name: "Joud Al-Subaie", major: "Artificial Intelligence", role: "Data / AI", skills: ["Python", "AI / ML", "JavaScript"] },
  { id: "444101209", name: "Hessa Al-Dossari", major: "Information Systems", role: "Designer", skills: ["UI/UX Design", "Project Management"] },
  { id: "444101210", name: "Atheer Al-Juhani", major: "Computer Science", role: "Developer", skills: ["JavaScript", "Python", "HTML/CSS", "SQL"] },
  { id: "444101211", name: "Wejdan Al-Mutairi", major: "Cyber Security", role: "Tester", skills: ["Cyber Security", "Testing", "Networking"] },
  { id: "444101212", name: "Ghada Al-Anazi", major: "Software Engineering", role: "Developer", skills: ["Java", "SQL", "Testing"] },
];
const byId = id => STUDENTS.find(s => s.id === id);

const db = {
  get(key, def) { return JSON.parse(localStorage.getItem("gradteam." + key) || JSON.stringify(def)); },
  set(key, v) { localStorage.setItem("gradteam." + key, JSON.stringify(v)); },
  profile() { return this.get("profile", null); },
  invites() { return this.get("invites", []); },
  saveInvites(list) { this.set("invites", list); },
};

// first visit: two students already invited me, so "My Team" has something to show
if (!localStorage.getItem("gradteam.invites")) {
  db.saveInvites([
    { ref: "GT-1001", from: "444101204", to: "me", status: "pending" },
    { ref: "GT-1002", from: "444101202", to: "me", status: "pending" },
  ]);
}
const newRef = () => "GT-" + Math.floor(1000 + Math.random() * 9000);
