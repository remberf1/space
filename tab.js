const tabList = document.querySelector('[role="tablist"]');
const tabs = tabList.querySelectorAll('[role="tab"]');

const title = document.getElementById("destination__title");
const description = document.getElementById("destination__description");
const distance = document.getElementById("destination__distance");
const time = document.getElementById("destination__time");
const picture = document.querySelector(".destination__image");
const source = picture.querySelector("source");
const img = picture.querySelector("img");

let jsonData = {};
let tabFocus = 0;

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

function changeTabPanel(e) {
  const targetTab = e.target;

  // Update aria-selected and tabindex
  tabs.forEach((tab) => {
    tab.setAttribute("aria-selected", false);
    tab.setAttribute("tabindex", -1);
  });

  targetTab.setAttribute("aria-selected", true);
  targetTab.setAttribute("tabindex", 0);

  const destinationName = targetTab.dataset.destination;
  if (destinationName) {
    changeContent(destinationName);
  }
}

function changeContent(destinationName) {
  const destination = jsonData.destinations.find(
    (dest) => dest.name.toLowerCase() === destinationName.toLowerCase()
  );

  if (!destination) return;

  title.textContent = destination.name;
  description.textContent = destination.description;
  distance.textContent = destination.distance;
  time.textContent = destination.travel;

  img.src = destination.images.png;
  source.srcset = destination.images.webp;
  img.alt = destination.name;
}



function fetchJSONData() {
  fetch('./data.json')
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      return response.json();
    })
    .then((data) => {
      jsonData = data;
      // Load default tab (first)
      changeContent(tabs[0].dataset.destination);
    })
    .catch((error) => console.error('Failed to fetch data:', error));
}

// Event listeners
tabList.addEventListener('keydown', changeTabFocus);
tabs.forEach((tab) => tab.addEventListener('click', changeTabPanel));

fetchJSONData();

