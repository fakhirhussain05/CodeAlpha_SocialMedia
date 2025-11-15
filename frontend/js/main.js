function loadPosts() {
  fetch("http://localhost:5001/api/posts")
    .then(res => res.json())
    .then(data => {
      const container = document.getElementById("posts");
      container.innerHTML = data.map(post => `
        <div class="post">
          <h3>${post.username}</h3>
          <p>${post.text}</p>
          <p>❤️ ${post.likes} likes</p>

          <button onclick="likePost(${post.id})">Like</button>

          <div>
            <input id="comment-${post.id}" placeholder="Write a comment">
            <button onclick="commentPost(${post.id})">Comment</button>
          </div>

          <h4>Comments:</h4>
          <ul>
            ${post.comments.map(c => `<li>${c}</li>`).join("")}
          </ul>
        </div>
      `).join("");
    });
}

function createPost() {
  const username = document.getElementById("username").value;
  const text = document.getElementById("postText").value;

  fetch("http://localhost:5001/api/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, text })
  }).then(() => loadPosts());
}

function likePost(id) {
  fetch(`http://localhost:5001/api/like/${id}`, { method: "POST" })
    .then(() => loadPosts());
}

function commentPost(id) {
  const comment = document.getElementById(`comment-${id}`).value;
  fetch(`http://localhost:5001/api/comment/${id}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ comment })
  }).then(() => loadPosts());
}

loadPosts();
