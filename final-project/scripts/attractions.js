import { getAttractions } from './api.js';

const modal = document.getElementById('attraction-modal');
const closeModal = document.getElementById('close-modal');

function buildCard(attraction) {
    return `
        <div class="card">
            <img src="${attraction.image}" alt="${attraction.name}" loading="lazy" width="300" height="180">
            <div class="card-content">
                <h2>${attraction.name}</h2>
                <p><strong>Region:</strong> ${attraction.region}</p>
                <button class="btn view-details" data-id="${attraction.id}">View Details</button>
            </div>
        </div>
    `;
}

async function initPage() {
    const attractions = await getAttractions();
    
    const fullGrid = document.getElementById('attractions-grid');
    const homeGrid = document.getElementById('home-attractions-grid');

    if (fullGrid) {
        attractions.forEach(attraction => {
            fullGrid.insertAdjacentHTML('beforeend', buildCard(attraction));
        });
    }

    if (homeGrid) {
        const popular = attractions.slice(0, 6);
        popular.forEach(attraction => {
            homeGrid.insertAdjacentHTML('beforeend', buildCard(attraction));
        });
    }

    document.querySelectorAll('.view-details').forEach(button => {
        button.addEventListener('click', (e) => {
            const id = Number(e.target.dataset.id);
            const attraction = attractions.find(a => a.id === id);
            
            if (attraction) {
                document.getElementById('modal-title').textContent = attraction.name;
                document.getElementById('modal-desc').textContent = attraction.description;
                document.getElementById('modal-region').textContent = attraction.region;
                document.getElementById('modal-activities').textContent = attraction.activities;
                
                if (modal) modal.showModal();
            }
        });
    });
}

if (closeModal && modal) {
    closeModal.addEventListener('click', () => {
        modal.close();
    });
}

initPage();