const params = new URLSearchParams(window.location.search);
const postId = params.get("id");

const postDiv = document.querySelector("#post .card-body");
const commentsDiv = document.getElementById("comments");

async function loadPost() {
  const postRes = await fetch(`https://dummyjson.com/posts/${postId}`);
  const post = await postRes.json();

  const usersRes = await fetch("https://dummyjson.com/users?limit=208");
  const usersData = await usersRes.json();
  const user = usersData.users.find(u => u.id === post.userId);

  postDiv.innerHTML = `
    <h3>${post.title}</h3>
    <p>${post.body}</p>
    <p>Likes: ${post.reactions.likes}</p>
    <p>Tags: ${post.tags.join(", ")}</p>
    <p>User: ${user ? user.username : ""}</p>
  `;

  const comRes = await fetch(`https://dummyjson.com/posts/${postId}/comments`);
  const comData = await comRes.json();

  comData.comments.forEach(c => {
    const p = document.createElement("p");
    p.textContent = c.body;
    commentsDiv.appendChild(p);
  });
}

document.getElementById("editBtn").onclick = () => {
  window.location.href = `edit.html?id=${postId}`;
};

document.getElementById("deleteBtn").onclick = async () => {
  const res = await fetch(`https://dummyjson.com/posts/${postId}`, {
    method: "DELETE"
  });
  const data = await res.json();
  console.log(data);
  window.location.href = "posts.html";
};

loadPost();
