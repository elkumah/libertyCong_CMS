import express from "express";
const app = express();

const members = [
  {
    id: 1,
    firstName: "John",
    lastName: "Doe",
    group: "Youth",
    phone: "123-456-7890",
  },
  {
    id: 2,
    firstName: "Jane",
    lastName: "Smith",
    group: "Adult",
    phone: "987-654-3210",
  },
  {
    id: 3,
    firstName: "Bob",
    lastName: "Johnson",
    group: "Senior",
    phone: "555-123-4567",
  },
];
app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/api/members", (req, res) => {
  res.json(members);
});
app.get("/api/members/:id", (req, res) => {
  const member = members.find((m) => m.id === parseInt(req.params.id));
  if (!member) {
    return res.status(404).json({ error: "Member not found" });
  }
  res.json(member);
});
//search for members by first name or last name
app.get("/api/member/search", (req, res) => {
  const { firstName, lastName } = req.query;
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

app.post("/api/members", (req, res) => {
  console.log(req.body);
  //   const newMember = {
  //     id: members.length + 1,
  //     firstName: req.body.firstName,
  //     lastName: req.body.lastName,
  //     group: req.body.group,
  //     phone: req.body.phone,
  //   };
  //   members.push(newMember);
  //   res.status(201).json(newMember);
});
app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
