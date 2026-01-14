const mongoose = require("mongoose");
const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();

// MongoDB connection (NOT middleware)
mongoose.connect("mongodb://127.0.0.1:27017/cognifyDB")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// MIDDLEWARE
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

// Schema & Model
const userSchema = new mongoose.Schema({
  username: String,
  email: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const User = mongoose.model("User", userSchema);

// ROUTES
app.get("/", (req, res) => {
  res.render("index");
});

app.post("/submit", async (req, res) => {
  const { username, email } = req.body;

  const nameRegex = /^[A-Za-z ]+$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!nameRegex.test(username) || !emailRegex.test(email)) {
    return res.send("<h3 style='color:red'>Invalid input</h3>");
  }

  await new User({ username, email }).save();

  res.render("result", { username, email });
});

// SERVER
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});