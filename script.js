let currentPostIndex = 0;

/* STORIES DATA */
const storiesData = [
  { name: "You", img: "https://i.pravatar.cc/150?img=1" },
  { name: "Alex", img: "https://i.pravatar.cc/150?img=2" },
  { name: "John", img: "https://i.pravatar.cc/150?img=3" },
  { name: "Emma", img: "https://i.pravatar.cc/150?img=4" },
  { name: "Sara", img: "https://i.pravatar.cc/150?img=5" }
];

/* POSTS DATA (OTHER USERS + YOUR POSTS) */
let postsData = JSON.parse(localStorage.getItem("allPosts")) || [
  {
    user: "alex_01",
    userImg: "https://i.pravatar.cc/150?img=6",
    postImg: "https://picsum.photos/400/300?random=1",
    caption: "Good vibes only ✨",
    likes: 0,
    comments: []
  },
  {
    user: "emma_w",
    userImg: "https://i.pravatar.cc/150?img=7",
    postImg: "https://picsum.photos/400/300?random=2",
    caption: "Vacation mode 🌴",
    likes: 0,
    comments: []
  },
  {
    user: "john_d",
    userImg: "https://i.pravatar.cc/150?img=8",
    postImg: "https://picsum.photos/400/300?random=3",
    caption: "Weekend mood 😎",
    likes: 0,
    comments: []
  }
];

/* LOAD STORIES */
const stories = document.getElementById("stories");
storiesData.forEach(story => {
  stories.innerHTML += `
    <div class="story">
      <img src="${story.img}">
      <div>${story.name}</div>
    </div>
  `;
});

/* RENDER FEED */
function renderFeed() {
  const feed = document.getElementById("feed");
  feed.innerHTML = "";

  postsData.forEach((post, i) => {
    feed.innerHTML += `
      <div class="post">
        <div class="post-header">
          <img src="${post.userImg}">
          ${post.user}
        </div>

        <img src="${post.postImg}">

        <div class="actions">
          <span onclick="likePost(${i})">❤️ ${post.likes}</span>
          <span onclick="openComments(${i})">💬</span>
        </div>

        <div class="caption">
          <b>${post.user}</b> ${post.caption}
        </div>
      </div>
    `;
  });
}

renderFeed();

/* LIKE POST */
function likePost(i) {
  postsData[i].likes++;
  saveData();
}

/* COMMENTS */
function openComments(i) {
  currentPostIndex = i;
  document.getElementById("commentModal").style.display = "block";

  const list = document.getElementById("commentList");
  list.innerHTML = postsData[i].comments.map(c => `<p>${c}</p>`).join("");
}

function addComment() {
  const text = commentInput.value;
  if (text !== "") {
    postsData[currentPostIndex].comments.push(text);
    commentInput.value = "";
    saveData();
    openComments(currentPostIndex);
  }
}

function closeModal() {
  document.getElementById("commentModal").style.display = "none";
}

/* ADD POST */
function addPost() {
  const img = postImage.files[0];
  const cap = postCaption.value;

  if (!img) {
    alert("Select an image");
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    postsData.unshift({
      user: "you",
      userImg: "https://i.pravatar.cc/150?img=9",
      postImg: reader.result,
      caption: cap,
      likes: 0,
      comments: []
    });
    saveData();
  };
  reader.readAsDataURL(img);
}

/* SAVE DATA */
function saveData() {
  localStorage.setItem("allPosts", JSON.stringify(postsData));
  renderFeed();
}



