// Power Gym · [Your name] · [Enrollment number]
let members = [
  { name: "Aziza", age: 19, visits: 12 },
  { name: "Bobur", age: 22, visits: 30 },
  { name: "Dilnoza", age: 20, visits: 5 },
  { name: "Jasur", age: 25, visits: 18 },
  { name: "Malika", age: 18, visits: 0 }
];

// Find a member, ignoring case and surrounding spaces.
function findItem(name) {
  const wanted = name.trim().toLowerCase();
  for (const member of members) {
    if (member.name.trim().toLowerCase() === wanted) return member;
  }
  return null;
}

// Check the name, age and visit count before adding a member.
function isNewOk(name, age, visits) {
  return typeof name === "string" && name.trim() !== ""
    && (age % 1 === 0) && age >= 14 && age <= 80
    && (visits % 1 === 0) && visits >= 0;
}

// Turn a visit count into the status shown in the register.
function statusOf(item) {
  if (item.visits === 0) return "Never came";
  if (item.visits <= 10) return "Rare";
  return "Active";
}

// Choose the table colour for each status word.
function classOf(word) {
  switch (word) {
    case "Never came": return "red";
    case "Rare": return "amber";
    case "Active": return "green";
    default: return "";
  }
}

// Accept one to seven visits at a time.
function canDo(item, count) {
  return (count % 1 === 0) && count >= 1 && count <= 7 && item !== null;
}

// Add the visits and return a receipt for this check-in.
function doAction(item, count) {
  item.visits += count;
  return `${item.name} now has ${item.visits} visits.`;
}

// Total the visits and keep the first member with the highest count.
function reportLines() {
  let total = 0;
  let leader = null;
  for (const member of members) {
    total += member.visits;
    if (leader === null || member.visits > leader.visits) leader = member;
  }
  let top = "—";
  if (leader !== null) {
    top = `${leader.name} (${leader.visits} visits)`;
  }
  return [`Members: ${members.length}`, `Visits in total: ${total}`, `Most active: ${top}`];
}

// Compute a fixed monthly payment, including interest-free loans.
function instalment(amount, yearlyRate, months) {
  if (yearlyRate === 0) return amount / months;
  const rate = yearlyRate / 12 / 100;
  const growth = (1 + rate) ** months;
  return amount * rate * growth / (growth - 1);
}

// ---- tests: they run only in Node, where there is no page ----
if (typeof document === "undefined") {
  console.log(reportLines().join(" | "));
  console.log(members.map((m) => statusOf(m)).join(", "));
  console.log(members.map((m) => classOf(statusOf(m))).join(", "));
  console.log(findItem("  BOBUR ").age, findItem("Sardor"));
  console.log(isNewOk("Sardor", 21, 3), isNewOk("", 21, 3));
  console.log(isNewOk("Kid", 13, 0));
  let x = findItem("Bobur");
  console.log(canDo(x, 2), canDo(x, 8), canDo(x, 0));
  console.log(doAction(x, 2));
  console.log(reportLines().join(" | "));
  console.log(Math.round(instalment(10000000, 24, 12)));
  console.log(instalment(12000000, 0, 12));
}
