const resultsDiv = document.getElementById('form-results');
const params = new URLSearchParams(window.location.search);

if (resultsDiv) {
    if (params.has('name')) {
        resultsDiv.innerHTML = `
            <h2>Subscription Confirmed</h2>
            <p>Thank you, <strong>${params.get('name')}</strong>!</p>
            <p>We have registered your email: <strong>${params.get('email')}</strong>.</p>
            <p>We look forward to helping you plan your dream trip to the <strong>${params.get('region')}</strong>!</p>
            <p>Your message: "${params.get('message')}"</p>
        `;
    } else {
        resultsDiv.innerHTML = "<p>No form data submitted.</p>";
    }
}