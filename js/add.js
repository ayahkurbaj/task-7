const form = document.getElementById("form");
const userSelect = document.getElementById("userId");

async function loadUsers() {
  const res = await fetch("https://dummyjson.com/users?limit=208");
  const data = await res.json();

  const defaultOption = document.createElement("option");
  defaultOption.textContent = "Select User";
  defaultOption.disabled = true;
  defaultOption.selected = true;
  userSelect.appendChild(defaultOption);

  data.users.forEach(user => {
    const opt = document.createElement("option");
    opt.value = user.id;
    opt.textContent = user.username;
    userSelect.appendChild(opt);
  });
}

form.addEventListener("submit", async e => {
  e.preventDefault();

  const res = await fetch("https://dummyjson.com/posts/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: title.value,
      body: body.value,
      userId: userId.value
    })
  });

  const data = await res.json();
  console.log(data);
  window.location.href = "posts.html";
});

loadUsers();
