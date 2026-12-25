const express = require("express");

const app = express();
const PORT = 3001;

app.use(express.json());

let students = [
  { id: 1, name: "Abel Tesfaye", age: 20, department: "Software Engineering" },
  { id: 2, name: "Hana Bekele", age: 21, department: "Computer Science" },
];

let nextId = 3;

app.get("/", (req, res) => {
  res.status(200).json({ message: "Student API is running" });
});

// Get all students
app.get("/students", (req, res) => {
  res.status(200).json(students);
});

// Get one student
app.get("/students/:id", (req, res) => {
  const student = students.find((s) => s.id === Number(req.params.id));

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  res.status(200).json(student);
});

// Create a student
app.post("/students", (req, res) => {
  const { name, age, department } = req.body || {};

  if (!name || !age || !department) {
    return res
      .status(400)
      .json({ message: "Name, age and department are required" });
  }

  const student = { id: nextId++, name, age, department };
  students.push(student);
  res.status(201).json(student);
});

// Update a student
app.put("/students/:id", (req, res) => {
  const student = students.find((s) => s.id === Number(req.params.id));

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  const { name, age, department } = req.body || {};

  if (!name || !age || !department) {
    return res
      .status(400)
      .json({ message: "Name, age and department are required" });
  }

  student.name = name;
  student.age = age;
  student.department = department;

  res.status(200).json(student);
});
// Delete a student
app.delete("/students/:id", (req, res) => {
  const index = students.findIndex((s) => s.id === Number(req.params.id));

  if (index === -1) {
    return res.status(404).json({ message: "Student not found" });
  }

  const deleted = students.splice(index, 1)[0];
  res.status(200).json({ message: "Student deleted", student: deleted });
});

// Unknown routes
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Errors
app.use((err, req, res, next) => {
  const status = err.status || 500;
  const message =
    status === 500 ? "Internal server error" : "Invalid request body";
  res.status(status).json({ message });
});
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
