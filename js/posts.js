const postsDiv = document.getElementById("posts");

async function loadPosts() {
  const res = await fetch("https://dummyjson.com/posts");
  const data = await res.json();

  const usersRes = await fetch("https://dummyjson.com/users?limit=208");
  const usersData = await usersRes.json();

  data.posts.forEach(post => {
    const user = usersData.users.find(u => u.id === post.userId);

    const col = document.createElement("div");
    col.className = "col-md-4 mb-3";

    col.innerHTML = `
      <div class="card h-100">
        <div class="card-body">
          <h5>${post.title}</h5>
          <p>${post.body.slice(0, 80)}...</p>
          <p>Likes: ${post.reactions.likes}</p>
          <p>User: ${user ? user.username : ""}</p>
          <button class="btn btn-sm btn-outline-primary"
            onclick="openPost(${post.id})">
            View Details
          </button>
        </div>
      </div>
    `;

    postsDiv.appendChild(col);
  });
}

function openPost(id) {
  window.location.href = "post.html?id=" + id;
}

function goAdd() {
  window.location.href = "add.html";
}

loadPosts();
