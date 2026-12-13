function matchScore(student, needed) {
  if (!needed.length) return 0;
  const hits = needed.filter(s => student.skills.includes(s)).length;
  return Math.round((hits / needed.length) * 100);
}

function rankStudents(needed, major) {
  return STUDENTS
    .filter(s => !major || s.major === major)
    .map(s => ({ ...s, score: matchScore(s, needed) }))
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
}

function teamMembers() {
  const ids = db.invites().filter(i => i.status === "accepted").map(i => (i.to === "me" ? i.from : i.to));
  return [...new Set(ids)].map(byId);
}

function invite(studentId, score) {
  const me = db.profile();
  const list = db.invites();
  if (!me) return toast("Please save your profile first", true);
  if (studentId === me.id) return toast("You cannot invite yourself", true);
  if (teamMembers().some(m => m.id === studentId)) return toast("She is already in your team", true);
  if (list.some(i => i.to === studentId && i.status === "pending")) return toast("You already invited her", true);
  const pending = list.filter(i => i.to !== "me" && i.status === "pending").length;
  if (1 + teamMembers().length + pending >= MAX_TEAM) return toast(`A team can have at most ${MAX_TEAM} members`, true);
  const ref = newRef();
  list.push({ ref, from: "me", to: studentId, score, status: "pending" });
  db.saveInvites(list);
  toast(`Invitation ${ref} sent to ${byId(studentId).name}`);
}
// Feature 2: matching students to the skills a project needs, and the invitation rules
function matchScore(student, needed) {
  if (!needed.length) return 0;
  const hits = needed.filter(s => student.skills.includes(s)).length;
  return Math.round((hits / needed.length) * 100);
}

function rankStudents(needed, major) {
  return STUDENTS
    .filter(s => !major || s.major === major)
    .map(s => ({ ...s, score: matchScore(s, needed) }))
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
}

// members = me + people who accepted my invitations + people whose invitations I accepted
function teamMembers() {
  const ids = db.invites().filter(i => i.status === "accepted").map(i => (i.to === "me" ? i.from : i.to));
  return [...new Set(ids)].map(byId);
}

function invite(studentId, score) {
  const me = db.profile();
  const list = db.invites();
  if (!me) return toast("Please save your profile first", true);
  if (studentId === me.id) return toast("You cannot invite yourself", true);
  if (teamMembers().some(m => m.id === studentId)) return toast("She is already in your team", true);
  if (list.some(i => i.to === studentId && i.status === "pending")) return toast("You already invited her", true);
  const pending = list.filter(i => i.to !== "me" && i.status === "pending").length;
  if (1 + teamMembers().length + pending >= MAX_TEAM) return toast(`A team can have at most ${MAX_TEAM} members`, true);
  const ref = newRef();
  list.push({ ref, from: "me", to: studentId, score, status: "pending" });
  db.saveInvites(list);
  toast(`Invitation ${ref} sent to ${byId(studentId).name}`);
}
