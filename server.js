const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());

const FILE = "./notes.json";
const readNotes = () => {
  if (!fs.existsSync(FILE)) fs.writeFileSync(FILE, "[]");
  return JSON.parse(fs.readFileSync(FILE));
};
const writeNotes = (data) => {
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
};
app.get("/api/notes", (req, res) => {
  res.json(readNotes());
});
app.post("/api/notes", (req, res) => {
  const notes = readNotes();
  const newNote = {
    id: Date.now(),
    ...req.body,
    date: new Date()
  };
  notes.unshift(newNote);
  writeNotes(notes);
  res.json(newNote);
});
app.delete("/api/notes/:id", (req, res) => {
  const notes = readNotes().filter(n => n.id != req.params.id);
  writeNotes(notes);
  res.json({ message: "Deleted" });
});
app.listen(5000, () => console.log("Server running on port 5000"));
