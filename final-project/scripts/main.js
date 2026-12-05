const hamburgerBtn = document.getElementById('hamburgerBtn');
const primaryNav = document.getElementById('primaryNav');
const visitMessage = document.getElementById('visit-message');

if (hamburgerBtn && primaryNav) {
    hamburgerBtn.addEventListener('click', () => {
        primaryNav.classList.toggle('open');
    });
}

const yearSpan = document.getElementById('currentYear');
const modifiedSpan = document.getElementById('lastModified');
if (yearSpan) yearSpan.textContent = new Date().getFullYear();
if (modifiedSpan) modifiedSpan.textContent = document.lastModified;

if (visitMessage) {
    const lastVisit = Number(localStorage.getItem('malawi_visit')) || 0;
    const now = Date.now();
    
    if (lastVisit === 0) {
        visitMessage.textContent = "Welcome to Discover Malawi! Plan your next adventure.";
    } else {
        const daysBetween = Math.floor((now - lastVisit) / (1000 * 60 * 60 * 24));
        if (daysBetween === 0) {
            visitMessage.textContent = "Welcome back! Ready to explore again?";
        } else {
            visitMessage.textContent = `Welcome back! You last visited ${daysBetween} days ago.`;
        }
    }
    localStorage.setItem('malawi_visit', now);
}

const mobileSimSelect = document.getElementById('mobile-sim-select');
if (mobileSimSelect) {
    mobileSimSelect.addEventListener('change', (e) => {
        if (e.target.value) {
            window.location.href = e.target.value;
        }
    });
}