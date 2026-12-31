// init supabase
const supabaseURL = "https://qpzglgldewwxsnmqqxmq.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFwemdsZ2xkZXd3eHNubXFxeG1xIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTg2NTkyNjgsImV4cCI6MjExNDIzNTI2OH0.xjn5RnQchKI-ErfCQg4sH4ARNe7cxg-F80HlMa8g2Jw"

const { createClient } = window.supabase;
const client = createClient(supabaseURL, supabaseKey);

let allUser = [];

async function fetchUsers() {
  const { data, error } = await client.from("students").select("*");
  console.log("DATA DARI SUPABASE:", data);

  if (error) {
    console.error("ERROR:", error);
    return;
  }

  allUser = data || [];
  renderUsersToDom(allUser);
}

fetchUsers();

function addUserCardToDom(user) {
  const points = (user && user.points != null) ? Number(user.points) : 0;
  const name = user.name || "No Name";
  const level = user.level || 0;
  const color = user.card_color || "#ddd";
  const img = user.image_url || "";
  const desc = user.description || "";
  const id = user.id;

  document.getElementById("card-container").innerHTML += `
    <div class="card">
      <div class="left-info" style="background-color:${color}">
        <p>Level ${level}</p>
        <img src="${img}" alt="${name}">
        <p id="user-point-${id}">${points.toLocaleString("en-US")} points</p>
        <div>
          <button onclick="updatePoints('${id}', -1)">-</button>
          <button onclick="updatePoints('${id}', 1)">+</button>
        </div>
      </div>
      <div class="right-info">
        <h1>${name}</h1>
        <p>${desc}</p>
      </div>
    </div>
  `;
}

function renderUsersToDom(list) {
  const container = document.getElementById("card-container");
  container.innerHTML = "";
  if (!list || list.length === 0) return;
  list.forEach(user => addUserCardToDom(user));
}

async function updatePoints(userId, change) {
  const user = allUser.find(u => String(u.id) === String(userId));
  if (!user) return;

  const newPoint = (Number(user.points) || 0) + change;

  const { error } = await client
    .from("students")
    .update({ points: newPoint })
    .eq("id", userId);

  if (error) {
    console.error(error);
    return;
  }

  user.points = newPoint;
  const el = document.getElementById("user-point-" + userId);
  if (el) el.textContent = newPoint.toLocaleString("en-US") + " points";
}

function sortUsers() {
  const select = document.getElementById("sort-select");
  if (!select || !select.value) return;
  const prop = select.value;

  allUser.sort((a, b) => {
    if (a[prop] > b[prop]) return 1;
    if (a[prop] < b[prop]) return -1;
    return 0;
  });
  renderUsersToDom(allUser);
}