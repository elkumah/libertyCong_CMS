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

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
