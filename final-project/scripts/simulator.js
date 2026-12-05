import { getAttractions } from './api.js';

async function initSimulator() {
    const attractions = await getAttractions();
    const select = document.getElementById('attraction-select');
    const homeSelect = document.getElementById('home-attraction-select');
    
    // Populate both dropdowns
    if (select) {
        attractions.forEach(a => {
            select.insertAdjacentHTML('beforeend', `<option value="${a.id}">${a.name}</option>`);
        });
    }
    if (homeSelect) {
        attractions.forEach(a => {
            homeSelect.insertAdjacentHTML('beforeend', `<option value="${a.id}">${a.name}</option>`);
        });
    }

    const fullForm = document.getElementById('full-sim-form');
    const homeForm = document.getElementById('home-sim-form');
    const resultDisplay = document.getElementById('result-display') || document.getElementById('home-result-display');

    const EXCHANGE_RATE = 1733.67; 

    function calculateTrip(attractionId, people, days) {
        const attraction = attractions.find(a => a.id === Number(attractionId));
        if (!attraction) return;

        // Calculate individual costs in MWK
        const entryTotal = attraction.entryFee * people;
        const transportTotal = attraction.transportCost * people;
        const lodgingTotal = attraction.lodgingCost * people * days;
        const foodTotal = attraction.foodCost * people * days;
        const tipTotal = attraction.guideTip * people;

        // Calculate Totals
        const totalMWK = entryTotal + transportTotal + lodgingTotal + foodTotal + tipTotal;
        const totalUSD = totalMWK / EXCHANGE_RATE;

        // Build the HTML Breakdown
        if (resultDisplay) {
            resultDisplay.innerHTML = `
                <div class="result-breakdown">
                    <h3>Estimate for: ${attraction.name}</h3>
                    <p class="total-usd">$${totalUSD.toFixed(2)} USD</p>
                    <p class="total-mwk">(MWK ${totalMWK.toLocaleString()})</p>
                    
                    <ul class="cost-list">
                        <li><span>Entry Fees:</span> <span>MWK ${entryTotal.toLocaleString()}</span></li>
                        <li><span>Airport Transport:</span> <span>MWK ${transportTotal.toLocaleString()}</span></li>
                        <li><span>Lodging (${days} nights):</span> <span>MWK ${lodgingTotal.toLocaleString()}</span></li>
                        <li><span>Food & Meals:</span> <span>MWK ${foodTotal.toLocaleString()}</span></li>
                        <li><span>Guide Tips:</span> <span>MWK ${tipTotal.toLocaleString()}</span></li>
                    </ul>
                    <p class="disclaimer">Calculated for ${people} people over ${days} days. Exchange rate: 1 USD = 1,733.67 MWK.</p>
                </div>
            `;
        }

        // Save to local storage
        const tripData = {
            attractionName: attraction.name,
            people: people,
            days: days,
            costUSD: totalUSD,
            costMWK: totalMWK
        };
        localStorage.setItem('last_trip_sim', JSON.stringify(tripData));
    }

    // Main Simulator Page
    if (fullForm) {
        const lastTripStr = localStorage.getItem('last_trip_sim');
        if (lastTripStr) {
            const lastTrip = JSON.parse(lastTripStr);
            document.getElementById('last-saved').innerHTML = `
                <p style="margin-top: 1rem; padding: 1rem; background: var(--bg-color); border-left: 4px solid var(--secondary-color);">
                    <strong>Last simulated trip:</strong> ${lastTrip.attractionName} for ${lastTrip.people} people (${lastTrip.days} days).<br>
                    Cost: $${lastTrip.costUSD.toFixed(2)} USD (MWK ${lastTrip.costMWK.toLocaleString()})
                </p>
            `;
        }

        fullForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const id = document.getElementById('attraction-select').value;
            const people = Number(document.getElementById('num-people').value);
            const days = Number(document.getElementById('num-days').value);
            calculateTrip(id, people, days);
        });
    }

    // Home Page Widget
    if (homeForm) {
        homeForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const id = document.getElementById('home-attraction-select').value;
            const people = Number(document.getElementById('home-num-people').value);
            const days = Number(document.getElementById('home-num-days').value);
            calculateTrip(id, people, days);
        });
    }
}

initSimulator();