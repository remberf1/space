const tabList = document.querySelector('[role="tablist"]');
const tabs = tabList.querySelectorAll('[role="tab"]');

const title = document.getElementById("tech__title");
const description = document.getElementById("tech__description");
let picture = document.querySelector(".technology__image");

let jsonData = {};
let tabFocus = 0;

// Keyboard navigation (left/right)
function changeTabFocus(e) {
  const keyLeft = 37;
  const keyRight = 39;

  if (e.keyCode !== keyLeft && e.keyCode !== keyRight) return;

  tabs[tabFocus].setAttribute("tabindex", -1);

  if (e.keyCode === keyRight) {
    tabFocus = (tabFocus + 1) % tabs.length;
  } else if (e.keyCode === keyLeft) {
    tabFocus = (tabFocus - 1 + tabs.length) % tabs.length;
  }

  tabs[tabFocus].setAttribute("tabindex", 0);
  tabs[tabFocus].focus();
}

// Handle tab click
function changeTabPanel(e) {
  const targetTab = e.target;

  tabs.forEach((tab) => {
    tab.setAttribute("aria-selected", false);
    tab.setAttribute("tabindex", -1);
  });

  targetTab.setAttribute("aria-selected", true);
  targetTab.setAttribute("tabindex", 0);

  const techName = targetTab.dataset.tech;
  if (techName) {
    changeContent(techName);
  }
}

// Update displayed technology info
function changeContent(techName) {
  const tech = jsonData.technology.find(
    (t) => t.name.toLowerCase() === techName.toLowerCase()
  );

  if (!tech) return;

  // Update text content
  title.textContent = tech.name;
  description.textContent = tech.description;

  // Replace the picture completely to force a refresh
  const newPicture = document.createElement("picture");
  newPicture.classList.add("technology__image");

  const sourcePortrait = document.createElement("source");
  sourcePortrait.media = "(min-width: 45em)";
  sourcePortrait.srcset = tech.images.portrait;

  const sourceLandscape = document.createElement("source");
  sourceLandscape.media = "(min-width: 35em)";
  sourceLandscape.srcset = tech.images.landscape;

  const img = document.createElement("img");
  img.src = tech.images.landscape;
  img.alt = tech.name;

  newPicture.append(sourcePortrait, sourceLandscape, img);

  // Replace old picture element
  picture.replaceWith(newPicture);
  picture = newPicture; // Update reference
}

// Load data from JSON
function fetchJSONData() {
  fetch("./data.json")
    .then((response) => {
      if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
      return response.json();
    })
    .then((data) => {
      jsonData = data;
      // Load first technology item by default
      changeContent(tabs[0].dataset.tech);
    })
    .catch((error) => console.error("Failed to fetch data:", error));
}

// Event listeners
tabList.addEventListener("keydown", changeTabFocus);
tabs.forEach((tab) => tab.addEventListener("click", changeTabPanel));

fetchJSONData();
