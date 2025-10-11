// Accessible tab nav + deep-linking
const tabButtons = document.querySelectorAll(".tab-btn");
const panels = document.querySelectorAll('section[role="tabpanel"]');

function setTab(name) {
  tabButtons.forEach((btn) =>
    btn.setAttribute("aria-selected", btn.dataset.tab === name)
  );
  panels.forEach((p) => (p.dataset.active = p.id === name));
  const target = document.getElementById(name);
  if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  history.replaceState(null, "", `#${name}`);
}

tabButtons.forEach((btn) =>
  btn.addEventListener("click", () => setTab(btn.dataset.tab))
);

// allow hero buttons to jump tabs too
document.querySelectorAll("[data-tab-jump]").forEach((el) => {
  el.addEventListener("click", (e) => {
    const to = el.getAttribute("data-tab-jump");
    setTab(to);
  });
});

const initial = location.hash?.replace("#", "") || "about";
if (document.getElementById(initial)) {
  setTab(initial);
}

document.getElementById("year").textContent = new Date().getFullYear();
