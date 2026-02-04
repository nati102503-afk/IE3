import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";

import {
  findAllUsers,
  findUsersByName,
  findUsersByJob,
  findUsersByNameAndJob,
  findUserById,
  createUser,
  deleteUserById,
} from "./services/user-service.js";

dotenv.config();

const { MONGO_CONNECTION_STRING } = process.env;

mongoose.set("debug", true);
mongoose
  .connect(MONGO_CONNECTION_STRING + "users")
  .catch((error) => console.log(error));

const app = express();
const port = 8000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello World!");
});

// GET /users (supports name, job, or both)
app.get("/users", (req, res) => {
  const { name, job } = req.query;

  if (name && job) {
    findUsersByNameAndJob(name, job)
      .then((users) => res.json(users))
      .catch(() => res.status(500).send("Server error."));
  } else if (name) {
    findUsersByName(name)
      .then((users) => res.json(users))
      .catch(() => res.status(500).send("Server error."));
  } else if (job) {
    findUsersByJob(job)
      .then((users) => res.json(users))
      .catch(() => res.status(500).send("Server error."));
  } else {
    findAllUsers()
      .then((users) => res.json(users))
      .catch(() => res.status(500).send("Server error."));
  }
});

// GET /users/:id
app.get("/users/:id", (req, res) => {
  findUserById(req.params.id)
    .then((user) => {
      if (!user) return res.status(404).send("Resource not found.");
      res.json(user);
    })
    .catch(() => res.status(404).send("Resource not found."));
});

// POST /users
app.post("/users", (req, res) => {
  createUser(req.body)
    .then((created) => res.status(201).json(created))
    .catch(() => res.status(400).send("Invalid user data."));
});

// DELETE /users/:id
app.delete("/users/:id", (req, res) => {
  deleteUserById(req.params.id)
    .then((deleted) => {
      if (!deleted) return res.status(404).send("Resource not found.");
      res.status(204).send();
    })
    .catch(() => res.status(404).send("Resource not found."));
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
