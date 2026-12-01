import { places } from '../data/discover.mjs';

const discoverGrid = document.getElementById('discover-grid');
const visitMessage = document.getElementById('visit-message');
const hamburgerBtn = document.getElementById('hamburgerBtn');
const primaryNav = document.getElementById('primaryNav');

// Hamburger Menu & Footer Dates
hamburgerBtn.addEventListener('click', () => {
    primaryNav.classList.toggle('open');
});

document.getElementById('currentYear').textContent = new Date().getFullYear();
document.getElementById('lastModified').textContent = document.lastModified;

// Build the Cards
function displayPlaces() {
    places.forEach((place, index) => {
        const card = document.createElement('div');
        card.classList.add('discover-card');
        // Assign grid-area dynamically 
        card.style.gridArea = `card${index + 1}`;

        card.innerHTML = `
            <h2>${place.name}</h2>
            <figure>
                <img src="images/${place.image}" alt="${place.name}" loading="lazy" width="300" height="200">
            </figure>
            <address>${place.address}</address>
            <p>${place.description}</p>
            <button class="learn-more-btn">Learn More</button>
        `;
        discoverGrid.appendChild(card);
    });
}

// Local Storage Visit Message
function checkVisit() {
    const msToDays = 84600000;
    const today = Date.now();
    const lastVisit = Number(window.localStorage.getItem("chamber-visit")) || 0;

    if (lastVisit !== 0) {
        const daysBetween = (today - lastVisit) / msToDays;
        
        if (daysBetween < 1) {
            visitMessage.textContent = "Back so soon! Awesome!";
        } else {
            const days = Math.round(daysBetween);
            const dayText = days === 1 ? "day" : "days";
            visitMessage.textContent = `You last visited ${days} ${dayText} ago.`;
        }
    } else {
        visitMessage.textContent = "Welcome! Let us know if you have any questions.";
    }

    // Save current visit
    localStorage.setItem("chamber-visit", today);
}

// Initialize
displayPlaces();
checkVisit();