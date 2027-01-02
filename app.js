import express from "express";
import fs from "node:fs/promises";
import path from "node:path";
const DATA_FILE = path.join(import.meta.dirname, "members.json");

const app = express();

app.use(express.json());

async function loadMembers() {
  try {
    const data = await fs.readFile(DATA_FILE, "utf8");
    return JSON.parse(data);
  } catch (err) {
    console.error("Error reading members.json:", err);
    return [];
  }
}

async function writeMembers(members) {
  try {
    await fs.writeFile(DATA_FILE, JSON.stringify(members, null, 2));
  } catch (err) {
    console.error("Error writing to members.json:", err);
  }
}

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/api/members", async (req, res, next) => {
  const members = await loadMembers();
  res.json(members);
});
app.get("/api/members/:id", async (req, res) => {
  const members = await loadMembers();
  const member = members.find((m) => m.id === parseInt(req.params.id));
  if (!member) {
    return res.status(404).json({ error: "Member not found" });
  }
  res.json(member);
});
//search for members by first name or last name
app.get("/api/member/search", async (req, res) => {
  const { firstName, lastName } = req.query;
  const members = await loadMembers();
  let filteredMembers = members;
  firstName &&
    (filteredMembers = filteredMembers.filter((m) =>
      m.firstName.toLowerCase().includes(firstName.toLowerCase()),
    ));
  lastName &&
    (filteredMembers = filteredMembers.filter((m) =>
      m.lastName.toLowerCase().includes(lastName.toLowerCase()),
    ));
  if (filteredMembers.length === 0) {
    return res.status(404).json({ error: "No members found" });
  }

  res.json(filteredMembers);
});

app.post("/api/member", async (req, res) => {
  const members = await loadMembers();
  const { firstName, lastName, group, phone } = req.body;
  if (!firstName || !lastName || !group || !phone) {
    return res.status(400).json({ error: "Missing required fields" });
  }
  const newMember = {
    id: members.length + 1,
    firstName,
    lastName,
    group,
    phone,
  };
  members.push(newMember);
  await writeMembers(members);
  res.status(201).json(newMember);
});

//update a member by id
app.put("/api/member/:id", async (req, res) => {
  const members = await loadMembers();
  const memberIndex = members.findIndex(
    (m) => m.id === parseInt(req.params.id),
  );
  if (memberIndex === -1) {
    return res.status(404).json({ error: "Member not found" });
  }
  const { firstName, lastName, group, phone } = req.body;
  if (!firstName || !lastName || !group || !phone) {
    return res.status(400).json({ error: "Missing required fields" });
  }
  members[memberIndex] = {
    ...members[memberIndex],
    firstName,
    lastName,
    group,
    phone,
  };
  await writeMembers(members);
  res.json(members[memberIndex]);
});

app.delete("/api/member/:id", async (req, res) => {
  const members = await loadMembers();
  const memberIndex = members.findIndex(
    (m) => m.id === parseInt(req.params.id),
  );
  if (memberIndex === -1) {
    return res.status(404).json({ error: "Member not found" });
  }
  members.splice(memberIndex, 1);
  await writeMembers(members);
  res.json({ message: "Member deleted successfully" });
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
