// ===== 1. عرض المشاريع =====
const list = document.getElementById("projects-list");

function showProjects(items) {
  list.textContent = ""; // نفضّي القائمة

  items.forEach(function (project) {
    const card = document.createElement("div");
    card.className = "card project";

    const img = document.createElement("img");
    img.src = project.image;
    img.alt = project.title;

    const title = document.createElement("h3");
    title.textContent = project.title;

    const desc = document.createElement("p");
    desc.textContent = project.description;

    const link = document.createElement("a");
    link.href = project.link;
    link.target = "_blank";
    link.textContent = "شوف الكود";

    card.append(img, title, desc, link);
    list.append(card);
  });
}

showProjects(projects);

// ===== 2. أزرار التصفية =====
const buttons = document.querySelectorAll(".filter-btn");

buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    buttons.forEach(function (b) { b.classList.remove("active"); });
    button.classList.add("active");

    const category = button.dataset.category;
    if (category === "all") {
      showProjects(projects);
    } else {
      showProjects(projects.filter(function (p) { return p.category === category; }));
    }
  });
});

// ===== 3. الوضع الداكن (يبقى بعد التحديث) =====
const themeBtn = document.getElementById("theme-btn");

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  themeBtn.textContent = "☀️";
}

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
    themeBtn.textContent = "☀️";
  } else {
    localStorage.setItem("theme", "light");
    themeBtn.textContent = "🌙";
  }
});

// ===== 4. اللمسة الإبداعية: تحية حسب الوقت =====
const hour = new Date().getHours();
const greeting = document.getElementById("greeting");

if (hour < 12) {
  greeting.textContent = "صباح الخير 👋";
} else {
  greeting.textContent = "مساء الخير 👋";
}
