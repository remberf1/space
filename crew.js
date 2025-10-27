// crew.js

document.addEventListener('DOMContentLoaded', () => {
  const tabList = document.querySelector('.dot-indicators');
  const tabs = tabList?.querySelectorAll('[role="tab"]');

  const crewName = document.getElementById('crew-name');
  const crewRole = document.getElementById('crew-role');
  const crewBio = document.getElementById('crew-bio');
  const crewImage = document.getElementById('crew-image');
  const crewImageWebp = document.getElementById('crew-image-webp');

  if (!tabList || !tabs.length) {
    console.warn("No tabs found on the crew page.");
    return;
  }

  let crewData = [];

  fetch('data.json')
    .then(res => res.json())
    .then(data => {
      crewData = data.crew;
      setupTabs();
      updateCrewContent(crewData[0].name); // Load first crew member by default
    })
    .catch(err => console.error('Failed to load crew data:', err));

  function setupTabs() {
    tabList.addEventListener('click', (e) => {
      const clickedTab = e.target.closest('[role="tab"]');
      if (!clickedTab) return;

      const selectedName = clickedTab.dataset.crew;

      // Update aria-selected and tabindex for accessibility
      tabs.forEach(tab => {
        tab.setAttribute('aria-selected', 'false');
        tab.setAttribute('tabindex', '-1');
      });

      clickedTab.setAttribute('aria-selected', 'true');
      clickedTab.setAttribute('tabindex', '0');
      clickedTab.focus();

      updateCrewContent(selectedName);
    });
  }

  function updateCrewContent(name) {
    const person = crewData.find(member => member.name === name);
    if (!person) return;

    crewName.textContent = person.name;
    crewRole.textContent = person.role;
    crewBio.textContent = person.bio;
    crewImage.src = person.images.png;
    crewImageWebp.srcset = person.images.webp;
    crewImage.alt = person.name;
  }
});
