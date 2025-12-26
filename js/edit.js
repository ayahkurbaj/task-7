const params = new URLSearchParams(window.location.search);
const postId = params.get("id");

async function loadData() {
  const postRes = await fetch(`https://dummyjson.com/posts/${postId}`);
  const post = await postRes.json();

  title.value = post.title;
  body.value = post.body;

  const usersRes = await fetch("https://dummyjson.com/users?limit=208");
  const usersData = await usersRes.json();

  usersData.users.forEach(user => {
    const opt = document.createElement("option");
    opt.value = user.id;
    opt.textContent = user.username;
    if (user.id === post.userId) opt.selected = true;
    userId.appendChild(opt);
  });
}

document.getElementById("form").addEventListener("submit", async e => {
  e.preventDefault();

  const res = await fetch(`https://dummyjson.com/posts/${postId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: title.value,
      body: body.value,
      userId: userId.value
    })
  });

  const data = await res.json();
  console.log(data);
  window.location.href = `post.html?id=${postId}`;
});

loadData();
