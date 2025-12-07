
// Theme toggle
const body = document.body;
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "light") body.classList.add("light");

document.getElementById("themeToggle").onclick = () => {
  body.classList.toggle("light");
  localStorage.setItem("theme", body.classList.contains("light") ? "light" : "dark");
};

// Load feedback
async function loadFeedback() {
  const res = await fetch("/feedback");
  const data = await res.json();
  const list = document.getElementById("feedbackList");
  list.innerHTML = "";
  data.forEach(fb => {
    const div = document.createElement("div");
    div.className = "feedback-item";
    div.innerHTML = `<strong>${fb.name}</strong><br>${fb.message}`;
    list.appendChild(div);
  });
}
loadFeedback();

// Submit feedback
document.getElementById("feedbackForm").addEventListener("submit", async e => {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const message = document.getElementById("message").value;

  await fetch("/feedback", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, message })
  });

  document.getElementById("name").value = "";
  document.getElementById("message").value = "";
  loadFeedback();
});
