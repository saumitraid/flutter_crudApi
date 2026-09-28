const express = require("express");
const router = express.Router();
const User = require("../models/User");

// CREATE
router.post("/users", async (req, res) => {
  const user = new User(req.body);
  await user.save();
  res.json(user);
});

// READ
router.get("/users", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

// UPDATE
router.put("/users/:id", async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(user);
});

// DELETE
router.delete("/users/:id", async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "User Deleted" });
});

module.exports = router;
