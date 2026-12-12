const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.textContent = isOpen ? "✕" : "☰";
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.textContent = "☰";
}));
document.getElementById("year").textContent = new Date().getFullYear();

const dateInput = document.getElementById("preferredDate");
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split("T")[0];
dateInput.min = localToday;

document.getElementById("trialForm").addEventListener("submit", function(event) {
  event.preventDefault();
  if (!this.reportValidity()) return;
  const data = new FormData(this);
  const message = [
    "Hello Game On Chess Academy! I would like to request a FREE trial class.",
    "",
    `Parent / Guardian: ${data.get("parentName")}`,
    `Mobile: ${data.get("phone")}`,
    `Student age: ${data.get("studentAge")}`,
    `Chess experience: ${data.get("level")}`,
    `Preferred date: ${data.get("preferredDate")}`,
    `Preferred time: ${data.get("preferredTime")}`,
    `Additional details: ${data.get("message") || "None"}`
  ].join("\n");
  document.getElementById("formStatus").textContent = "Opening WhatsApp with your trial-class request…";
  const url = "https://wa.me/917337755064?text=" + encodeURIComponent(message);
  window.open(url, "_blank", "noopener");
});
