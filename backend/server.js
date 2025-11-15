const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Fake posts array
let posts = [
  { id: 1, username: "Ali", text: "Hello everyone!", likes: 2, comments: [] },
  { id: 2, username: "Sara", text: "Enjoying my day 😎", likes: 5, comments: [] }
];

app.get("/api/posts", (req, res) => {
  res.json(posts);
});

app.post("/api/posts", (req, res) => {
  const { username, text } = req.body;
  const newPost = {
    id: posts.length + 1,
    username,
    text,
    likes: 0,
    comments: []
  };
  posts.push(newPost);
  res.json(newPost);
});

app.post("/api/like/:id", (req, res) => {
  const post = posts.find(p => p.id == req.params.id);
  post.likes++;
  res.json(post);
});

app.post("/api/comment/:id", (req, res) => {
  const post = posts.find(p => p.id == req.params.id);
  const { comment } = req.body;
  post.comments.push(comment);
  res.json(post);
});

app.listen(5001, () => console.log("Social Media Server running on port 5001"));
