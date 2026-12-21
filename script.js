const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.textContent = isOpen ? "×" : "☰";
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(element => observer.observe(element));
const folderCards = document.querySelectorAll(".folder-card");
const folderHome = document.getElementById("folder-home");
const folderContent = document.getElementById("folder-content");
const folderBack = document.getElementById("folder-back");
const folderTitle = document.getElementById("folder-title");

const folderNames = {
  brand: "Brand Film",
  social: "Social Reels",
  creator: "Creator Edits"
};

folderCards.forEach(card => {
  card.addEventListener("click", () => {

    const folder = card.dataset.folder;

    folderTitle.innerHTML = `
      <div class="eyebrow">OUR PORTFOLIO</div>
      <h2>${folderNames[folder]}</h2>
    `;

    document.querySelectorAll(".folder-projects").forEach(item => {
      item.hidden = true;
    });

    document.getElementById(folder + "-projects").hidden = false;

    folderHome.hidden = true;
    folderContent.hidden = false;

    document.getElementById("work").scrollIntoView({
      behavior: "smooth"
    });
  });
});

folderBack.addEventListener("click", () => {

  folderContent.hidden = true;
  folderHome.hidden = false;

  document.getElementById("work").scrollIntoView({
    behavior: "smooth"
  });

});
