export async function getAttractions() {
    try {
        const response = await fetch('data/attractions.json');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error("Error fetching data:", error);
        return []; 
    }
}